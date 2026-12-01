# Hướng Dẫn Tùy Chỉnh & Deploy Thiệp Cưới Online

Bộ thiệp cưới online này được thiết kế tinh gọn, trang trọng và tương thích hoàn chỉnh với **điện thoại (iOS/Android), máy tính bảng (iPad/Android Tablet), laptop và màn hình PC lớn**, tối ưu cả khi mở trực tiếp trong **Zalo / Messenger / Facebook**.

## 1. Cấu Trúc Thư Mục

```text
thiep-cuoi-online/
├── index.html          # Giao diện chính (đã chuẩn SEO & ảnh preview khi gửi link Zalo/FB)
├── styles.css          # Giao diện responsive cho mọi kích thước màn hình
├── config.js           # NƠI DUY NHẤT BẠN CẦN SỬA THÔNG TIN ĐÁM CƯỚI
├── script.js           # Xử lý đếm ngược, nhạc nền, album 10 ảnh dọc, lịch .ics
└── assets/
    ├── images/
    │   ├── hero-cover.jpg   # Ảnh bìa đầu trang
    │   ├── chure.jpg        # Ảnh chân dung Chú Rể
    │   ├── codau.jpg        # Ảnh chân dung Cô Dâu
    │   └── album/           # 10 ảnh dọc cho mục "Album of Love"
    │       ├── anh-01.jpg   # Khung dọc cao (9:16)
    │       ├── anh-02.jpg   # Khung dọc (3:4)
    │       ├── anh-03.jpg   # Khung dọc cao (9:16)
    │       ├── anh-04.jpg   # Khung dọc (3:4)
    │       ├── anh-05.jpg   # Khung dọc cao (9:16)
    │       ├── anh-06.jpg   # Khung dọc (3:4)
    │       ├── anh-07.jpg   # Khung dọc cao (9:16)
    │       ├── anh-08.jpg   # Khung dọc (3:4)
    │       ├── anh-09.jpg   # Khung dọc (3:4)
    │       └── anh-10.jpg   # Khung dọc (3:4)
    └── audio/               # (Tùy chọn) Đặt file love-story-indila.mp3 vào đây
```

---

## 2. Chỉnh Sửa Thông Tin & Thay Ảnh Trước Khi Deploy

1. Mở file **`config.js`** bằng bất kỳ trình soạn thảo nào (VS Code, Notepad...) để cập nhật:
   - **`couple`**: Họ tên bố mẹ hai bên, tên cô dâu chú rể.
   - **`events`**: Thời gian tổ chức và đường link Google Maps chính xác của Nhà Gái, Nhà Trai.
2. **Thay 10 ảnh thật của hai bạn vào mục "Album of Love"**:
   - Chỉ cần chép đè 10 ảnh dọc của bạn vào `assets/images/album/` từ **`anh-01.jpg`** đến **`anh-10.jpg`**.
   - Các ảnh số **01, 03, 05, 07** được bố trí khung dọc cao (`9:16`), các ảnh **02, 04, 06, 08, 09, 10** bố trí khung dọc (`3:4`) xếp so le cân đối đẹp mắt trên cả điện thoại (2 cột) lẫn máy tính (4 cột).
   - Ảnh tự động căn khung gọn gàng (`object-fit: cover`), nên kể cả bạn dùng ảnh 3:4 hay 9:16 đều hiển thị đẹp không bị méo!
3. **Thêm nhạc nền MP3**: Chép file `love-story-indila.mp3` vào `assets/audio/love-story-indila.mp3` (nếu chưa có file MP3, khi deploy lên web thiệp sẽ tự dự phòng phát nhạc từ YouTube).

---

## 3. Deploy Miễn Phí Lên GitHub Pages (Dạng `https://<ten-ban>.github.io/wedding-invite/`)

Bộ mã nguồn đã được cấu hình sẵn đường dẫn tương đối + file `.nojekyll`, chỉ cần tải lên GitHub là chạy ngay:

### Bước 1: Tạo Repository trên GitHub
1. Đăng nhập [https://github.com](https://github.com) → bấm dấu **`+`** góc trên phải → chọn **New repository**.
2. Đặt tên repository là **`wedding-invite`** (hoặc tên bất kỳ, ví dụ `vanngoc-lemai`), chọn chế độ **Public** → bấm **Create repository**.

### Bước 2: Đẩy toàn bộ file trong `thiep-cuoi-online/` lên
- **Cách dễ nhất (không cần gõ lệnh):** Trong trang repo vừa tạo, bấm **uploading an existing file** → kéo thả toàn bộ file & thư mục bên trong `thiep-cuoi-online/` (`index.html`, `styles.css`, `config.js`, `script.js`, `.nojekyll`, và thư mục `assets/`) → bấm **Commit changes**.
- **Hoặc dùng lệnh Git:**
  ```
  cd thiep-cuoi-online
  git init
  git add .
  git commit -m "Deploy thiep cuoi online"
  git branch -M main
  git remote add origin https://github.com/<ten-github-cua-ban>/wedding-invite.git
  git push -u origin main
  ```

### Bước 3: Bật GitHub Pages
1. Vào tab **Settings** của repository → chọn mục **Pages** ở thanh bên trái.
2. Tại **Build and deployment → Source**, chọn **Deploy from a branch**.
3. Chọn branch **`main`** và thư mục **`/ (root)`** → bấm **Save**.
4. Chờ khoảng 1–2 phút và tải lại trang: link thiệp cưới của bạn sẽ xuất hiện ở dạng:
   **`https://<ten-github-cua-ban>.github.io/wedding-invite/`**

> **Mẹo để hiện ảnh bìa đẹp khi gửi link qua Facebook / Zalo / Messenger:**
> Sau khi có link, mở [index.html](file:///home/antigravity/thiep-cuoi-online/index.html) và sửa dòng:
> `<meta property="og:image" content="assets/images/hero-cover.jpg" />`
> thành đường dẫn đầy đủ:
> `<meta property="og:image" content="https://<ten-github-cua-ban>.github.io/wedding-invite/assets/images/hero-cover.jpg" />`

*(Ngoài GitHub Pages, bạn cũng có thể kéo thả thư mục `thiep-cuoi-online` lên [Netlify Drop](https://app.netlify.com/drop) hoặc [Vercel](https://vercel.com) hoàn toàn miễn phí.)*
