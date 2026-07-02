const hamburgerBtn = document.getElementById('hamburgerBtn');
const sideMenu = document.getElementById('sideMenu');
const overlay = document.getElementById('overlay');

function toggleMenu() {
  const isOpen = sideMenu.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  hamburgerBtn.classList.toggle('active', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
}

hamburgerBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// 點擊選單連結後自動關閉選單
document.querySelectorAll('.side-menu a').forEach(link => {
  link.addEventListener('click', () => {
    if (sideMenu.classList.contains('open')) toggleMenu();
  });
});

// ===== 訂餐流程 learn more 收合/展開（僅首頁 index.html 有這些元素） =====
const learnMoreBtn = document.getElementById('learnMoreBtn');
const orderFlow = document.getElementById('orderFlow');

if (learnMoreBtn && orderFlow) {
  learnMoreBtn.addEventListener('click', () => {
    const isOpen = orderFlow.classList.toggle('open');
    learnMoreBtn.classList.toggle('open', isOpen);
    learnMoreBtn.setAttribute('aria-expanded', isOpen);

    if (isOpen) {
      // 展開後將 learn more 按鈕移動到完整訂餐流程最下方
      orderFlow.appendChild(learnMoreBtn);
    } else {
      // 收合後將按鈕移回原本位置（訂餐流程按鈕下方）
      document.querySelector('.flow-cta').appendChild(learnMoreBtn);
    }
  });
}

// ===== 創辦人介紹彈窗（僅品牌介紹頁 brand.html 有這些元素） =====
const founderDetailLink = document.getElementById('founderDetailLink');
const founderModal = document.getElementById('founderModal');
const founderClose = document.getElementById('founderClose');

if (founderDetailLink && founderModal && founderClose) {
  founderDetailLink.addEventListener('click', () => {
    founderModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  founderClose.addEventListener('click', () => {
    founderModal.classList.remove('open');
    document.body.style.overflow = '';
  });
}
