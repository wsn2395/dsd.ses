/* ===== 🎨 ธีมสีแอป (พี่ตกลง 2 ม.ค. 70): แต่ละคนเลือกสีเอง จำไว้ในเครื่อง =====
   - โลโก้เดิม แค่เปลี่ยนสีตามธีม / ไอคอนหน้าจอมือถือไม่เปลี่ยน
   - สีที่มีความหมาย (เขียว=ตามแผน แดง=ช้า ส้ม=เตือน สีสไลด์ One Sheet) ไม่เปลี่ยนตามธีม */
(function(){
var THEMES = [   // ชื่อธีมตามสภาพอากาศ (พี่ตั้ง 2 ม.ค. 70)
  { k: 'green',  n: 'เขียวฟ้า (เดิม)', g1: '#00A86B', g2: '#1E88E5', m: '#00744B' },
  { k: 'sun',    n: 'แดดจ้า',   g1: '#FFB300', g2: '#F4511E', m: '#D9480F' },
  { k: 'clear',  n: 'ฟ้าใส',    g1: '#4FC3F7', g2: '#1E88E5', m: '#1272C4' },
  { k: 'drizzle',n: 'ฝนพรำ',    g1: '#6FA3B5', g2: '#3E6B80', m: '#3A6478' },
  { k: 'rain',   n: 'ฝนซา',     g1: '#2B5C9E', g2: '#0D2547', m: '#163D73' },
  { k: 'mist',   n: 'เมฆหมอก',  g1: '#B8C4CE', g2: '#7D8B97', m: '#5F6E7B' },
  { k: 'storm',  n: 'พายุ',     g1: '#5C5470', g2: '#1F1B2E', m: '#3B3450' }
];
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
      + '.inst-tile{border-color:' + m + '!important}.chip.st{color:' + t.g2 + '!important}';
  }
  if (logo) logo.src = logoFor(t);
  var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute('content', t.m);
  try { localStorage.setItem('os_theme', t.k); } catch(e){}
}
window.showTheme = function(){
  var cur = (function(){ try { return localStorage.getItem('os_theme') || 'green'; } catch(e){ return 'green'; } })();
  var o = document.createElement('div'); o.id = 'themePick';
  o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:42;display:flex;align-items:flex-end;justify-content:center';
  o.onclick = function(e){ if (e.target === o) o.remove(); };
  o.innerHTML = '<div style="background:#fff;border-radius:18px 18px 0 0;padding:18px 16px 22px;width:100%;max-width:520px">'
    + '<div style="font-weight:700;font-size:18px;margin-bottom:4px">🎨 เลือกสีแอป</div><div class="hint" style="margin:0 0 12px">แตะสีที่ชอบ เปลี่ยนทันที เครื่องนี้จะจำไว้</div>'
    + THEMES.map(function(t){
        return '<button data-k="' + t.k + '" style="display:flex;align-items:center;gap:12px;width:100%;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#fff;font:inherit;font-size:16px;text-align:left;border:2px solid ' + (t.k === cur ? t.m : '#e2e9e7') + '">'
          + '<span style="width:44px;height:28px;border-radius:8px;flex:none;background:linear-gradient(120deg,' + t.g1 + ',' + t.g2 + ')"></span><span style="flex:1">' + t.n + '</span>' + (t.k === cur ? '<b style="color:' + t.m + '">✓</b>' : '') + '</button>';
      }).join('') + '</div>';
  o.querySelectorAll('button[data-k]').forEach(function(b){ b.onclick = function(){ apply(b.dataset.k); o.remove(); }; });
  document.body.appendChild(o);
};
try { apply(localStorage.getItem('os_theme') || 'green'); } catch(e){}
})();
