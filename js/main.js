// 1. 手机端菜单折叠切换
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// 点击导航链接后自动收起手机端菜单
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// 2. 艺术作品分类筛选
const tabBtns = document.querySelectorAll('.tab-btn');
const artCards = document.querySelectorAll('#gallery .art-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    artCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 3. 高清大图灯箱预览
function openLightbox(card) {
  const img = card.querySelector('img');
  const title = card.querySelector('h3').innerText;
  const desc = card.querySelector('p').innerText;

  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxCaption').innerText = `${title} — ${desc}`;
  document.getElementById('lightbox').classList.add('show');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
}

// 4. 点击“咨询收藏此作”自动跳转到联系表单并填入画作名称
function inquireArt(artName) {
  const noteInput = document.getElementById('inquiryNote');
  noteInput.value = `您好，我对李老师的在售原作 ${artName} 很感兴趣，想进一步了解收藏详情。`;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  noteInput.focus();
}

// 5. 一键复制微信号
function copyWechat() {
  const wechat = document.getElementById('wechatNum').innerText;
  navigator.clipboard.writeText(wechat).then(() => {
    alert(`已复制微信号：${wechat}，可直接前往微信添加好友交流。`);
  });
}

// 6. 提交收藏咨询单（生成可复制文本）
function submitInquiry(e) {
  e.preventDefault();
  const name = document.getElementById('visitorName').value;
  const contact = document.getElementById('visitorContact').value;
  const note = document.getElementById('inquiryNote').value;
  const summary = `【李老师艺术空间 · 收藏咨询】\n称呼：${name}\n联系方式：${contact}\n需求：${note}`;

  navigator.clipboard.writeText(summary).then(() => {
    alert('咨询信息已自动复制到剪贴板！您可以直接粘贴发送给李老师微信。');
  }).catch(() => {
    alert('感谢您的留言！请添加页面上的微信联系李老师工作室。');
  });
}
