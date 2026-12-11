// Tự kiểm tra pagerHtml (thanh số trang). Chạy: node tools/test-pager.js
// Lấy hàm thật từ index.html; thoát mã 1 nếu có ca sai.
var fs = require("fs"), path = require("path"), assert = require("assert");
var src = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
var a = src.indexOf("function pagerHtml"), b = src.indexOf("function showListPage");
if(a < 0 || b < 0) throw new Error("không thấy pagerHtml");
eval(src.slice(a, b) + ";global.pagerHtml=pagerHtml;");
function parse(html){
  var out = { pages: [], cur: null, labels: [], dots: 0, input: /id="pgIn"/.test(html) };
  html.replace(/<span class="bigbtn focusable pgbtn( primary)?" data-p="(\d+)">([^<]*)<\/span>/g, function(_, pr, p, label){
    out.pages.push(+p); out.labels.push(label); if(pr) out.cur = +p;
  });
  out.dots = (html.match(/pgdots/g) || []).length;
  return out;
}
function nums(r){ return r.labels.filter(function(l){ return /^\d+$/.test(l); }).map(Number); }
var r;
assert.strictEqual(pagerHtml(1, 1), "", "1 trang: không hiện thanh trang");
r = parse(pagerHtml(1, 5)); assert.deepStrictEqual(nums(r), [1,2,3,4,5]); assert.strictEqual(r.cur, 1);
assert.ok(r.labels.indexOf("◂ Trước") < 0, "trang đầu: không có Trước"); assert.ok(r.labels.indexOf("Sau ▸") >= 0);
assert.strictEqual(r.input, false, "<=10 trang: không có ô nhảy"); assert.strictEqual(r.dots, 0);
r = parse(pagerHtml(5, 5)); assert.ok(r.labels.indexOf("Sau ▸") < 0, "trang cuối: không có Sau"); assert.ok(r.labels.indexOf("◂ Trước") >= 0);
r = parse(pagerHtml(6, 11)); assert.deepStrictEqual(nums(r), [1,3,4,5,6,7,8,9,11]); assert.strictEqual(r.dots, 2); assert.strictEqual(r.input, true);
r = parse(pagerHtml(1, 31)); assert.ok(r.labels.indexOf("+10") >= 0 && r.labels.indexOf("−10") < 0, "trang 1/31: chỉ có +10");
assert.strictEqual(r.pages[r.labels.indexOf("+10")], 11);
r = parse(pagerHtml(324, 324)); assert.ok(r.labels.indexOf("−10") >= 0 && r.labels.indexOf("+10") < 0);
assert.strictEqual(r.pages[r.labels.indexOf("−10")], 314);
r = parse(pagerHtml(5, 324)); assert.strictEqual(r.pages[r.labels.indexOf("−10")], 1, "−10 không đi dưới trang 1");
r = parse(pagerHtml(320, 324)); assert.strictEqual(r.pages[r.labels.indexOf("+10")], 324, "+10 không vượt trang cuối");
r = parse(pagerHtml(150, 324)); var n = nums(r); assert.deepStrictEqual(n, [1,147,148,149,150,151,152,153,324]); assert.strictEqual(r.cur, 150);
console.log("pagerHtml: tất cả ca đạt");
