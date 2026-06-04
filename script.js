(function(){
  const cfg = window.ROCKET_BUBBLE_CONFIG || {};
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#navMenu');
  const serviceModal = document.querySelector('#serviceModal');
  const leadModal = document.querySelector('#leadModal');
  const serviceQrBox = document.querySelector('#serviceQrBox');
  const leadQrBox = document.querySelector('#leadQrBox');
  const friendQrBox = document.querySelector('#friendQrBox');
  const officialWechatQrBox = document.querySelector('#officialWechatQrBox');
  const footerCompany = document.querySelector('#footerCompany');
  const serviceLink = document.querySelector('#serviceLink');
  const footerContact = document.querySelector('#footerContact');
  const year = document.querySelector('#year');
  if(year) year.textContent = new Date().getFullYear();

  if(navToggle && navMenu){
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a,button').forEach(el => el.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  function openModal(modal){
    if(modal){
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }
  }
  function closeModals(){
    [serviceModal, leadModal].forEach(modal => modal && modal.setAttribute('aria-hidden','true'));
    document.body.style.overflow = '';
  }

  function openService(){
    if(cfg.qywxServiceUrl){
      window.open(cfg.qywxServiceUrl, '_blank', 'noopener');
      return;
    }
    openModal(serviceModal);
  }
  function openLead(){
    openModal(leadModal);
  }

  function injectQr(box, src, alt){
    if(!box) return;
    if(src){
      box.innerHTML = '';
      const img = document.createElement('img');
      img.src = src;
      img.alt = alt;
      box.appendChild(img);
    }
  }

  document.querySelectorAll('.js-service').forEach(btn => btn.addEventListener('click', openService));
  document.querySelectorAll('.js-lead').forEach(btn => btn.addEventListener('click', openLead));
  document.querySelectorAll('.js-close-modal').forEach(btn => btn.addEventListener('click', closeModals));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModals(); });

  injectQr(serviceQrBox, cfg.qywxServiceQrImage, '企业微信客服二维码');
  injectQr(leadQrBox, cfg.qywxFriendQrImage, '企微好友活码');
  injectQr(friendQrBox, cfg.qywxFriendQrImage, '课程顾问客户联系活码');
  injectQr(officialWechatQrBox, cfg.officialWechatQrImage, '火箭泡英语官方微信二维码');

  if(serviceLink){
    if(cfg.qywxServiceUrl){
      serviceLink.href = cfg.qywxServiceUrl;
      serviceLink.style.display = 'inline-flex';
    }else{
      serviceLink.style.display = 'none';
    }
  }

  document.querySelectorAll('.js-trial').forEach(link => {
    link.addEventListener('click', (e) => {
      if(cfg.feishuTrialFormUrl){
        e.preventDefault();
        window.open(cfg.feishuTrialFormUrl, '_blank', 'noopener');
      }
    });
    if(cfg.feishuTrialFormUrl){
      link.setAttribute('href', cfg.feishuTrialFormUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
    }
  });

  const contactBits = [];
  if(footerCompany && cfg.companyName) footerCompany.textContent = cfg.companyName;
  if(cfg.contactPhone) contactBits.push('电话：' + cfg.contactPhone);
  if(cfg.contactEmail) contactBits.push('邮箱：' + cfg.contactEmail);
  if(cfg.contactAddress) contactBits.push('地址：' + cfg.contactAddress);
  if(footerContact && contactBits.length) footerContact.textContent = contactBits.join('｜');
})();
