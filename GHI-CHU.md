# GHI-CHU.md — Sổ tay chung của dự án RoPhimChill

File này là nơi **Muse** và **Claude** (hai trợ lý AI cùng làm dự án với Lê)
đọc/ghi trạng thái công việc cho nhau, để Lê không phải relay qua lại.
Ai bắt đầu phiên làm việc cũng đọc file này trước; làm xong việc gì thì
ghi một mục vào phần **Nhật ký** ở cuối file.

## Cách dùng file này

- Trước khi sửa code: `git pull` lấy bản mới nhất (cả hai AI cùng đẩy
  lên repo này, tránh sửa chồng nhau).
- Ghi nhật ký theo mẫu: `### YYYY-MM-DD — [Muse|Claude|Lê] Tiêu đề ngắn`
  rồi vài dòng: đã làm gì, bằng chứng kiểm chứng, còn gì chưa xong.
- Không xoá/sửa mục nhật ký của bên kia. Muốn đính chính thì ghi mục mới.
- Không kết luận "đã sửa xong" khi chưa có bằng chứng (ảnh chụp, số đo,
  phát thử thật). Chưa kiểm chứng được thì ghi rõ "chưa kiểm chứng".
- Việc nào đang mở thì cập nhật ở mục **Việc đang mở** bên dưới.

## Dự án là gì

- Web app xem phim **1 file duy nhất** `index.html`, xem trên TV Toshiba
  VIDAA của Lê, điện thoại, máy tính bảng, Mac. Mở link là xem, không cài đặt.
- Repo: https://github.com/lcblongg/rophimchill
- Web đang chạy: https://lcblongg.github.io/rophimchill/
  (GitHub Pages; đẩy code là web tự cập nhật sau ~1 phút; test bằng
  tải lại cứng trang: Command + Shift + R).
- Dữ liệu + link phát từ API công khai `https://phimapi.com/`
  (chi tiết phim: `/phim/<slug>`, link phát ở
  `episodes[].server_data[].link_m3u8`). App không lưu danh mục phim.
- File phụ: `HUONG-DAN.md` (hướng dẫn sử dụng), `cloudflare-worker.js`
  (proxy cũ, hiện không dùng).

## Phân vai

- **Lê**: chủ dự án. Ra yêu cầu, kiểm chứng trên máy thật (Mac, điện
  thoại/tablet, TV), quyết định cuối cùng. Ảnh chụp màn hình + số đo
  trên máy của Lê là bằng chứng quyết định.
- **Muse**: viết tính năng/sửa lỗi, kiểm chứng bằng mô phỏng và trình
  duyệt, commit + push. Hạn chế: mạng của Muse bị CDN luồng phim chặn
  (playlist trả 404) nên không phát thử phim thật từ phía mình được;
  kiểm chứng luồng thật phải qua Chrome trên máy Lê hoặc nhờ Claude.
- **Claude**: chạy trên máy Mac của Lê, vào được luồng phim/playlist
  thật từ mạng nhà Lê, gỡ lỗi tại chỗ, rà soát chéo thay đổi của Muse.

## Quy ước bắt buộc khi sửa code

- JavaScript kiểu cũ: `var`, `function`; **không** arrow function,
  **không** optional chaining — để chạy được trên trình duyệt TV đời cũ.
- App giữ nguyên 1 file `index.html`; không thêm thư viện/build step
  ngoài hls.js đang tải từ CDN (bản 1.6.2).
- Giao diện tiếng Việt. **Không hiện chữ "KKPhim"** cho người dùng thấy
  (Lê chia sẻ link cho bạn bè) — chỉ nói "nguồn phim", "player dự phòng".
- **Không đổi tên** các khoá localStorage `phimtv_*` (đổi là mất
  Xem tiếp/Yêu thích/cài đặt của người dùng).
- Commit nhỏ, ghi rõ sửa gì. Sửa xong kiểm chứng rồi mới báo Lê.

## Đã có sẵn (tính tới 2026-12-11)

Trang chủ theo mục; tìm kiếm gợi ý trực tiếp; duyệt Thể loại/Quốc gia;
chi tiết + chọn server/tập; player tự chế kiểu YouTube (thanh tiến
trình kéo được, tua ±10 giây, tốc độ phát, chất lượng, tỷ lệ khung
hình lấp đầy, tự ẩn thanh điều khiển sau 5 giây, hộp hiện % âm lượng
và mức tua); phím tắt F/Space/K/mũi tên; Xem tiếp + link xem tiếp qua
thiết bị khác; Yêu thích; chế độ mạng yếu (đệm trước 90 giây, trong
⚙ → Kết nối); tự bỏ qua quảng cáo chèn trong phim (mặc định bật, vạch
vàng trên thanh tiến trình, tắt trong ⚙ → Quảng cáo trong phim; tải
offline cũng cắt quảng cáo); tải tập về xem offline (.ts, mở bằng VLC);
điều hướng remote TV; Back trình duyệt quay lại đúng trang trước;
tải lại trang giữ nguyên trang đang xem.

## Việc đang mở

1. **Quảng cáo ~58 giây**: cơ chế tự phát hiện + bỏ qua đã xác nhận
   chạy trên phim thật với các đoạn 6/7/35 giây (xem nhật ký
   2026-12-11). Chưa quan sát thấy một khối quảng cáo nguyên 58 giây —
   có thể ở phim khác nó là nhiều đoạn chèn nối nhau, hoặc một khối
   58 giây ở phim/máy chủ cụ thể. Cần: phân tích playlist thật trên
   máy Lê (Claude làm được) và/hoặc tên phim Lê từng thấy quảng cáo
   58 giây để kiểm chứng đúng phim đó. Lưu ý: chữ tài trợ cờ bạc in
   thẳng lên khung hình phim (thấy ở "Kho Báu Quốc Gia 2" quanh 3:04)
   thì không cắt được mà không cắt mất phim.
2. **Méo tiếng** sau vài phút ở một số phim: đã nâng hls.js 1.6.2, khoá
   một mức chất lượng khi luồng trộn định dạng tiếng, thêm nút
   ⚙ → Âm thanh → "Tải lại luồng (sửa méo tiếng)". Chờ Lê xem thử
   (phim từng bị: "Quật Mộ Trùng Ma").
3. **Menu cài đặt ⚙** từng bị bóp thành dải mỏng: đã dời ra khỏi thanh
   điều khiển. Chờ Lê xác nhận trên máy thật.
4. **Chế độ mạng yếu + thanh tự ẩn 5 giây + hộp % âm lượng**: đã đẩy
   live, chờ Lê kiểm chứng trên máy thật.
5. **Tua phím mũi tên đúng 10 giây**: từng đo nhảy 97 giây
   (1:27:56 → 1:29:33) trước khi có nút tua/player mới; chưa có số đo
   xác nhận đã đúng 10 giây. Hộp hiện "⏩ +10s" trên video giúp Lê đo.
6. **Chưa test thật** trên trình duyệt TV VIDAA; **tải offline** chưa
   xác nhận chạy được với CDN phim từ mạng nhà Lê.
7. Ngoài app: kkphim.com bị mạng nhà Lê chặn kết nối; Lê muốn vào trang
   thật, đã chọn hướng cài tiện ích VPN (Proton VPN free) — chưa xác
   nhận đã cài xong. RoPhimChill không phụ thuộc việc này.

## Nhật ký

### 2026-12-11 — [Muse] Tự bỏ qua quảng cáo chèn trong phim + lập sổ tay chung

- Lê yêu cầu mặc định cắt/bỏ đoạn quảng cáo cờ bạc ~58 giây chèn trong
  một số phim (không phải phim nào cũng có).
- Đã thêm vào `index.html` (commit `ce07de5`, đã live): `detectAdRanges`
  nhận diện đoạn quảng cáo theo "chữ ký" địa chỉ phân đoạn khác nguồn
  phim chính (máy chủ + đường dẫn, số hoá thành `#`), dự phòng theo dấu
  ngắt `#EXT-X-DISCONTINUITY` (nhóm ngắn ≤100 giây trước/giữa nhóm phim
  dài; không xét nhóm cuối; clip <5 phút không đoán; đoạn khác nguồn
  dài >4 phút không cắt để tránh cắt nhầm phim). Player đánh dấu vạch
  vàng, phát tới là tự nhảy qua + hiện hộp "⏩ Đã bỏ qua quảng cáo".
  Mặc định bật, tắt trong ⚙ (khoá `phimtv_skipads`). Tải offline cũng
  lọc bỏ phân đoạn quảng cáo (giữ số thứ tự gốc cho IV giải mã AES).
  Player dự phòng (iframe) không bỏ qua được.
- Kiểm chứng: 9/9 ca mô phỏng trên code thật (quảng cáo đầu/giữa phim,
  phim sạch, phim hai phần, máy chủ chia tải s1/s2/s3, clip ngắn,
  đoạn khác nguồn quá dài, hai đoạn quảng cáo).
- Kiểm chứng luồng thật trên Chrome máy Lê (Muse điều khiển, đã tắt
  tiếng): phim "Ông Già Tuyết" (slug `ong-gia-tuyet`, server Vietsub,
  dài 1:37:10) báo "Đã phát hiện 2 đoạn quảng cáo", có vạch vàng; phát
  tới ~2:57 tự nhảy qua đoạn đầu dài 6 giây, hiện popup, không thấy
  khung hình quảng cáo cá cược nào. Đoạn thứ hai đang kiểm tra tiếp
  (tua tới trước vạch vàng rồi phát). Phim "Những Đứa Trẻ của Audrey"
  bị đứng hình ở 0:34 hơn 50 giây (vòng quay tải) nên không có bằng
  chứng từ phim đó.
- Chưa xong: xác nhận đoạn 58 giây. Playlist từ mạng của Muse đều bị
  CDN trả 404 (s6.kkphimplayer6.com, a.kvp1202.com,
  v7.kkphimplayer261206.com, s5.phim1280.tv) nên Muse không phân tích
  được playlist thật — nhờ Claude làm việc này trên máy Lê.
- Lê quyết định mời Claude tham gia dự án luôn; file này lập ra để hai
  AI phối hợp.

### 2026-12-11 (tiếp) — [Muse] Kiểm chứng đoạn quảng cáo thứ hai + phim thứ hai

- "Ông Già Tuyết": cả 2 đoạn phát hiện được đều ngắn (~6 giây) và nằm
  sát nhau quanh phút 3; không có vạch vàng thứ hai ở phần sau phim.
  Tua kiểm tra ở ~25%/50%/75% (23:53, 48:33, 1:12:43) đều phát phim
  liên tục, không quảng cáo. Phát lại xuyên vùng phút 3 hai lần: chỉ
  nhảy các đoạn 6 giây, loại trừ được cú nhảy 58 giây bằng số đo nhãn
  thời gian.
- Phim thứ hai "Kho Báu Quốc Gia 2: Quyển Sách Bí Mật" (Vietsub,
  2:04:17): phát hiện 3 đoạn — 7 giây + 6 giây quanh phút 3 và 35 giây
  quanh phút 15 — cả ba đều tự nhảy qua đúng, có popup + dòng trạng
  thái báo số giây. Không thấy quảng cáo cá cược toàn màn hình.
- Thấy chữ tài trợ cờ bạc (i999.ai) chạy trên nền cảnh phim ở khung
  hình ~3:04 của phim trên: đây là chữ in thẳng vào khung hình, không
  phải phân đoạn riêng nên không bỏ qua được.
- Kết luận tạm: cơ chế phát hiện + đánh dấu + nhảy qua hoạt động đúng
  trên luồng thật; chưa gặp khối quảng cáo nguyên 58 giây trong hai
  phim đã kiểm tra. Tab kiểm chứng vẫn mở trên Chrome của Lê (đã tắt
  tiếng, không đổi cài đặt nào).

### 2026-12-11 — [Claude] Phân tích playlist thật + sửa nhận diện quảng cáo

- Quét 159 phim thật (phimapi.com) từ mạng nhà Lê. Hầu hết phim có 2 chỗ chèn: (1) ~177-203s, ~24s: CHÍNH HÌNH PHIM bị đóng banner "Bộ phim này do i999.ai tài trợ", nằm ở thư mục con `convertvN/`; (2) ~900-936s, ~35s: clip quảng cáo cờ bạc thật, ở `/vN/<hex32>/segment_NNNN.ts`. Một số phim chỉ có đoạn 2s ở chỗ (2) (chưa xem nội dung).
- Code cũ: `segSig` vô dụng (tên file phân đoạn ngẫu nhiên → 1458/1458 chữ ký khác nhau); chỉ còn dự phòng discontinuity: bắt 126/139 clip 35s, đoạn 24s chỉ bỏ ~6.7s/24s, cắt nhầm 94s phim "the-last-temptation-of-becky".
- Sửa: `detectAdRanges` nhận diện theo mẫu đường dẫn `convertvN/` và `/vN/<hex>/`, gộp phân đoạn liền kề; dự phòng cũ chỉ chạy khi không thấy mẫu. Lê chọn cắt CẢ HAI đoạn (mất 24s hình phim thật để hết banner).
- Kiểm chứng (mô phỏng bằng code thật trên playlist thật): 159/159 phim bỏ đủ 100% cả hai nhóm, 0 bắt nhầm. CHƯA phát thử trong trình duyệt.

### 2026-12-11 (tiếp) — [Claude] Công cụ kiểm tra quảng cáo + quét mọi server/tập

- Thêm `tools/eval-ads.js` (không thuộc app): chạy `node tools/eval-ads.js` để đo `detectAdRanges` (lấy thẳng từ index.html) trên playlist thật; báo bỏ sót / bắt nhầm. Chạy lại mỗi khi sửa hàm này.
- Quét 458 luồng (160 phim, mọi server, tập đầu/2/cuối): 450 có quảng cáo theo mẫu, 0 bỏ sót, 0 bắt nhầm; 8 luồng sạch không bị cắt gì.
- Giới hạn: "chuẩn đúng" của công cụ chính là mẫu `convertvN/` và `/vN/<hex>/`, nên không phát hiện được kiểu quảng cáo mới có đường dẫn khác. Chỉ bắt nhầm (cắt phim) thì kiểm được trọn vẹn.
- Chưa làm: phát thử trong trình duyệt; lề nhảy 0,5s/0,6s chưa đo xem có cắt mất chữ thoại.

### 2026-12-11 (tiếp) — [Claude] Phát thử thật trên Chrome Mac của Lê (bản live 927ebac+)

- Phim "Ngọa Long: Thiên Tài Quân Sư" tập 1 Vietsub (2651,8s), đã tắt tiếng. App báo "2 đoạn quảng cáo": 178,3–201,8s và 899,9–934,6s.
- Đo `currentTime` mỗi 0,25s: nhảy 178,05 → 202,58s (đoạn banner 24s) và 899,59 → 935,37s (clip cờ bạc 35s); sau đó phát liền mạch, 0 lần đứng hình ≥0,25s trong 18s sau cú nhảy thứ hai; hộp "⏩ Đã bỏ qua quảng cáo" hiện; khung hình sau cú nhảy là cảnh phim, không còn banner.
- Lề nhảy: mất ~0,5s phim trước + ~0,6s sau mỗi cú cắt (đo theo mã, chưa nghe thoại).
- Việc 3 (phím →): ở 1200s, bấm → một lần = đúng +10,000s; ← về đúng 1200s (Chrome Mac, đang tạm dừng). Chưa đo khi đang phát hoặc trên TV.
- Chưa kiểm chứng: VIDAA, tiếng (méo tiếng), Safari/điện thoại.

### 2026-12-11 (tiếp) — [Claude] Đính chính: đoạn banner KHÔNG cắt nữa, chỉ làm mờ chữ

- Lê xem "Quật Mộ Trùng Ma" (slug `quat-mo-trung-ma`) báo: tự bỏ quảng cáo cắt mất một đoạn ngắn của phim; quảng cáo ở đó chỉ là chữ ở trên hình; clip quảng cáo thật thì đã bỏ qua đúng.
- Kiểm tra playlist phim này: KHÔNG có clip cờ bạc 35s. Có đoạn `convertv10/` 177,6–200,2s (23s, là hình phim đóng chữ tài trợ) và một đoạn 2s `/v10/a9ed…/segment_0001.ts` chỉ 188 byte (gói TS rỗng, không có hình). Bản b49d1be/927ebac cắt 23s phim thật — đây là hậu quả quyết định "cắt cả hai" của tôi (sai với phim như thế này), không phải xung đột với Muse.
- Sửa: `detectAdRanges` gắn `mask:true` cho đoạn `convertvN/`. Đoạn mask: không nhảy, không vạch vàng, tải offline giữ nguyên; thay vào đó thêm lớp `.bmask` (làm mờ + tối dần, cao 20% phía trên hình) bật khi phát qua đoạn. Clip `/vN/<hex>/` vẫn tự cắt như cũ.
- `tools/eval-ads.js` đổi tiêu chí: clip phải bị cắt, banner phải được làm mờ và KHÔNG bị cắt. 458 luồng: 0 bỏ sót, 0 cắt nhầm.
- Chưa kiểm chứng: hiện/ẩn lớp mờ khi phát thật (đợi kiểm tra trên trình duyệt), `backdrop-filter` trên VIDAA (nếu không hỗ trợ vẫn còn lớp tối dần che chữ), độ cao 20% có che hết chữ ở mọi tỷ lệ khung hình/chế độ lấp đầy hay không.

### 2026-12-11 (tiếp) — [Claude] Bỏ làm mờ; chỉ cắt clip quảng cáo video

- Lê xem "Thăng cấp một mình (Phần 2)" tập 9 (bản cũ còn trong bộ nhớ đệm trình duyệt): vạch vàng ở ~3:00 trên đoạn chỉ có chữ tài trợ. Lê quyết định: chỉ bỏ qua quảng cáo dạng video; chữ tài trợ trên hình cứ để nguyên, không cần làm mờ.
- Sửa: bỏ hẳn `.bmask`/`mask`; `detectAdRanges` chỉ nhận clip `/vN/<hex>/segment_NNNN.ts` (khối ≤120s). Bỏ luôn `segSig` và nhánh dự phòng theo discontinuity (nhánh này từng cắt nhầm phim thật, và nếu giữ sẽ cắt lại đoạn `convertvN/`). Phim không có clip thì không cắt gì.
- Kiểm chứng: `node tools/eval-ads.js` 458 luồng: 0 bỏ sót clip, 0 cắt nhầm. Chạy hàm thật trên playlist: Quật Mộ Trùng Ma chỉ còn đoạn rỗng 2s ~901s; Thăng cấp một mình P2 tập 9 chỉ còn clip 35s (901–936s); Ông Già Tuyết chỉ còn đoạn 2s. Chưa phát thử trình duyệt bản này.
- Hệ quả: kiểu quảng cáo video mới có đường dẫn khác sẽ KHÔNG bị bắt (chấp nhận để khỏi cắt nhầm phim).

### 2026-12-11 (tiếp) — [Claude] Phân trang cho Thể loại / Quốc gia / mục phim (thay "Tải thêm")

- Lê báo: vào thể loại, bấm phim rồi Back thì danh sách quay về đầu (mất những gì đã "Tải thêm"). Lê muốn phân trang kiểu Google để Back quay lại đúng trang.
- Làm: `showListPage` + `pagerHtml` dùng chung cho `openCategory` (Phim mới/Phim rạp/Phim bộ/Hoạt hình/TV Shows) và `openListing` (Thể loại, Quốc gia). Thanh trang: `◂ Trước | 1 … 3 4 [5] 6 7 … N | Sau ▸` (cửa sổ ±3 trang quanh trang hiện tại, tổng số trang lấy từ `data.params.pagination.totalPages`). Đổi trang dùng `replaceNav` (không chồng thêm mục lịch sử); số trang nằm trong `history.state.rp.page` nên Back từ chi tiết phim và F5 đều về đúng trang. Bỏ `loadMore`/`loadMoreListing`/nút "Tải thêm".
- Kiểm chứng (localhost, dữ liệu thật): Hành Động 324 trang; qua trang 3, 4 bằng nút số và "Sau"; bấm phim đầu trang 4 → Back → về lại "trang 4/324" cùng phim đầu; Back lần nữa về danh sách Thể loại; Phim rạp trang 4/722 giữ nguyên sau F5. Ảnh chụp thanh trang ổn.
- Chưa kiểm chứng: điều khiển bằng remote TV (các nút trang là `.focusable`), điện thoại; chưa có ô "nhảy tới trang N" (chỉ có số quanh trang hiện tại + trang đầu/cuối); Back không khôi phục vị trí cuộn, chỉ trang.

### 2026-12-11 (tiếp) — [Claude] Phân trang: nhảy trang, ±10, nhớ vị trí cuộn

- Thêm vào thanh trang (khi >10 trang): ô "Trang" + nút Đi (Enter trong ô cũng nhảy); khi >30 trang có thêm nút −10 / +10 để dùng bằng remote TV khỏi gõ số.
- Bấm vào phim lưu `scroll` + `focus` (slug phim) vào mục lịch sử hiện tại; Back/F5 về đúng trang, cuộn về cùng vị trí và chọn đúng phim đã bấm. Đổi trang/nhảy trang thì về đầu trang.
- Kiểm chứng (localhost, dữ liệu thật): nhảy tới 150/324 bằng ô; +10 → 160; cuộn 700px, bấm phim thứ 14, Back → "trang 160/324", cuộn 700, phim đó đang được chọn. Giả lập remote bằng phím: ↓ xuống thanh trang, → tới "Sau", Enter sang trang kế. Giao diện điện thoại (375px) xuống dòng gọn.
- Chưa kiểm chứng: remote TV thật / trình duyệt VIDAA (chỉ giả lập sự kiện phím), cảm ứng thật trên điện thoại; bàn phím ảo của TV khi gõ vào ô số.

### 2026-12-11 (tiếp) — [Claude] Sửa theo rà soát phân trang

- Chạy đua: `show()` tăng `state.listReq`; `showListPage` bỏ kết quả nếu đã bấm trang khác hoặc sang màn khác trong lúc chờ. Thử bằng cách làm chậm giả lập: bấm trang 5 (chậm) rồi 6 → ra 6 và lịch sử ghi 6; đang tải trang 7 mà sang màn Thể loại → không bị đè.
- Thêm `tools/test-pager.js` (chạy `node tools/test-pager.js`): kiểm `pagerHtml` ở nhiều ca (1 trang, ≤10, 11, 31, 324; đầu/giữa/cuối; −10/+10 không vượt biên). Đã thử đột biến 2 chỗ, test đều báo sai.
- Xoá dòng thừa: `state.page`, `state.listing`, `bindCards(home)` trong `showListPage`.
- Chưa kiểm chứng: remote/bàn phím ảo TV thật, cảm ứng điện thoại thật.

### 2026-12-12 — [Claude] Hiện điểm đánh giá phim (★) lấy từ API

- Lê muốn có sao đánh giá như kkphim. API `phimapi.com` trả sẵn `tmdb` và `imdb` (`vote_average`, `vote_count`) ở cả danh sách (`/v1/api/danh-sach/...`, `/the-loai`, `/quoc-gia`, `/danh-sach/phim-moi-cap-nhat`) lẫn chi tiết `/phim/<slug>`. Không cần gọi thêm API.
- Làm: `ratingList(m)` (bỏ nguồn <10 lượt chấm hoặc điểm 0, để khỏi hiện 8.0 từ 2 người); thẻ phim hiện huy hiệu `★ 7.6` góc phải trên (lấy nguồn nhiều lượt chấm nhất); trang chi tiết có dòng "Đánh giá: ★ 6.9/10 IMDb (28.229 lượt) • ★ 7.6/10 TMDB (730 lượt)". Hàng "Xem tiếp" (`continueCardHtml`) không có điểm.
- Kiểm chứng (localhost, dữ liệu thật): Phim rạp trang 1: 15/24 phim có huy hiệu, 9 phim chưa đủ lượt nên ẩn; chi tiết "Quật Mộ Trùng Ma" hiện đúng điểm; ảnh chụp ổn.
- Chưa kiểm chứng: TV/điện thoại thật (đã có CSS nhỏ cho màn hẹp); thẻ ở "Yêu thích" chỉ có điểm nếu dữ liệu lưu lúc thêm có `imdb`/`tmdb`.

### 2026-12-12 (tiếp) — [Claude] Hàng "⭐ Đề xuất — phim từ 7★ trở lên" trong Thể loại/Quốc gia

- Lê muốn: chọn thể loại (vd Kinh dị) thì có phần đề xuất phim từ 7 sao trở lên.
- API `phimapi.com` nhận tham số `sort_field=tmdb.vote_average`/`imdb.vote_average` nhưng KHÔNG sắp xếp thật (kết quả y nguyên) — nên lọc ở phía app: `loadRecommend` tải song song 8 trang đầu (24 phim/trang) của mục, lọc phim có điểm ≥7 (`bestRating`: nguồn nhiều lượt chấm nhất, ≥10 lượt), bỏ trùng, xếp điểm cao trước, lấy 12 phim; hiện thành một hàng ngang phía trên danh sách, chỉ ở trang 1. Có bộ nhớ đệm theo mục (`state.recCache`) trong phiên; kết quả cũ bị bỏ nếu đã sang trang/màn khác (`listReq`). Phim đề xuất bấm vào/Back cũng nhớ vị trí như lưới.
- Kiểm chứng (localhost, dữ liệu thật): Kinh Dị → 12 phim, toàn ≥7★ (8,4 … 7,3), tải trong ~0,5s; Hàn Quốc 12; Thể Thao 12; Phim 18+ chỉ 2 phim (hiện ít, vẫn đúng); trang 2 không có hàng đề xuất; bấm "Godzilla Trừ Một" từ hàng đề xuất → Back về đúng trang và chọn đúng phim. Ảnh chụp ổn.
- Giới hạn: chỉ xét 8 trang đầu (≈192 phim mới cập nhật nhất của mục), không phải toàn bộ mục (Kinh dị 114 trang) → là "đề xuất trong phim mới", không phải "hay nhất mọi thời đại". 8 yêu cầu mạng mỗi lần mở một mục mới (có đệm). Chưa thử TV/điện thoại thật.

### 2026-12-12 (tiếp) — [Claude] Hàng Đề xuất: "Xem thêm" + "Tìm thêm"; bỏ chữ "từ 7★ trở lên"

- Lê: hàng đề xuất chỉ vuốt được ít phim, muốn xem thêm; sau đó muốn bỏ chữ "phim từ 7★ trở lên" ở tiêu đề.
- Làm: hàng ngang hiện 12 phim điểm cao nhất; nút "Xem thêm (N phim) ▾" mở thành lưới đủ phim đã tìm được, "Thu gọn ▴" để đóng; nút "Tìm thêm phim hay ▾" quét tiếp 8 trang kế (đến hết các trang của mục) rồi tự mở lưới. Tiêu đề: "⭐ Đề xuất — N phim" (ngưỡng ≥7★ vẫn áp dụng, chỉ không ghi ra). Trạng thái lưu theo mục trong `state.recCache` (cả danh sách đã quét, trang kế, đang mở/đóng).
- Sửa kèm: Back từ phim trong hàng đề xuất trước đây chọn nhầm phim (chỉ tìm trong lưới chính); nay chạy `loadRecommend` trước khi tìm phim cần chọn lại, nên đúng phim + đúng vị trí cuộn.
- Kiểm chứng (localhost, dữ liệu thật, Kinh Dị): 28 phim ban đầu → mở lưới 28 → "Tìm thêm" lên 39 (quét tới trang 16/114), toàn ≥7★; bấm phim thứ 18 trong lưới đề xuất → Back: đúng phim, cuộn 624,5 đúng như trước khi bấm.
- Giới hạn: F5 (tải lại trang) khi đang ở phim trong hàng đề xuất: hàng được tải lại sau nên có thể không cuộn/chọn đúng phim đó (chỉ Back trong phiên là đúng). Chưa thử TV/điện thoại thật.
