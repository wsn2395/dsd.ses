/* 📍 จุดเสี่ยงน้ำท่วม (2 ม.ค. 70) — ข้อมูลอ่านผ่านหลังบ้าน getRisk เห็นเฉพาะคนล็อกอิน (ไม่มีพิกัดในรีโป)
   ชุดข้อมูล: R68 = จุดเสี่ยงน้ำท่วม ปี 68 (เล่มแผน 69 บท ค, 216 จุด) · T = จุดเสี่ยงน้ำหนุน (ชุด 737, 120 จุด) — คนละชุด ห้ามรวมยอด
   แต่ละแถว [เขต, ชื่อจุด, สถานะ, lat, lng] */
(function(){
var SETS = { R68: 'น้ำท่วม ปี 68', T: 'น้ำหนุน' };
var DATA = null, cbs = [];
function load(cb){
  if (DATA) return cb(DATA);
  cbs.push(cb); if (cbs.length > 1) return;
  var done = function(d){ if (d) DATA = d; cbs.splice(0).forEach(function(f){ f(d || null); }); };
  try { var c = JSON.parse(localStorage.getItem('c_risk') || 'null'); if (c && c.R68) { DATA = c; } } catch(e){}
  if (DATA) { var f0 = cbs.splice(0); f0.forEach(function(f){ f(DATA); }); }
  // ข้อมูลอยู่ในชีตที่ไม่แชร์ อ่านผ่านหลังบ้าน getRisk (ต้องล็อกอิน) แล้วเก็บในเครื่องไว้เปิดครั้งหน้าเร็วขึ้น
  call('getRisk', authArg(), function(d){ try { localStorage.setItem('c_risk', JSON.stringify(d)); } catch(e){} var was = !!DATA; DATA = d; if (!was) done(d); }, function(){ if (!DATA) done(null); });
}
function mapUrl(p){ return 'https://www.google.com/maps/search/?api=1&query=' + p[3] + ',' + p[4]; }
function e(s){ return window.esc ? esc(s) : String(s); }
window.riskTile = function(){
  setTimeout(function(){ load(function(d){ var el = document.getElementById('dbt_risk'); if (el && d) el.innerHTML = tileHtml(d); }); }, 0);
  return '<div id="dbt_risk">' + (DATA ? tileHtml(DATA) : '<div class="db-tile ph"><div class="db-ti">📍 จุดเสี่ยงน้ำท่วม</div><div class="db-tv">กำลังโหลด…</div></div>') + '</div>';
};
function tileHtml(d){
  var fixed = d.T.filter(function(p){ return /แล้วเสร็จ/.test(p[2]); }).length;
  return '<div class="db-tile" onclick="showRisk()"><div class="db-ti">📍 จุดเสี่ยงน้ำท่วม</div><div class="db-tv">' + d.R68.length + ' <small>จุด (ปี 68)</small></div>'
    + '<div class="db-ts">จุดเสี่ยงน้ำหนุน ' + d.T.length + ' จุด · แก้แล้ว ' + fixed + '<br>แตะจุดเพื่อเปิด Google Maps</div><div class="db-tg">ดูรายละเอียด ›</div></div>';
}
var st = { set: 'R68', khet: '' };
window.showRisk = function(set, khet){
  if (set) st.set = set; if (khet != null) st.khet = khet;
  if (window.setHdr) setHdr('📍 จุดเสี่ยงน้ำท่วม');
  load(function(d){
    if (!d) return app('<div class="db-tile ph"><div class="db-ti">📍 จุดเสี่ยงน้ำท่วม</div><div class="db-tv">อ่านข้อมูลไม่ได้</div></div>');
    var L = d[st.set], by = {};
    L.forEach(function(p){ by[p[0]] = (by[p[0]] || 0) + 1; });
    var ks = Object.keys(by).sort(function(a, b){ return by[b] - by[a] || a.localeCompare(b, 'th'); });
    var rows = st.khet ? L.filter(function(p){ return p[0] === st.khet; }) : L;
    var h = ''
      + '<div class="rk-seg">' + Object.keys(SETS).map(function(k){ return '<button class="' + (k === st.set ? 'on' : '') + '" onclick="showRisk(\'' + k + '\',\'\')">' + SETS[k] + ' <b>' + d[k].length + '</b></button>'; }).join('') + '</div>';
    if (st.set === 'T') {
      var s = {}; L.forEach(function(p){ var k = p[2] || 'ไม่ระบุ'; s[k] = (s[k] || 0) + 1; });
      h += '<div class="db-card"><div class="db-kp">' + Object.keys(s).sort(function(a, b){ return s[b] - s[a]; }).slice(0, 3).map(function(k){ return '<div><b>' + s[k] + '</b><small>' + e(k) + '</small></div>'; }).join('') + '</div></div>';
    }
    h += '<div class="db-card"><h2>เขตที่มีจุดเสี่ยงมากสุด</h2><div class="rk-top">' + ks.slice(0, 6).map(function(k){
      return '<button onclick="showRisk(null,\'' + e(k) + '\')"' + (k === st.khet ? ' class="on"' : '') + '>' + e(k) + ' <b>' + by[k] + '</b></button>'; }).join('') + '</div>'
      + '<select class="rk-sel" onchange="showRisk(null,this.value)"><option value="">ทุกเขต (' + ks.length + ' เขต)</option>'
      + ks.slice().sort(function(a, b){ return a.localeCompare(b, 'th'); }).map(function(k){ return '<option value="' + e(k) + '"' + (k === st.khet ? ' selected' : '') + '>' + e(k) + ' (' + by[k] + ')</option>'; }).join('') + '</select></div>';
    h += '<div class="db-card"><h2>' + (st.khet ? 'เขต' + e(st.khet) : 'ทุกเขต') + ' <b>' + rows.length + ' จุด</b></h2><div class="rk-list">'
      + rows.map(function(p){
        var done = /แล้วเสร็จ/.test(p[2]);
        return '<a class="rk-row" href="' + mapUrl(p) + '" target="_blank" rel="noopener"><span class="rk-pin">📍</span><span class="rk-t">' + e(p[1])
          + '<small>เขต' + e(p[0]) + (p[2] ? ' · <i class="' + (done ? 'ok' : 'wait') + '">' + e(p[2]) + '</i>' : '') + '</small></span><span class="rk-go">แผนที่ ›</span></a>';
      }).join('') + '</div></div>'
      + '<p class="hint">ที่มา: ' + (st.set === 'R68' ? 'จุดเสี่ยงน้ำท่วม ปี 68 จากหนังสือแผนปี 69 บท ค' : 'จุดเสี่ยงน้ำหนุน จากชุดข้อมูลจุดเสี่ยง 737 จุด') + ' · คนละชุดกัน ไม่รวมยอด</p>';
    app(h); window.scrollTo(0, 0);
  });
};
window.riskCountKhet = function(k, cb){ load(function(d){ cb(d ? { R68: d.R68.filter(function(p){ return p[0] === k; }).length, T: d.T.filter(function(p){ return p[0] === k; }).length } : null); }); };
var css = document.createElement('style');
css.textContent = '.rk-seg{display:flex;gap:8px;margin:0 0 12px}.rk-seg button{flex:1;padding:10px;border-radius:12px;border:1px solid var(--line);background:#fff;font:600 15px Prompt,Sarabun,sans-serif;color:var(--ink,#10241f)}'
  + '.rk-seg button.on{background:var(--navy,#00744B);color:#fff;border-color:transparent}.rk-top{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}'
  + '.rk-top button{padding:6px 10px;border-radius:999px;border:1px solid var(--line);background:var(--bg);font-size:14px}.rk-top button.on{border-color:var(--navy,#00744B);color:var(--navy,#00744B)}'
  + '.rk-sel{width:100%;padding:10px;border-radius:10px;border:1px solid var(--line);font-size:15px;background:#fff}'
  + '.rk-row{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}.rk-row:last-child{border-bottom:0}'
  + '.rk-t{flex:1;font-size:15px;line-height:1.4}.rk-t small{display:block;color:var(--muted);font-size:12.5px}.rk-t i{font-style:normal}.rk-t i.ok{color:#2e7d32}.rk-t i.wait{color:#c62828}'
  + '.rk-go{color:var(--navy,#00744B);font-size:13px;white-space:nowrap}.rk-pin{font-size:18px}';
document.head.appendChild(css);
})();
