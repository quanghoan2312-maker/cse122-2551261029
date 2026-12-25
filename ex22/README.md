# Bài tập HTML và CSS - Bài 22: Chế độ Tối / Sáng (Dark / Light Theme)

## Mô tả

Trang giới thiệu và minh họa tính năng chuyển đổi chế độ Tối / Sáng sử dụng biến CSS (CSS Variables), chuyển màu mượt và JavaScript.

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
  # mở http://localhost:8000/ex22/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem và thử chuyển đổi theme.

## Tệp chính

- `index.html`: cấu trúc trang giới thiệu chế độ Tối / Sáng.
- `css/style.css`: định nghĩa biến CSS và hiệu ứng chuyển màu mượt giữa hai chế độ.
- `js/script.js`: xử lý chuyển đổi giữa chế độ Tối và Sáng.

## Tác giả

- **Tác giả:** Ngô Quang Hoàn
- **Mã sinh viên:** `2551261029`
- **GitHub:** [quanghoan2312-maker/cse122-2551261029](https://github.com/quanghoan2312-maker/cse122-2551261029)
