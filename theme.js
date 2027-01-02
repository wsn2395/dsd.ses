/* ===== 🎨 ธีมสีแอป (พี่ตกลง 2 ม.ค. 70): แต่ละคนเลือกสีเอง จำไว้ในเครื่อง =====
   - โลโก้เดิม แค่เปลี่ยนสีตามธีม / ไอคอนหน้าจอมือถือไม่เปลี่ยน
   - สีที่มีความหมาย (เขียว=ตามแผน แดง=ช้า ส้ม=เตือน สีสไลด์ One Sheet) ไม่เปลี่ยนตามธีม */
(function(){
var THEMES = [   // 8 สีคนละเฉดชัดเจน (พี่ให้ตั้งชื่อเอง 2 ม.ค. 70) ภาพหัวแอป = ภาพเดิม เปลี่ยนบรรยากาศ (w)
  { k: 'green',  n: 'เขียวกองท่อ (เดิม)', i: '💧', g1: '#00A86B', g2: '#1E88E5', m: '#00744B' },
  { k: 'sky',    n: 'ฟ้าคราม',        i: '🌤', g1: '#29B6F6', g2: '#0277BD', m: '#0277BD', s2: '#E1F5FE', bg: '#EEF8FD', w: 'clear', soft: 1 },
  { k: 'navy',   n: 'น้ำเงินกรมท่า',   i: '🌧', g1: '#3F5FA8', g2: '#13275A', m: '#1B3672', s2: '#DCE4F5', bg: '#F0F3FA', w: 'rain' },
  { k: 'violet', n: 'ม่วงอัญชัน',      i: '🌦', g1: '#9C6ADE', g2: '#5B2DA8', m: '#6534B8', s2: '#EDE4FA', bg: '#F7F3FD', w: 'drizzle', soft: 1 },
  { k: 'orange', n: 'ส้มอาทิตย์',      i: '☀️', g1: '#FF9A3C', g2: '#E8530C', m: '#D9480F', s2: '#FFF0E0', bg: '#FFF8F0', w: 'sun', soft: 1 },
  { k: 'gold',   n: 'ทองรวงข้าว',      i: '🌾', g1: '#F2B824', g2: '#B7791F', m: '#A8680A', s2: '#FFF6D8', bg: '#FFFBEF', w: 'sun', soft: 1 },
  { k: 'coffee', n: 'น้ำตาลกาแฟ',      i: '☕', g1: '#A1887F', g2: '#5D4037', m: '#6D4C41', s2: '#F3EBE7', bg: '#FAF6F4', w: 'mist' },
  { k: 'unicorn', n: 'ชมพูฟ้ายูนิคอร์น', i: '🦄', g1: '#FFB0D6', g2: '#A8D4FF', m: '#7A3FA8', hg: '#F7A6CF 0%,#D2B4F5 50%,#9CCBF7 100%', light: 1, s2: '#F1E2FB', bg: '#FAF3FD', w: 'unicorn' },
  { k: 'graphite',n: 'เทากราไฟต์',     i: '⛈', g1: '#607D8B', g2: '#263238', m: '#37474F', s2: '#E3E8EB', bg: '#F2F4F6', w: 'storm', ac: '#FFC107' }
];
/* ภาพหัวหน้าเข้าแอปตามธีม: ใช้ภาพเดิม (ท่อ กรท. กำแพงคลอง) เปลี่ยนแค่ท้องฟ้า/แสง/ฝน → banner-<ธีม>.svg ; ฝนซา = ภาพเดิม */
function decoCss(t){
  var d = { unicorn: '✦', sun: '☀', clear: '☁', drizzle: '💧', rain: '💧', mist: '〰', storm: '⚡' }[t.w] || '';
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><text x="20" y="50" font-size="26" opacity=".07">' + d + '</text><text x="100" y="130" font-size="20" opacity=".06">' + d + '</text></svg>';
  return 'body{background:' + t.bg + ' url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")!important}';
}
function mix(a, b, t){ var p = function(h, i){ return parseInt(h.substr(1 + i * 2, 2), 16); }; var o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round(p(a, i) * (1 - t) + p(b, i) * t); o += ('0' + v.toString(16)).slice(-2); } return o; }
var logo = document.querySelector('header .logo'), logo0 = logo ? logo.src : '';
function logoFor(t){
  if (!logo0 || t.k === 'green') return logo0;
  try {
    var svg = atob(logo0.split(',')[1]);
    svg = svg.replace(/#00A86B/gi, t.g1).replace(/#1E88E5/gi, t.g2).replace(/#00744B/gi, t.m).replace(/#0B5C8C/gi, t.g2);
    return 'data:image/svg+xml;base64,' + btoa(svg);
  } catch(e){ return logo0; }
}
function apply(k){
  var t = THEMES.filter(function(x){ return x.k === k; })[0] || THEMES[0];
  var st = document.getElementById('themeCss');
  if (!st) { st = document.createElement('style'); st.id = 'themeCss'; document.head.appendChild(st); }
  if (t.k === 'green') st.textContent = '';
  else {
    var m = t.m, d = mix(m, '#000000', .22), lt = mix(m, '#ffffff', .9), lt2 = mix(m, '#ffffff', .82);
    st.textContent = ':root{--navy:' + m + ';--green:' + m + ';--green2:' + d + ';--water:' + t.g2 + ';--water2:' + mix(t.g2, '#ffffff', .88) + '}'
      + 'header{background:linear-gradient(120deg,' + (t.hg || (m + ' 0%,' + t.g2 + ' 100%')) + ')!important}'
      + '.primary{background:linear-gradient(120deg,' + m + ',' + t.g2 + ')!important}'
      + '.nav button.on{background:' + m + '!important;border-color:' + m + '!important}'
      + '.btn-person:active,.dash-row.on{background:' + lt + '!important}.me-tag{background:' + lt2 + '!important}'
      + '.sl-head{background:linear-gradient(120deg,' + m + ',' + t.g2 + ')!important}.sl-info b,.sl-sec h4{color:' + m + '!important}'
      + '.cal-d.today span,.wk-d.today span{background:' + t.g1 + '!important}.cal-d i,.wk-d i{color:' + t.g2 + '!important}'
      + '.cal-d.sel,.wk-d.sel{outline-color:' + t.g2 + '!important;background:' + mix(t.g2, '#ffffff', .88) + '!important}'
      + (t.light ? 'header,header h1{color:#3B1C5A!important}header button{color:#3B1C5A!important;border-color:rgba(59,28,90,.35)!important;background:rgba(255,255,255,.45)!important}'
        + '.nav button.on{background:#FFB0D6!important;border-color:#FFB0D6!important;color:#3B1C5A!important}'
        + '.primary{background:linear-gradient(120deg,#FFB0D6,#C9B8F7 55%,#A8D4FF)!important;color:#3B1C5A!important}' : '')
      + '.inst-tile{border-color:' + m + '!important}.chip.st{color:' + t.g2 + '!important}'
      + decoCss(t) + (t.ac ? '.nav button.on{box-shadow:0 0 0 2px ' + t.ac + '}' : '')
      + '.bnr{background:' + t.s2 + '!important}'
      + (t.soft ? '.bnr-t{background:linear-gradient(90deg,' + t.m + 'B3,' + t.m + '4D 45%,transparent 64%)!important;text-shadow:0 1px 4px rgba(0,0,0,.35)}' : '');
  }
  if (logo) logo.src = logoFor(t);
  window.THEME_NOW = t; setBanner();
  var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute('content', t.m);
  try { localStorage.setItem('os_theme', t.k); } catch(e){}
}
function setBanner(){
  var t = window.THEME_NOW; if (!t) return;
  document.querySelectorAll('.bnr picture').forEach(function(pc){
    var img = pc.querySelector('img'), src = pc.querySelector('source');
    if (!img.dataset.orig) img.dataset.orig = img.getAttribute('src');
    var ok = t.w && t.w !== 'rain';
    if (src) src.setAttribute('srcset', ok ? 'banner-wide-' + t.w + '.svg' : 'banner-wide.svg');
    img.src = ok ? 'banner-' + t.w + '.svg' : img.dataset.orig;
    if (ok) return;
  });
}
new MutationObserver(function(){ if (window.THEME_NOW && document.querySelector('.bnr img:not([data-th="' + window.THEME_NOW.k + '"])')) { document.querySelectorAll('.bnr img').forEach(function(i){ i.dataset.th = window.THEME_NOW.k; }); setBanner(); } }).observe(document.documentElement, { childList: true, subtree: true });
window.showTheme = function(){
  var cur = (function(){ try { return localStorage.getItem('os_theme') || 'green'; } catch(e){ return 'green'; } })();
  var o = document.createElement('div'); o.id = 'themePick';
  o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:42;display:flex;align-items:flex-end;justify-content:center';
  o.onclick = function(e){ if (e.target === o) o.remove(); };
  o.innerHTML = '<div style="background:#fff;border-radius:18px 18px 0 0;padding:18px 16px 22px;width:100%;max-width:520px">'
    + '<div style="font-weight:700;font-size:18px;margin-bottom:4px">🎨 เลือกสีแอป</div><div class="hint" style="margin:0 0 12px">แตะสีที่ชอบ เปลี่ยนทันที เครื่องนี้จะจำไว้</div>'
    + THEMES.map(function(t){
        return '<button data-k="' + t.k + '" style="display:flex;align-items:center;gap:12px;width:100%;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#fff;font:inherit;font-size:16px;text-align:left;border:2px solid ' + (t.k === cur ? t.m : '#e2e9e7') + '">'
          + '<span style="width:44px;height:28px;border-radius:8px;flex:none;background:linear-gradient(120deg,' + (t.hg || (t.g1 + ',' + t.g2)) + ')"></span><span style="flex:1">' + t.i + ' ' + t.n + '</span>' + (t.k === cur ? '<b style="color:' + t.m + '">✓</b>' : '') + '</button>';
      }).join('') + '</div>';
  o.querySelectorAll('button[data-k]').forEach(function(b){ b.onclick = function(){ apply(b.dataset.k); o.remove(); }; });
  document.body.appendChild(o);
};
try { apply(localStorage.getItem('os_theme') || 'green'); } catch(e){}
})();
