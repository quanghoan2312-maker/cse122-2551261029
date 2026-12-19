// 1. Hiển thị lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
  const gio = new Date().getHours();
  const theLoiChao = document.getElementById("loi-chao");

  if (gio < 12) {
    theLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio <= 17) {
    theLoiChao.textContent = "Chào buổi chiều!";
  } else {
    theLoiChao.textContent = "Chào buổi tối!";
  }
}

// 2. Cập nhật tờ lịch theo Ngày - Tháng - Năm
function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày hợp lệ (tránh trường hợp nhập 31/02 bị tự nhảy sang tháng 3)
  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
    return;
  }

  const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const thuTrongTuan = dinhDangThu.format(date);

  document.getElementById("hien-thi-nam").textContent = nam;
  document.getElementById("hien-thi-thang").textContent = "Tháng " + thang;
  document.getElementById("hien-thi-ngay").textContent = ngay;
  document.getElementById("hien-thi-thu").textContent = thuTrongTuan;
}

// 3. Xử lý sự kiện submit biểu mẫu
document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = parseInt(document.getElementById("input-ngay").value, 10);
  const thang = parseInt(document.getElementById("input-thang").value, 10);
  const nam = parseInt(document.getElementById("input-nam").value, 10);

  inLich(ngay, thang, nam);
});

// Khởi chạy khi tải trang
capNhatLoiChao();
inLich(24, 12, 2026);