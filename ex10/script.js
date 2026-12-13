(function () {
  const form = document.getElementById('contactForm');
  const thongBao = document.getElementById('thongBao');
  const hoTenInput = document.getElementById('hoTen');
  const emailInput = document.getElementById('email');
  const chuDeSelect = document.getElementById('chuDe');
  const noiDungInput = document.getElementById('noiDung');
  const dongYCheckbox = document.getElementById('dongY');

  function hienThongBao(noiDung, loai) {
    thongBao.textContent = noiDung;
    thongBao.className = 'thong-bao hien-thi ' + loai;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const hoTen = hoTenInput.value.trim();
    const email = emailInput.value.trim();
    const noiDung = noiDungInput.value.trim();

    if (!hoTen || !email || !noiDung) {
      hienThongBao('Vui lòng điền đầy đủ Họ và tên, Email và Nội dung trước khi gửi.', 'loi');
      return;
    }

    if (!emailInput.checkValidity()) {
      hienThongBao('Địa chỉ Email chưa đúng định dạng. Vui lòng kiểm tra lại.', 'loi');
      emailInput.focus();
      return;
    }

    if (!dongYCheckbox.checked) {
      hienThongBao('Vui lòng đánh dấu đồng ý nhận email phản hồi.', 'loi');
      dongYCheckbox.focus();
      return;
    }

    hienThongBao(
      'Cảm ơn ' + hoTen + '! Yêu cầu về chủ đề "' + chuDeSelect.value + '" đã được ghi nhận. Chúng tôi sẽ phản hồi qua ' + email + ' trong 24 giờ.',
      'thanh-cong'
    );
  });

  form.addEventListener('reset', function () {
    thongBao.className = 'thong-bao';
    thongBao.textContent = '';
  });
})();
