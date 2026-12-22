# Bài tập HTML và CSS - Bài 8: Trang tin "Ai? Cái gì? Ở đâu? ..."

## Mô tả

Trang tin theo chuyên mục gồm thanh tiêu đề, menu chuyên mục bên trái (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc) và khu vực nội dung bên phải. Trang có 4 chuyên mục: Tình yêu và gia đình (2 bài viết), Sức khỏe (2 bài viết), Du lịch (đang cập nhật) và Ẩm thực (1 bài viết). Mỗi chuyên mục có liên kết "Về đầu trang".

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex08/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang tin.

## Tệp chính

- `index.html`: cấu trúc trang tin, menu chuyên mục và 4 chuyên mục nội dung.
- `css/style.css`: giao diện, bố cục hai cột và giao diện cho màn hình nhỏ.
- `images/`: ảnh minh họa cho các bài viết (trầu cau, bữa cơm, dinh dưỡng, bỏ thuốc lá, ẩm thực).

## Tác giả

- **Mã sinh viên:** `2551261029`
- **GitHub:** [quanghoan2312-maker/cse122-2551261029](https://github.com/quanghoan2312-maker/cse122-2551261029)
