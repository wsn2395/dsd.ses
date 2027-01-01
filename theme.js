/* ===== 🎨 ธีมสีแอป (พี่ตกลง 2 ม.ค. 70): แต่ละคนเลือกสีเอง จำไว้ในเครื่อง =====
   - โลโก้เดิม แค่เปลี่ยนสีตามธีม / ไอคอนหน้าจอมือถือไม่เปลี่ยน
   - สีที่มีความหมาย (เขียว=ตามแผน แดง=ช้า ส้ม=เตือน สีสไลด์ One Sheet) ไม่เปลี่ยนตามธีม */
(function(){
var THEMES = [   // ชื่อธีมตามสภาพอากาศ (พี่ตั้ง 2 ม.ค. 70) สีต่างกันชัด + ภาพหัว/พื้นหลังสื่อธีม
  { k: 'green',  n: 'เขียวฟ้า (เดิม)', i: '💧', g1: '#00A86B', g2: '#1E88E5', m: '#00744B' },
  { k: 'sun',    n: 'แดดจ้า',   i: '☀️', g1: '#FFB300', g2: '#F4511E', m: '#E8590C', s1: '#FFD54F', s2: '#FFF3C4', bg: '#FFF8EC', w: 'sun' },
  { k: 'clear',  n: 'ฟ้าใส',    i: '🌤', g1: '#26C6DA', g2: '#0288D1', m: '#0277BD', s1: '#4FC3F7', s2: '#E1F5FE', bg: '#EEF9FD', w: 'clear' },
  { k: 'drizzle',n: 'ฝนพรำ',    i: '🌦', g1: '#9575CD', g2: '#5E35B1', m: '#6A4BC4', s1: '#B39DDB', s2: '#EDE7F6', bg: '#F6F3FC', w: 'drizzle' },
  { k: 'rain',   n: 'ฝนซา',     i: '🌧', g1: '#42A5F5', g2: '#1A3F8F', m: '#1C54B2', s1: '#5C8DD6', s2: '#C9DCF5', bg: '#EFF4FC', w: 'rain' },
  { k: 'mist',   n: 'เมฆหมอก',  i: '🌫', g1: '#BCAAA4', g2: '#8D6E63', m: '#7B5E55', s1: '#D7CCC8', s2: '#FBF3EE', bg: '#FAF6F3', w: 'mist' },
  { k: 'storm',  n: 'พายุ',     i: '⛈', g1: '#546E7A', g2: '#263238', m: '#37474F', s1: '#607D8B', s2: '#B0BEC5', bg: '#F1F4F6', w: 'storm', ac: '#FFC107' }
];
/* ภาพหัวหน้าเข้าแอปตามธีม (วาดเอง SVG เบา ๆ): ท้องฟ้า + สภาพอากาศ + ตึก + ท่อปล่อยน้ำลงคลอง */
function bannerSvg(t){
  var W = 420, H = 200, o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice">'
    + '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.s1 + '"/><stop offset="1" stop-color="' + t.s2 + '"/></linearGradient>'
    + '<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.g1 + '"/><stop offset="1" stop-color="' + t.g2 + '"/></linearGradient></defs>'
    + '<rect width="' + W + '" height="' + H + '" fill="url(#sk)"/>';
  var cloud = function(x, y, s, c, op){ return '<g fill="' + c + '" opacity="' + op + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="26" ry="14"/><ellipse cx="20" cy="-8" rx="20" ry="16"/><ellipse cx="40" cy="0" rx="24" ry="13"/></g>'; };
  if (t.w === 'sun') { o += '<g transform="translate(330 48)"><circle r="40" fill="#FFE082" opacity=".55"/><circle r="26" fill="#FFCA28"/>'; for (var a = 0; a < 12; a++) o += '<rect x="-2" y="-50" width="4" height="12" rx="2" fill="#FFB300" transform="rotate(' + a * 30 + ')"/>'; o += '</g>' + cloud(60, 40, .8, '#fff', .8); }
  if (t.w === 'clear') o += '<circle cx="340" cy="44" r="22" fill="#FFF59D"/>' + cloud(300, 58, 1, '#fff', .95) + cloud(70, 36, .8, '#fff', .9) + cloud(180, 24, .6, '#fff', .8);
  if (t.w === 'drizzle' || t.w === 'rain' || t.w === 'storm') {
    var cc = t.w === 'storm' ? '#455A64' : t.w === 'rain' ? '#7FA2D9' : '#fff';
    o += cloud(40, 30, 1.2, cc, .95) + cloud(170, 22, 1.4, cc, .95) + cloud(300, 32, 1.3, cc, .95);
    if (t.w === 'drizzle') o += '<circle cx="345" cy="40" r="18" fill="#FFF59D" opacity=".9"/>' + cloud(300, 32, 1.3, '#fff', .95);
    var n = t.w === 'drizzle' ? 26 : 60, len = t.w === 'drizzle' ? 6 : 12;
    for (var r = 0; r < n; r++) { var x = (r * 53) % W, y = 50 + (r * 37) % 100; o += '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 3) + '" y2="' + (y + len) + '" stroke="' + (t.w === 'storm' ? '#CFD8DC' : '#ffffff') + '" stroke-width="2" stroke-linecap="round" opacity=".75"/>'; }
    if (t.w === 'storm') o += '<polygon points="236,40 218,82 232,82 220,118 252,70 237,70 250,40" fill="' + t.ac + '"/>';
  }
  if (t.w === 'mist') { o += '<circle cx="330" cy="56" r="24" fill="#FFE0B2" opacity=".9"/>'; for (var f = 0; f < 4; f++) o += '<rect x="' + (-40 + f * 30) + '" y="' + (46 + f * 22) + '" width="' + (300 + f * 40) + '" height="10" rx="5" fill="#fff" opacity=".55"/>'; }
  // ตึก
  var bx = 0, hs = [48, 70, 56, 88, 62, 40, 76, 52, 66, 44];
  o += '<g fill="' + t.m + '" opacity=".35">'; for (var b = 0; b < hs.length; b++) { var bw = 30 + (b * 7) % 14; o += '<rect x="' + bx + '" y="' + (150 - hs[b]) + '" width="' + bw + '" height="' + hs[b] + '"/>'; bx += bw + 4; } o += '</g>';
  // คันคลอง + น้ำ
  o += '<rect y="146" width="' + W + '" height="12" fill="' + t.m + '" opacity=".55"/><rect y="158" width="' + W + '" height="42" fill="url(#wt)"/>'
    + '<path d="M0 166 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>'
    + '<path d="M0 182 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>';
  // ท่อ + น้ำไหล
  o += '<g transform="translate(330 128)"><circle r="26" fill="#fff"/><circle r="20" fill="' + t.m + '"/><circle r="14" fill="' + t.g2 + '"/>'
    + '<path d="M-10 4 q10 -6 20 0 v36 h-20z" fill="#E6F7FF" opacity=".9"/></g>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(o + '</svg>');
}
function decoCss(t){
  var d = { sun: '☀', clear: '☁', drizzle: '💧', rain: '💧', mist: '〰', storm: '⚡' }[t.w] || '';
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
      + 'header{background:linear-gradient(120deg,' + m + ' 0%,' + t.g2 + ' 100%)!important}'
      + '.primary{background:linear-gradient(120deg,' + m + ',' + t.g2 + ')!important}'
      + '.nav button.on{background:' + m + '!important;border-color:' + m + '!important}'
      + '.btn-person:active,.dash-row.on{background:' + lt + '!important}.me-tag{background:' + lt2 + '!important}'
      + '.sl-head{background:linear-gradient(120deg,' + m + ',' + t.g2 + ')!important}.sl-info b,.sl-sec h4{color:' + m + '!important}'
      + '.cal-d.today span,.wk-d.today span{background:' + t.g1 + '!important}.cal-d i,.wk-d i{color:' + t.g2 + '!important}'
      + '.cal-d.sel,.wk-d.sel{outline-color:' + t.g2 + '!important;background:' + mix(t.g2, '#ffffff', .88) + '!important}'
      + '.inst-tile{border-color:' + m + '!important}.chip.st{color:' + t.g2 + '!important}'
      + decoCss(t) + (t.ac ? '.nav button.on{box-shadow:0 0 0 2px ' + t.ac + '}' : '')
      + '.bnr{background:' + t.s2 + '!important}.bnr-t{background:linear-gradient(90deg,' + mix(t.m, '#000000', .35) + 'd9,' + mix(t.m, '#000000', .35) + '55 50%,transparent 68%)!important}';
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
    if (t.w) { if (src) src.setAttribute('srcset', bannerSvg(t)); img.src = bannerSvg(t); }
    else { if (src) src.setAttribute('srcset', 'banner-wide.svg'); img.src = img.dataset.orig; }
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
          + '<span style="width:44px;height:28px;border-radius:8px;flex:none;background:linear-gradient(120deg,' + t.g1 + ',' + t.g2 + ')"></span><span style="flex:1">' + t.i + ' ' + t.n + '</span>' + (t.k === cur ? '<b style="color:' + t.m + '">✓</b>' : '') + '</button>';
      }).join('') + '</div>';
  o.querySelectorAll('button[data-k]').forEach(function(b){ b.onclick = function(){ apply(b.dataset.k); o.remove(); }; });
  document.body.appendChild(o);
};
try { apply(localStorage.getItem('os_theme') || 'green'); } catch(e){}
})();
