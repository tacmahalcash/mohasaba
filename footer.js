// footer.js - الكشف الخاص = العملاء بتتلون
(function(){
  var f = document.getElementById('footer');
  if(!f) return;
  document.querySelectorAll('style[data-footer]').forEach(function(s){ s.remove(); });
  var style = document.createElement('style');
  style.setAttribute('data-footer','1');
  style.innerHTML = `
    #footer{position:fixed;bottom:0;left:0;right:0;width:100%;background:#fff;border-top:1px solid #ddd;display:flex;z-index:9999;padding:3px 6px}
    #footer a{flex:1;text-align:center;text-decoration:none;color:#64748b;font-size:14px;font-weight:bold;padding:0;display:flex;justify-content:center;align-items:center;background:none !important}
    #footer a .pill{display:inline-flex;align-items:center;gap:5px;padding:6px 24px;border-radius:8px;line-height:1.4;background:none !important;color:inherit}
    #footer a .pill svg{width:18px;height:18px;stroke:#64748b}
    #footer a.active{color:#0f766e !important;background:none !important}
    #footer a.active .pill{background:rgba(15,118,110,0.82) !important;color:#fff !important;box-shadow:0 4px 14px rgba(15,118,110,0.45);backdrop-filter:blur(4px)}
    #footer a.active .pill svg{stroke:#fff !important}
  `;
  document.head.appendChild(style);

  // ===== هون التصليح الجديد 👇 =====
  var url = location.href.toLowerCase();

  // اذا الرابط فيه عميل - حتى لو كان كشف - يعني انت جوات العملاء
  var isClients = url.includes('client') || url.includes('customer') || url.includes('عملاء') || url.includes('عميل');

  // الكشف العام بس - اذا ما فيه عميل
  var isTrans = !isClients && (url.includes('trans') || url.includes('kashf') || url.includes('كشف') || url.includes('statement') || url.includes('report'));

  // اذا مو عملاء ومو كشف عام - يعني الرئيسية - او صفحة ستينج - ما بيتلون شي
  // بس بالستينج ما بدنا يتلون شي - لهيك الرئيسية بس اذا كنت بالرئيسية
  var isHome = url.includes('index') || url.endsWith('/') || url.endsWith('.html') && !isClients && !isTrans && !url.includes('setting') && !url.includes('currenc') && !url.includes('employ') && !url.includes('pass') && !url.includes('subscrip') && !url.includes('عملات') && !url.includes('موظف');
  // اذا صفحة ستينج - لا تلون شي
  if(url.includes('setting') || url.includes('currenc') || url.includes('employ') || url.includes('pass') || url.includes('subscrip') || url.includes('عملات') || url.includes('موظف')){
    isHome = false; isClients = false; isTrans = false;
  }
  // اذا انت بالرئيسية بالضبط - لونها
  if(url.endsWith('index.html') || url.endsWith('/')) isHome = true;

  f.innerHTML = `
    <a href="index.html" class="${isHome?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 L12 3 L21 10.5 V20 a1 1 0 0 1 -1 1 H4 a1 1 0 0 1 -1 -1 -1 Z"/><path d="M9 21 V14 H15 V21"/></svg>الرئيسية</span></a>
    <a href="clients.html" class="${isClients?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20 c0 -3 3 -4.5 6.5 -4.5 S18.5 17 18.5 20"/><circle cx="5" cy="9" r="2.2"/><path d="M2.5 19.5 c0 -2.2 1.2 -3.2 3 -3.8"/><circle cx="19" cy="9" r="2.2"/><path d="M21.5 19.5 c0 -2.2 -1.2 -3.2 -3 -3.8"/></svg>العملاء</span></a>
    <a href="transactions.html" class="${isTrans?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3 H18 V21 H6 Z"/><path d="M9 7 H15 M9 11 H15 M9 15 H12"/></svg> كشف عام</span></a>
  `;
})();