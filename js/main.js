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

 


// 4. 点击“咨询收藏此作”自动跳转到联系表单并选中对应画作
function inquireArt(artName) {
  const selectEl = document.getElementById('artSelect');
  for (let i = 0; i < selectEl.options.length; i++) {
    if (selectEl.options[i].value.includes(artName)) {
      selectEl.selectedIndex = i;
      break;
    }
  }
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('visitorName').focus();
}







// 5. 一键复制微信号
function copyWechat() {
  const wechat = document.getElementById('wechatNum').innerText;
  navigator.clipboard.writeText(wechat).then(() => {
    alert(`已复制微信号：${wechat}，可直接前往微信添加好友交流。`);
  });
}


// 6. 生成带专属编号的预约凭证（兼容所有浏览器及本地直接打开）
let latestTicketText = '';

function generateArtTicket(e) {
  e.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const phone = document.getElementById('visitorPhone').value.trim();
  const art = document.getElementById('artSelect').value;
  // 新增：读取留言内容，没填则显示“无”
  const note = document.getElementById('visitorNote').value.trim() || '无';

  // 生成随机4位预约编号（完全保留你原有的编号规则）
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const ticketId = `LZH-${randomCode}`;

  document.getElementById('ticketNo').innerText = `编号：${ticketId}`;
  document.getElementById('ticketContent').innerHTML = `
    <div><strong>预约人：</strong>${name}</div>
    <div><strong>联系电话：</strong>${phone}</div>
    <div><strong>意向作品：</strong>${art}</div>
    <div><strong>补充留言：</strong>${note}</div>
  `;

  // 同步更新一键复制发给微信的文本内容
  latestTicketText = `【李正衡艺术空间 · 收藏预约】\n预约编号：${ticketId}\n姓名：${name}\n电话：${phone}\n意向作品：${art}\n补充留言：${note}`;
  document.getElementById('artTicketBox').style.display = 'block';
}

// 兼容所有环境的复制功能（完全保留你原有的优秀代码，无需改动）
function copyTicketText() {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(latestTicketText).then(() => {
      alert('预约信息已复制！请打开微信粘贴发送给李老师。');
    });
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = latestTicketText;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('预约信息已复制！请打开微信粘贴发送给李老师。');
  }
}


function copyKuaishouId() {
  const ksId = '3xgzpdhpyfyv7h6';
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(ksId).then(() => {
      alert('快手号 3xgzpdhpyfyv7h6 已复制！请打开快手 App 搜索关注“李正衡”。');
    });
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = ksId;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('快手号 3xgzpdhpyfyv7h6 已复制！请打开快手 App 搜索关注“李正衡”。');
  }
}

