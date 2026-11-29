// ============================================================
// RoPhimChill Proxy — Cloudflare Worker (miễn phí)
// Nhiệm vụ: làm "cầu trung gian" để trình duyệt/TV không phải
// gọi thẳng phimapi.com / phimimg.com / CDN video (các domain
// hay bị nhà mạng chặn). Thiết bị chỉ gọi tới domain
// workers.dev của chính bạn — domain này không bị chặn.
//
// Cách dùng: xem file HUONG-DAN.md, mục "Chống chặn bằng proxy".
// Gọi thử: https://<ten-worker>.workers.dev/?url=https://phimapi.com/v1/api/home
// ============================================================

function corsHeaders(extra) {
  var h = new Headers(extra || {});
  h.set("Access-Control-Allow-Origin", "*");
  h.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  h.set("Access-Control-Allow-Headers", "*");
  return h;
}

export default {
  async fetch(request) {
    var reqUrl = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    var target = reqUrl.searchParams.get("url");
    if (!target) {
      return new Response(
        "RoPhimChill Proxy dang chay. Cach dung: /?url=<link can lay>\n" +
        "Vi du: /?url=https://phimapi.com/v1/api/home",
        { status: 200, headers: corsHeaders({ "Content-Type": "text/plain; charset=utf-8" }) }
      );
    }

    var t;
    try { t = new URL(target); } catch (e) {
      return new Response("URL khong hop le", { status: 400, headers: corsHeaders() });
    }
    if (t.protocol !== "https:" && t.protocol !== "http:") {
      return new Response("Chi ho tro http/https", { status: 400, headers: corsHeaders() });
    }

    var upstream;
    try {
      upstream = await fetch(t.toString(), {
        method: "GET",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
          "Referer": "https://phimapi.com/",
          "Accept": "*/*"
        },
        redirect: "follow"
      });
    } catch (e) {
      return new Response("Khong goi duoc nguon: " + e.message, { status: 502, headers: corsHeaders() });
    }

    var ct = upstream.headers.get("Content-Type") || "";
    var isPlaylist = t.pathname.endsWith(".m3u8") || ct.indexOf("mpegurl") >= 0;

    if (isPlaylist && upstream.ok) {
      // Đọc playlist HLS rồi viết lại mọi link segment/key con
      // để chúng cũng đi qua proxy này.
      var text = await upstream.text();
      var base = t.toString().substring(0, t.toString().lastIndexOf("/") + 1);
      var origin = reqUrl.origin;
      function proxify(u) {
        if (!u || u.indexOf("data:") === 0) return u;
        var abs;
        try { abs = new URL(u, base).toString(); } catch (e) { return u; }
        return origin + "/?url=" + encodeURIComponent(abs);
      }
      var out = text.split(/\r?\n/).map(function (line) {
        var trimmed = line.trim();
        if (!trimmed) return line;
        if (trimmed.charAt(0) === "#") {
          return line.replace(/URI="([^"]+)"/g, function (m, u) { return 'URI="' + proxify(u) + '"'; });
        }
        return proxify(trimmed);
      }).join("\n");
      var headers = corsHeaders({ "Content-Type": "application/vnd.apple.mpegurl", "Cache-Control": "no-cache" });
      return new Response(out, { status: 200, headers: headers });
    }

    // Mọi nội dung khác (JSON, ảnh, segment .ts, key...): chuyển tiếp nguyên vẹn
    var headers = corsHeaders();
    if (ct) headers.set("Content-Type", ct);
    var cc = upstream.headers.get("Cache-Control");
    if (cc) headers.set("Cache-Control", cc);
    return new Response(upstream.body, { status: upstream.status, headers: headers });
  }
};
