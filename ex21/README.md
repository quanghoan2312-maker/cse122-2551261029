# Bài tập HTML và CSS - Bài 21: Hệ thống bài tập Lập trình Web

## Mô tả

Trang giao diện hệ thống bài tập Lập trình Web với banner, logo, các banner quảng cáo và bố cục nội dung.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex21/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: cấu trúc trang hệ thống bài tập Lập trình Web.
- `css/style.css`: định dạng giao diện và bố cục trang.
- `images/`: chứa logo (`LogoTT.gif`), nền banner (`Nen_banner.jpg`) và ảnh quảng cáo (`Qcao01.gif`, `Qcao02.gif`).

## Tác giả

- **Tác giả:** Ngô Quang Hoàn
- **Mã sinh viên:** `2551261029`
- **GitHub:** [quanghoan2312-maker/cse122-2551261029](https://github.com/quanghoan2312-maker/cse122-2551261029)
