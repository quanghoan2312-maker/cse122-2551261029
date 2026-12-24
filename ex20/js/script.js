const anh = document.querySelector('#anh');
const cacNut = document.querySelectorAll('.thanh-nut button');
const thayDoiHieuUng = (effect) => {
  cacNut.forEach((n) => {
    n.classList.remove('active');
    n.setAttribute('aria-pressed', 'false');
  });

  const nutActive = document.querySelector('.thanh-nut button.active');
  if (nutActive) {
    nutActive.classList.add('active');
    nutActive.setAttribute('aria-pressed', 'true');
  }

  anh.dataset.effect = effect;
};
