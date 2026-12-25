// Floating WhatsApp and Call buttons. Numbers come from Admin > Contact Details.
(() => {
  const URL_ = "https://cixlmdmycwxuvguzsbbh.supabase.co";
  const KEY = "sb_publishable_7M67DGKa0cpRKCel2IfMGw_uHFjKBO_";
  const DEFAULT_WHATSAPP = "918087278169";

  const style = document.createElement('style');
  style.textContent = `
    .fab-box{position:fixed; right:14px; bottom:calc(18px + env(safe-area-inset-bottom,0px)); z-index:60; display:flex; flex-direction:column; gap:12px;}
    .fab{width:54px; height:54px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; box-shadow:0 6px 18px rgba(0,0,0,.3);}
    .fab svg{width:28px; height:28px;}
    .fab-wa{background:#1f9d55;} .fab-call{background:#7d5539;}
    .fab[hidden]{display:none;}`;
  document.head.appendChild(style);

  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const phonePath = 'M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3a2.5 2.5 0 0 1-2.7 2.5A16.5 16.5 0 0 1 4 5.7 2.5 2.5 0 0 1 6.5 3z';

  const box = document.createElement('div');
  box.className = 'fab-box';
  box.innerHTML = `
    <a class="fab fab-wa" target="_blank" rel="noopener" aria-label="WhatsApp us">${icon('<path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z"/><path transform="translate(6.5 6.5) scale(.45)" d="' + phonePath + '"/>')}</a>
    <a class="fab fab-call" aria-label="Call us" hidden>${icon('<path d="' + phonePath + '"/>')}</a>`;
  document.body.appendChild(box);
  const wa = box.querySelector('.fab-wa');
  const call = box.querySelector('.fab-call');

  const setWhatsapp = n => {
    wa.href = `https://wa.me/${n}?text=${encodeURIComponent('Hello Fujail Furniture, I want to know about your furniture.')}`;
  };
  setWhatsapp(DEFAULT_WHATSAPP);

  fetch(`${URL_}/rest/v1/Settings?select=*`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } })
    .then(r => r.ok ? r.json() : [])
    .then(rows => {
      const map = {};
      rows.forEach(r => map[r.key] = r.value || '');
      const w = (map.whatsapp || '').replace(/\D/g, '');
      if (w) setWhatsapp(w);
      const p = (map.phone || '').replace(/[^0-9+]/g, '');
      if (p) { call.href = `tel:${p}`; call.hidden = false; }
    })
    .catch(() => {});
})();
