# RoPhimChill v2 — Web app xem phim mọi thiết bị + chống chặn bằng proxy

Bộ file gồm:
- `index.html` — toàn bộ app trong 1 file. Chạy trên TV (trình duyệt VIDAA),
  điện thoại, máy tính bảng, PC. Tự co giãn giao diện theo màn hình, hỗ trợ
  remote TV (phím mũi tên + OK + Back), chạm và chuột.
- `cloudflare-worker.js` — mã nguồn proxy miễn phí trên Cloudflare, dùng khi
  bị nhà mạng chặn (xem mục 3).

App lấy dữ liệu + link phát từ API công khai của KKPhim (phimapi.com).
Trình duyệt gọi thẳng sang đó (API cho phép CORS `*`).

---

## 1. Đưa app lên mạng (làm 1 lần)

Cách dễ nhất — **Netlify Drop**: vào `app.netlify.com/drop`, kéo thả thư mục
chứa `index.html` vào, nhận link dạng `https://ten-ngau-nhien.netlify.app`.
Mở link đó trên mọi thiết bị là dùng được. (GitHub Pages / Cloudflare Pages
cũng được.)

Cách thử nhanh trong nhà: chạy trên máy Mac bằng lệnh
`python3 -m http.server 8080` trong thư mục chứa file, rồi mở
`http://<IP-máy-Mac>:8080` trên TV/điện thoại cùng Wi-Fi (máy Mac phải đang bật).

## 2. Cách dùng

- TV: phím mũi tên di chuyển (viền vàng), OK chọn, Back quay lại.
- Điện thoại/PC: chạm/bấm như web thường, có ô tìm kiếm ở trên cùng.
- Chọn phim → chọn server → chọn tập để phát. Nếu link trực tiếp lỗi, app tự
  thử player dự phòng của KKPhim (nút "Đổi sang player dự phòng").
- Mục Yêu thích lưu ngay trên thiết bị (localStorage), không cần tài khoản.
- Quảng cáo chèn trong phim (kiểu đoạn cờ bạc ~58 giây): player tự phát hiện
  và bỏ qua khi xem tới, đánh dấu vạch vàng trên thanh tiến trình. Mặc định
  bật; tắt/bật trong ⚙ → "Quảng cáo trong phim". Tải tập về xem offline cũng
  tự cắt bỏ các đoạn này. (Player dự phòng thì không bỏ qua được.)

## 3. Chống chặn bằng proxy Cloudflare

**Nguyên lý:** file HTML một mình KHÔNG vượt được chặn — vì thiết bị vẫn phải
gọi tới domain phimapi.com và CDN video, là những domain bị chặn. Muốn vượt,
mọi yêu cầu phải đi vòng qua một "cầu trung gian" có domain không bị chặn.
Cầu đó là Cloudflare Worker dưới đây — miễn phí, chạy trên domain
`workers.dev` của chính bạn.

**Các bước (khoảng 5–10 phút, làm trên điện thoại/máy tính):**

1. Vào `dash.cloudflare.com` → đăng ký tài khoản miễn phí.
2. Menu **Workers & Pages** → **Create** → **Create Worker**.
3. Đặt tên, ví dụ `phim-proxy` → **Deploy**.
4. Bấm **Edit code**, xoá hết mã mẫu, dán toàn bộ nội dung file
   `cloudflare-worker.js` vào → **Deploy**.
5. Kiểm tra: mở `https://phim-proxy.<tên-của-bạn>.workers.dev/?url=https://phimapi.com/v1/api/home`
   — thấy dữ liệu JSON hiện ra là proxy chạy tốt.
6. Nối proxy vào app, chọn 1 trong 2 cách:
   - **Dễ nhất:** mở app bằng link có thêm ở cuối:
     `https://<link-app-netlify>?proxy=https://phim-proxy.<tên-của-bạn>.workers.dev`
     App tự lưu proxy, từ lần sau mở link thường cũng tự dùng.
   - Hoặc mở app → mục **⚙ Proxy** → dán địa chỉ worker → **Lưu proxy**.

Sau khi nối: app vẫn gọi trực tiếp trước; hễ gọi trực tiếp thất bại (dấu hiệu
bị chặn) nó **tự chuyển qua proxy** cho API, ảnh poster và cả link video —
kể cả từng đoạn video nhỏ (worker tự viết lại playlist HLS).

**Giới hạn cần biết (nói thẳng):**
- Gói Worker miễn phí: 100.000 yêu cầu/ngày — xem phim gia đình thoải mái
  (một tập phim tốn vài trăm yêu cầu cho các đoạn video).
- Một số CDN video của KKPhim chặn IP của trung tâm dữ liệu; nếu gặp tập nào
  qua proxy vẫn lỗi, bấm "Đổi sang player dự phòng", hoặc hôm đó xem trực tiếp
  + đổi DNS máy sang 1.1.1.1. Proxy tăng khả năng vào được lên rất nhiều
  nhưng không cam kết 100% với mọi server phim.
- Nếu sau này domain `workers.dev` cũng bị chặn, có thể gắn tên miền riêng
  của bạn vào Worker (Cloudflare cho gắn miễn phí) là đi tiếp được.

## 4. Giới hạn khác

- Chỉ dùng cá nhân trong gia đình; nội dung phim thuộc bản quyền của nhà
  phát hành/KKPhim.
- Nếu KKPhim đổi domain API, sửa 1 dòng `API` ở đầu phần script trong
  `index.html`.
