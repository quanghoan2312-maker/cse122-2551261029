# Bài tập HTML, CSS và JavaScript - Bài 12: Ứng dụng In lịch tờ theo Ngày - Tháng - Năm

## Mô tả

Trang ứng dụng in lịch tờ theo Ngày - Tháng - Năm. Tờ lịch hiển thị năm, tháng, ngày và thứ. Trang hiển thị lời chào theo giờ hiện tại của máy tính: "Chào buổi sáng!", "Chào buổi chiều!", "Chào buổi tối!". Người dùng nhập ngày, tháng, năm rồi bấm nút "In lịch" để cập nhật tờ lịch. Trang báo lỗi nếu ngày tháng năm không hợp lệ (ví dụ 31/02).

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex12/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem tờ lịch.

## Tệp chính

- `index.html`: cấu trúc trang, tờ lịch, lời chào và biểu mẫu nhập ngày tháng năm.
- `css/style.css`: giao diện, bố cục và định dạng tờ lịch, biểu mẫu.
- `js/script.js`: lời chào theo giờ, in lịch theo ngày tháng năm, kiểm tra ngày hợp lệ và xử lý sự kiện submit.

## Tác giả

- **Mã sinh viên:** `2551261029`
- **GitHub:** [quanghoan2312-maker/cse122-2551261029](https://github.com/quanghoan2312-maker/cse122-2551261029)
