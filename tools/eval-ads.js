// Kiểm tra detectAdRanges trên playlist thật. Chạy: node tools/eval-ads.js [số phim, mặc định 160]
// Đọc hàm thật từ index.html (app vẫn 1 file). Quét mọi server; mỗi server lấy tập đầu, tập 2, tập cuối.
// Chuẩn đúng: /vN/<hex>/ = clip quảng cáo (phải CẮT); convertvN/ = hình phim có banner (phải LÀM MỜ, không cắt). Báo: bỏ sót, cắt nhầm.
var fs = require("fs"), path = require("path");
var src = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
function grab(from, to){ var a = src.indexOf(from), b = src.indexOf(to, a); if(a<0||b<0) throw new Error("không thấy "+from); return src.slice(a, b); }
function absUrl(b, r){ try{ return new URL(r, b).href; }catch(e){ return r; } }
eval(grab("function segSig", "function renderAdMarks") + grab("function parseSegList", "function scanAdsFromPlaylist") + ";global.parseSegList=parseSegList;global.detectAdRanges=detectAdRanges;");
var CLIP = /\/v\d+\/[0-9a-f]{32}\//, BAN = /\/convertv\d+\//;
function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
async function get(u){ await sleep(120); var r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } }); return r.text(); }
async function segsOf(link){
  var t = await get(link), base = link;
  if(t.indexOf("#EXT-X-STREAM-INF") >= 0){
    var l = t.split(/\r?\n/);
    for(var i=0;i<l.length;i++) if(l[i].indexOf("#EXT-X-STREAM-INF")===0){ base = absUrl(link, l[i+1].trim()); break; }
    t = await get(base);
  }
  return parseSegList(t, base);
}
(async function(){
  var want = parseInt(process.argv[2], 10) || 160, slugs = [], p;
  for(p=1; slugs.length < want && p<=12; p++){
    try{ slugs = slugs.concat(JSON.parse(await get("https://phimapi.com/danh-sach/phim-moi-cap-nhat?page="+p)).items.map(function(x){ return x.slug; })); }catch(e){}
  }
  slugs = slugs.filter(function(s, i){ return slugs.indexOf(s) === i; }).slice(0, want);
  var n = 0, withAd = 0, miss = [], fp = [], errs = 0;
  for(var k=0;k<slugs.length;k++){
    var d; try{ d = JSON.parse(await get("https://phimapi.com/phim/"+slugs[k])); }catch(e){ errs++; continue; }
    var servers = d.episodes || [];
    for(var si=0; si<servers.length; si++){
      var eps = servers[si].server_data || [], pick = [0, 1, eps.length-1].filter(function(v, i, a){ return v >= 0 && v < eps.length && a.indexOf(v) === i; });
      for(var pi=0; pi<pick.length; pi++){
        var ep = eps[pick[pi]]; if(!ep.link_m3u8) continue;
        var tag = slugs[k]+" ["+servers[si].server_name+" / "+ep.name+"]";
        try{
          var segs = await segsOf(ep.link_m3u8), r = detectAdRanges(segs); n++;
          var cut = r.filter(function(x){ return !x.mask; }), mask = r.filter(function(x){ return x.mask; });
          var inC = function(s){ var m = s.start + s.duration/2; return cut.some(function(x){ return m >= x.start && m <= x.end; }); };
          var inM = function(s){ var m = s.start + s.duration/2; return mask.some(function(x){ return m >= x.start && m <= x.end; }); };
          var clip = segs.filter(function(s){ return CLIP.test(s.url); }), ban = segs.filter(function(s){ return BAN.test(s.url); });
          var cd = 0, cc = 0, bd = 0, bc = 0, wrong = 0;
          clip.forEach(function(s){ cd += s.duration; if(inC(s)) cc += s.duration; });
          ban.forEach(function(s){ bd += s.duration; if(inM(s)) bc += s.duration; });
          // CẮT NHẦM = cắt phân đoạn không phải clip quảng cáo (kể cả hình phim có banner)
          segs.forEach(function(s){ if(!CLIP.test(s.url) && inC(s)) wrong += s.duration; });
          if(cd || bd) withAd++;
          if(cd && cc < cd*0.95) miss.push(tag+" clip: cắt "+Math.round(cc)+"/"+Math.round(cd)+"s");
          if(bd && bc < bd*0.95) miss.push(tag+" banner: làm mờ "+Math.round(bc)+"/"+Math.round(bd)+"s");
          if(wrong) fp.push(tag+" cắt nhầm "+Math.round(wrong)+"s ("+JSON.stringify(cut.map(function(x){ return [Math.round(x.start), Math.round(x.end)]; }))+")");
        }catch(e){ errs++; }
      }
    }
  }
  console.log("luồng đã quét:", n, "| có quảng cáo theo mẫu:", withAd, "| lỗi mạng:", errs);
  console.log("BỎ SÓT ("+miss.length+"):", miss.join("\n  ") || "không");
  console.log("CẮT NHẦM ("+fp.length+"):", fp.join("\n  ") || "không");
  process.exit(miss.length || fp.length ? 1 : 0);
})();
