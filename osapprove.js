/* ===== One Sheet: หน้าตรวจรวม + อนุมัติ + สร้างไฟล์ PowerPoint ที่แก้ได้ (พี่สั่ง 27 ธ.ค. 69) =====
   - เห็นปุ่มเฉพาะสิทธิ์ "ผู้ดูแล" (ผู้ดูแลระบบ วาสิณี พุฒิพงศ์) หลังบ้านตรวจสิทธิ์ซ้ำ
   - หน้าตรวจ = สไลด์จริงทุกหน้าต่อกัน (หน้าคั่นปีงบ + ทุกโครงการ) + จุดเตือน + ปุ่มแก้ข้อมูล
   - กดอนุมัติ → อ่านหน้าตาสไลด์จากหน้าจอ (ตำแหน่ง ตัวอักษร สี) ส่งให้หลังบ้านสร้าง Google Slides → pptx + pdf ลง Drive */
(function(){
var NB = '\u00a0';
var GH = 'https://wsn2395.github.io/dsd.ses/';
var YEAR_AC = { '2568': '#4fd1a5', '2569': '#5cc4ff', '2570': '#ffc857' };
if (typeof OS_MAPS !== 'undefined' && !OS_MAPS.some(function(m){ return m[0] === '15'; }))
  OS_MAPS.push(['15', 'ก่อสร้างระบบระบายน้ำเพื่อแก้ไขปัญหาน้ำท่วมจากถนนสามเสนถึงท่าเรือเทเวศน์ พื้นที่เขตพระนคร']);

/* ชื่อในชีตยาวกว่าชื่อในสไลด์ (เช่น มีปีงบต่อท้าย) → ใช้แผนที่ที่ชื่อสไลด์เป็นต้นชื่อ */
var osKeyOf0 = window.osKeyOf;
window.osKeyOf = function(p){ var k = osKeyOf0(p); if (k) return k; var n = osNorm(p.name); if (!n) return '';
  var m = OS_MAPS.filter(function(m){ return n.indexOf(osNorm(m[1])) === 0; })[0]; if (m) { p._osk = [n, m[0]]; return m[0]; } return ''; };

/* ---------- คำที่ต้องไม่ถูกตัดข้ามบรรทัด: จำนวน+หน่วย, วันที่ ---------- */
var MON = 'ม\\.ค\\.|ก\\.พ\\.|มี\\.ค\\.|เม\\.ย\\.|พ\\.ค\\.|มิ\\.ย\\.|ก\\.ค\\.|ส\\.ค\\.|ก\\.ย\\.|ต\\.ค\\.|พ\\.ย\\.|ธ\\.ค\\.';
var UNIT = 'แห่ง|เครื่อง|บ่อ|หลัง|ช่อง|จุด|ชุด|ตัว|เมตร|ม\\.|มม\\.|มิลลิเมตร|ลบ\\.ม\\./วินาที|แอมป์|kVA|วัน|บาท|งวด';
function nbT(t){
  return t.replace(/(จำนวน|ประมาณ|ขนาด|ยาว) (?=[\dØ])/g, '$1' + NB)
    .replace(new RegExp('(\\d[\\d,.]*) (' + UNIT + ')', 'g'), '$1' + NB + '$2')
    .replace(new RegExp('(\\d{1,2}) (' + MON + ') ?(\\d{2,4})', 'g'), '$1' + NB + '$2' + NB + '$3');
}
function nbHtml(h){ return h.replace(/>([^<]+)</g, function(m, t){ return '>' + nbT(t) + '<'; }); }

/* ---------- งบที่ยังไม่มีผู้รับจ้าง: รูปแบบไฟล์ 29 พ.ย. (วัตถุประสงค์ ปริมาณงาน ระยะเวลา งบประมาณ ผลการดำเนินการ) ---------- */
function ncParse(q){
  var s = String(q || '');
  var dur = (s.match(/ระยะเวลาดำเนินการ\s*([\d,]+)\s*วัน/) || [])[1] || '';
  var val = (s.match(/งบประมาณ\s*([\d,]+(?:\.\d+)?)/) || [])[1] || '';
  return { q: s.replace(/\s*ระยะเวลาดำเนินการ[\s\S]*$/, ''), dur: dur, val: val };
}
function ncStatus(p){ return String(p.stage || '').trim() || (osLines ? (osLines(p.progress)[0] || '') : ''); }
window.osIsNC = function(p){ return !String(p.contractor || '').trim() && String(p.budget || '') >= '2570'; };
function osHtmlNC(p, x){
  x = x || {};
  var n = ncParse(x.q), sc = scopeItems(n.q), ob = OS_OBJ[osKeyOf(p)], st = ncStatus(p);
  var H = function(t){ return '<span class="os-hb">' + t + '</span>'; };
  return '<div class="os-t"><span>' + esc(p.name) + '</span><small>' + esc(p.khet) + '</small></div>'
    + '<div class="os-l" id="osL">' + osLeft(p) + '</div>'
    + '<div class="os-rc nc"><div class="os-r" id="osR">'
    + (ob ? '<div class="os-h">วัตถุประสงค์</div><div class="os-p">' + esc(ob) + '</div>' : '')
    + '<div class="os-h">ปริมาณงาน</div>' + (sc.length ? '<ol>' + sc.map(function(y){ return '<li>' + esc(y) + '</li>'; }).join('') + '</ol>' : '<div>-</div>')
    + '<div class="os-nc"><div>' + H('ระยะเวลาดำเนินการ') + ' ' + (n.dur ? esc(n.dur) + ' วัน' : '-') + '</div>'
    + '<div>' + H('งบประมาณ') + ' ' + (n.val ? esc(n.val) + '.- บาท' : '-') + '</div>'
    + '<div>' + H('ผลการดำเนินการ') + ' ' + esc(st || '-') + '</div></div>'
    + '</div></div>';
}
var osHtml0 = window.osHtml;
window.osHtml = function(p, x){ return nbHtml(osIsNC(p) ? osHtmlNC(p, x) : osHtml0(p, x)); };

var osFit0 = window.osFit;
window.osFit = function(root){
  if (!root) return;
  var rc = root.querySelector('.os-rc');
  if (rc && rc.classList.contains('nc')) {   // งบยังไม่มีผู้รับจ้าง: ตัวใหญ่ 14px ย่อเมื่อล้น
    var f = 14, n = 0; rc.style.fontSize = '';
    while (rc.scrollHeight > rc.clientHeight + 1 && f > 8 && n++ < 40) { f -= 0.3; rc.style.fontSize = f + 'px'; }
  } else osFit0(root);
  var t = root.querySelector('.os-t'), sm = t && t.querySelector('small'), sp = t && t.querySelector('span');
  if (sm && sm.getBoundingClientRect().height / (parseFloat(root.style.zoom) || 1) > 16) {   // ชื่อเขตยาว: ไม่ตัดบรรทัด เว้นที่ให้ชื่อโครงการ
    sm.style.whiteSpace = 'nowrap'; sm.style.fontSize = '10px';
    var w = sm.offsetWidth; t.style.paddingLeft = t.style.paddingRight = (w + 16) + 'px';
    if (sp) { sp.style.fontSize = ''; var g = parseFloat(getComputedStyle(sp).fontSize), k = 0;
      while ((sp.scrollHeight > sp.clientHeight + 1 || sp.scrollWidth > sp.clientWidth + 1) && g > 9 && k++ < 40) { g -= 0.25; sp.style.fontSize = g + 'px'; } }
  }
};

/* ---------- หน้าคั่นปีงบประมาณ (แบบ A: โลโก้มุมซ้ายบน) ---------- */
window.osDivHtml = function(by, n, asof){
  var ac = YEAR_AC[by] || '#ffffff';
  return '<div class="os osdv" style="--ac:' + ac + '"><img class="dv-bg" src="maps/os-dv-bg.jpg" alt="">'
    + '<div class="dv-org"><img src="icon-192.png" alt=""><div><b>กองระบบท่อระบายน้ำ</b><br>สำนักการระบายน้ำ กรุงเทพมหานคร</div></div>'
    + '<div class="dv-c"><div class="dv-ln"></div><div class="dv-tag">ONE SHEET · ความก้าวหน้าโครงการ</div><div class="dv-t1">ประจำปีงบประมาณ พ.ศ.</div>'
    + '<div class="dv-yr">' + esc(by) + '</div><div class="dv-n">' + n + ' โครงการ</div></div>'
    + '<div class="dv-d">ข้อมูล ณ วันที่ ' + esc(asof) + '</div><div class="dv-bt"></div></div>';
};
function thFull(d){ var M = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
  return d.getDate() + ' ' + M[d.getMonth()] + ' ' + (d.getFullYear() + 543); }

/* ---------- จุดเตือน: ข้อมูลขาด / ขัดกัน ---------- */
function dParse(s){   // "1 ต.ค. 2569" / "1/10/2569" / ISO → Date
  if (!s) return null; s = String(s).trim();
  var M = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'], m;
  if ((m = s.match(/^(\d{1,2})\s*(\S+\.)\s*(\d{2,4})$/))) { var mi = M.indexOf(m[2]), y = +m[3]; if (mi < 0) return null; if (y < 100) y += 2500; return new Date(y - 543, mi, +m[1]); }
  if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) { var yy = +m[3]; return new Date(yy > 2400 ? yy - 543 : yy, +m[2] - 1, +m[1]); }
  var d = new Date(s); return isNaN(d) ? null : d;
}
function dShow(d){ return d ? thMon(d.getDate() + '/' + (d.getMonth() + 1) + '/' + (d.getFullYear() + 543)) : '-'; }
window.osWarn = function(p, x){
  var w = [], st = dParse(p.cStart), en = dParse(p.cEnd || p.end), sg = dParse(x && x.sign), day = 864e5;
  if (!osKeyOf(p) && !(p._ph && p._ph.length)) w.push('ไม่มีผังโครงการ');
  if (osIsNC(p)) {
    var n = ncParse(x && x.q);
    if (!scopeItems(n.q).length) w.push('ไม่มีปริมาณงาน');
    if (!n.dur) w.push('ไม่มีระยะเวลาดำเนินการ');
    if (!n.val) w.push('ไม่มีงบประมาณ');
    if (!ncStatus(p)) w.push('ยังไม่ได้ใส่ผลการดำเนินการ (สถานะ)');
  } else {
    if (!String(p.contractor || '').trim()) w.push('ไม่มีชื่อผู้รับจ้าง');
    if (!String(p.contract || '').trim()) w.push('ไม่มีเลขสัญญา');
    if (!st) w.push('ไม่มีวันเริ่มต้นสัญญา');
    if (!en) w.push('ไม่มีวันสิ้นสุดสัญญา');
    if (!(x && x.val)) w.push('ไม่มีวงเงินค่าก่อสร้าง');
    if (!(x && x.q)) w.push('ไม่มีปริมาณงาน');
    if (sg && st && sg > st) w.push('วันลงนาม (' + dShow(sg) + ') หลังวันเริ่มต้นสัญญา (' + dShow(st) + ')');
    var dur = Number(String((x && x.dur) || '').replace(/[^\d]/g, ''));
    if (st && dur && !p.extendTo) { var e2 = new Date(st.getTime() + (dur - 1) * day);
      if (en && Math.abs(e2 - en) > day / 2 && !(p.cEnd && p.cEnd !== p.end)) w.push('วันสิ้นสุด ' + dShow(en) + ' แต่นับ ' + dur + ' วันจากวันเริ่มได้ ' + dShow(e2)); }
    if (st && en && en > st) {   // แผนงานในสไลด์ เทียบค่าคิดจากวันสัญญา (เส้นตรง)
      var t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate());
      var calc = Math.max(0, Math.min(100, Math.round((t - st + day) / (en - st + day) * 1000) / 10)), pv = Number(planVal(p));
      if (planVal(p) !== '' && planVal(p) != null && Math.abs(calc - pv) > 2) w.push('แผนงาน ' + pv + '% แต่คิดจากวันสัญญาได้ ' + calc + '%');
    }
    if (!p.confirmed && p.confirmed != null) w.push('สัปดาห์นี้ยังไม่ได้อัพเดท');
  }
  var all = [].concat(scopeItems(x && x.q || ''), osLines(p.progress), osLines(p.problem), osLines(p.solution), osLines(p.pay)).join('\n');
  var tp = all.match(/\d(บ่อ|แห่ง|เครื่อง|เมตร|หลัง|จุด)/);
  if (tp) w.push('พิมพ์ตัวเลขติดหน่วย "' + tp[0] + '" (ควรเว้นวรรค)');
  return w;
};

/* ---------- หน้าตรวจรวม ---------- */
var R = { list: [], sc: null, seen: {} };
window.canApproveOS = function(){ return state.role === 'ผู้ดูแล' && !window.VIEWAS; };
window.osReviewTile = function(){
  return canApproveOS() ? '<button class="primary" style="width:100%;margin:0 0 10px;text-align:left;padding:12px 14px;background:#1c8a4a" onclick="showOsReview()">🔍 <b>ตรวจและอนุมัติ One Sheet</b><br><small style="font-weight:400">ดูทุกหน้าก่อน แล้วกดอนุมัติเพื่อสร้างไฟล์ PowerPoint + PDF</small></button>' : '';
};
function orderOS(list){
  return list.filter(function(p){ return p.inOS; }).sort(function(a, b){
    return String(a.budget).localeCompare(String(b.budget)) || (Number(a.slide) || 999) - (Number(b.slide) || 999) || String(a.name).localeCompare(String(b.name), 'th'); });
}
window.showOsReview = function(){
  if (!canApproveOS()) return toast('เฉพาะผู้ดูแลระบบ');
  setNav && setNav('overview'); setHdr('ตรวจ One Sheet ก่อนอนุมัติ');
  var a = document.getElementById('app');
  a.innerHTML = '<div class="loading">กำลังเตรียมหน้าตรวจ…</div>';
  history.pushState && history.pushState({ osr: 1 }, '');
  call('getProjects', cred(), function(l){
    state.projects = l; R.list = orderOS(l); R.seen = {};
    scopeMap(function(m){ R.sc = m; drawReview(); });
  });
};
function drawReview(){
  var a = document.getElementById('app'), L = R.list, by = {}, asof = thFull(new Date());
  L.forEach(function(p){ (by[p.budget] = by[p.budget] || []).push(p); });
  var pages = [], h = '';
  Object.keys(by).sort().forEach(function(y){ pages.push({ div: y, n: by[y].length }); by[y].forEach(function(p){ pages.push({ p: p }); }); });
  R.pages = pages; R.asof = asof;
  var warnN = 0;
  pages.forEach(function(g, i){
    var lab = '<span class="osr-tag">หน้า ' + (i + 1) + '</span>';
    if (g.div) { h += '<div class="osr-pg" data-i="' + i + '"><div class="osr-hd">' + lab + '<b>หน้าคั่น งบประมาณ พ.ศ. ' + esc(g.div) + '</b></div><div class="osw osr-w"><div class="os-z">' + osDivHtml(g.div, g.n, asof) + '</div></div></div>'; return; }
    var p = g.p, x = scopeFind(R.sc || {}, p), w = osWarn(p, x); g.x = x; g.w = w; if (w.length) warnN++;
    h += '<div class="osr-pg" data-i="' + i + '"><div class="osr-hd">' + lab + '<b>' + esc(osShort(p)) + ' <span class="nw">· ' + esc(p.khet || '') + '</span></b>'
      + '<button class="ghost osr-ed" onclick="osEditFromReview(' + state.projects.indexOf(p) + ')">✏️ แก้ข้อมูล</button></div>'
      + (w.length ? '<div class="osr-warn">⚠ <b>ควรตรวจ</b><ul>' + w.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '')
      + '<div class="osw osr-w" onclick="osrFull(' + i + ')"><div class="os-z"><div class="os" id="osr' + i + '"></div></div></div></div>';
  });
  a.innerHTML = '<div class="osr-chips">' + Object.keys(by).sort().map(function(y){ return '<span class="osr-chip">งบ ' + esc(y.slice(2)) + ': ' + by[y].length + '</span>'; }).join('')
    + (warnN ? '<span class="osr-chip w">⚠ ควรตรวจ ' + warnN + ' หน้า</span>' : '<span class="osr-chip ok">✓ ไม่พบจุดควรตรวจ</span>') + '</div>'
    + '<div id="osOldR"></div><p class="hint" style="margin:6px 2px 10px">' + pages.length + ' หน้า · ข้อมูล ณ ' + esc(asof) + ' · แตะสไลด์เพื่อขยาย</p>' + h
    + '<div class="osr-bar"><div class="t" id="osrSeen"></div><button class="osr-go" onclick="osApprove()">✅ อนุมัติและสร้างไฟล์</button></div><div style="height:90px"></div>';
  pages.forEach(function(g, i){ if (g.p) { var el = document.getElementById('osr' + i); el.innerHTML = osHtml(g.p, g.x); } });
  var fit = function(){ pages.forEach(function(g, i){ var el = document.getElementById('osr' + i); if (el) osFit(el); }); };
  (document.fonts && document.fonts.ready) ? document.fonts.ready.then(fit) : fit();
  osrScale(); osrSeen(); osLoadOld('osOldR');
  loadPhotos(0);
}
function osShort(p){ return String(p.short || p.name || '').replace(/^(โครงการ)?(ก่อสร้าง|ปรับปรุง)(และก่อสร้าง)?(ระบบระบายน้ำ)?(เพื่อแก้ไขปัญหาน้ำท่วม)?/, '').trim() || p.name; }
function loadPhotos(i){   // รูปใหม่ที่เจ้าหน้าที่แนบ: โหลดทีละโครงการ แล้ววาดสไลด์นั้นใหม่
  var g; while (i < R.pages.length && !((g = R.pages[i]).p && g.p.photos && !g.p._ph)) i++;
  if (i >= R.pages.length || state.tab !== 'overview' || !document.getElementById('osr0') && !document.querySelector('.osr-pg')) return;
  call('getPhotos', { authName: state.person, authPin: state.pin, row: g.p.row, pname: g.p.name }, function(list){
    g.p._ph = list || []; var el = document.getElementById('osr' + i);
    if (el && g.p._ph.length) { el.innerHTML = osHtml(g.p, g.x); osFit(el); }
    loadPhotos(i + 1);
  }, function(){ g.p._ph = []; loadPhotos(i + 1); });
}
function osrScale(){ document.querySelectorAll('.osr-w').forEach(function(w){ var z = w.querySelector('.os-z'); if (z) z.style.zoom = w.clientWidth / 960; }); }
window.addEventListener('resize', osrScale);
function osrSeen(){
  var e = document.getElementById('osrSeen'); if (!e || !R.pages) return;
  var vh = window.innerHeight;
  document.querySelectorAll('.osr-pg').forEach(function(pg){ var r = pg.getBoundingClientRect(); if (r.top < vh - 60 && r.bottom > 0) R.seen[pg.getAttribute('data-i')] = 1; });
  var n = Object.keys(R.seen).length, wn = R.pages.filter(function(g){ return g.w && g.w.length; }).length;
  e.innerHTML = 'ดูแล้ว <b>' + n + '/' + R.pages.length + '</b> หน้า' + (wn ? ' · ⚠ ' + wn + ' หน้า' : '');
}
window.addEventListener('scroll', function(){ if (document.getElementById('osrSeen')) osrSeen(); }, { passive: true });
window.osrFull = function(i){
  var el = document.getElementById('osr' + i), src = el ? el.outerHTML : (R.pages[i].div ? osDivHtml(R.pages[i].div, R.pages[i].n, R.asof) : '');
  if (!src) return; var o = document.createElement('div'); o.className = 'os-full'; o.id = 'osFull';
  o.innerHTML = '<div class="os-fin">' + src.replace(/ id="osr\d+"/, '') + '</div><button class="os-x" onclick="osClose()">✕ ปิด</button>';
  document.body.appendChild(o); history.pushState({ osf: 1 }, ''); osFullFit();
};
window.osEditFromReview = function(idx){ if (idx >= 0) openForm(idx, true); };

/* ---------- อ่านหน้าตาสไลด์จากหน้าจอ → ข้อมูลให้หลังบ้านสร้างไฟล์ ---------- */
function rgb(c){ var m = String(c).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if (!m || (m[4] !== undefined && +m[4] < 0.05)) return null;
  return '#' + [m[1], m[2], m[3]].map(function(v){ return ('0' + Math.round(+v).toString(16)).slice(-2); }).join(''); }
function runsOf(el, pre){
  var out = [], walk = function(n){
    [].forEach.call(n.childNodes, function(c){
      if (c.nodeType === 3) { var t = c.textContent.replace(/[\s\n]+/g, ' '); if (!t) return; var cs = getComputedStyle(c.parentElement);
        out.push({ t: t, sz: Math.round(parseFloat(cs.fontSize) * 100) / 100, b: +cs.fontWeight >= 600 ? 1 : 0, u: /underline/.test(cs.textDecorationLine) ? 1 : 0, c: rgb(cs.color) || '#000000', f: /OSSC/.test(cs.fontFamily) ? 'sc' : 'th' }); }
      else if (c.nodeType === 1 && getComputedStyle(c).display !== 'none') walk(c);
    });
  };
  walk(el);
  if (out.length) { out[0].t = out[0].t.replace(/^ /, ''); out[out.length - 1].t = out[out.length - 1].t.replace(/ $/, ''); }
  if (pre && out.length) out.unshift({ t: pre, sz: out[0].sz, b: 0, u: 0, c: '#000000', f: 'th' });
  return out.filter(function(r){ return r.t; });
}
function box(el, R0){ var r = el.getBoundingClientRect(); return { x: r.left - R0.left, y: r.top - R0.top, w: r.width, h: r.height }; }
function para(el, R0, extra){ var cs = getComputedStyle(el); var p = { runs: runsOf(el, extra && extra.pre), al: /center/.test(cs.textAlign) ? 'C' : /right|end/.test(cs.textAlign) ? 'R' : 'L', lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4 };
  if (extra) { p.ind = extra.ind || 0; p.hang = extra.hang || 0; } return p; }
function imgEl(img, R0, k){
  var b = box(img, R0), cs = getComputedStyle(img), nw = img.naturalWidth, nh = img.naturalHeight, src = img.getAttribute('src') || '';
  var o = { k: 'img', x: b.x, y: b.y, w: b.w, h: b.h, fit: cs.objectFit === 'cover' ? 'cover' : 'contain' };
  if (o.fit === 'contain' && nw && nh) {   // ภาพย่อพอดีกรอบ: ใช้ขนาดที่วาดจริง (ไม่ยืด)
    var s = Math.min(b.w / nw, b.h / nh), w = nw * s, h = nh * s, top = /top/.test(cs.objectPosition) || /^\S+ 0/.test(cs.objectPosition);
    o.x = b.x + (b.w - w) / 2; o.y = top ? b.y : b.y + (b.h - h) / 2; o.w = w; o.h = h;
  }
  if (/^data:/.test(src)) o.photo = k; else o.url = /^https?:/.test(src) ? src : GH + src.replace(/^\.?\//, '');
  return o;
}
window.osSpec = function(root, p){
  var R0 = root.getBoundingClientRect(), els = [];
  if (root.classList.contains('osdv')) {   // หน้าคั่น
    var ac = getComputedStyle(root).getPropertyValue('--ac').trim();
    els.push({ k: 'img', x: 0, y: 0, w: 960, h: 540, url: GH + 'maps/os-dv-bg.jpg', fit: 'cover' });
    var lg = root.querySelector('.dv-org img'); els.push(imgEl(lg, R0));
    [['.dv-org div'], ['.dv-tag'], ['.dv-t1'], ['.dv-yr'], ['.dv-d']].forEach(function(s){ var e = root.querySelector(s[0]); if (!e) return; var b = box(e, R0);
      var ps = []; var cur = document.createElement('div'); /* แยกบรรทัดตาม <br> */
      e.innerHTML.split(/<br\s*\/?>/i).forEach(function(part){ cur.innerHTML = part; cur.style.cssText = ''; e.appendChild(cur); var pp = para(e, R0); pp.runs = runsOf(cur); ps.push(pp); e.removeChild(cur); });
      els.push({ k: 'text', x: b.x, y: b.y, w: b.w + 4, h: b.h, paras: ps, anchor: 'T' }); });
    ['.dv-ln', '.dv-bt'].forEach(function(s){ var e = root.querySelector(s); var b = box(e, R0); els.push({ k: 'rect', x: b.x, y: b.y, w: b.w, h: b.h, fill: ac }); });
    var nb = root.querySelector('.dv-n'), b2 = box(nb, R0);
    els.push({ k: 'rect', x: b2.x, y: b2.y, w: b2.w, h: b2.h, fill: '#1d2a2c', line: ac, lw: 2, rad: 1 });
    els.push({ k: 'text', x: b2.x, y: b2.y, w: b2.w, h: b2.h, paras: [para(nb, R0)], anchor: 'M' });
    return { div: 1, els: els };
  }
  var t = root.querySelector('.os-t'), tb = box(t, R0), sp = t.querySelector('span'), sm = t.querySelector('small');
  els.push({ k: 'rect', x: tb.x, y: tb.y, w: tb.w, h: tb.h, line: '#f5c400', lw: 4, rad: 12 });
  var sb = box(sp, R0); els.push({ k: 'text', x: sb.x, y: tb.y, w: sb.w, h: tb.h, paras: [para(sp, R0)], anchor: 'M' });
  if (sm) { var mb = box(sm, R0); els.push({ k: 'text', x: mb.x - 40, y: mb.y, w: mb.w + 40, h: mb.h, paras: [Object.assign(para(sm, R0), { al: 'R' })], anchor: 'T' }); }
  var phs = [].slice.call(root.querySelectorAll('.os-ph img'));
  [].forEach.call(root.querySelectorAll('.os-l img'), function(im){ els.push(imgEl(im, R0, phs.indexOf(im))); });
  var none = root.querySelector('.os-none'); if (none) { var nb2 = box(none, R0); els.push({ k: 'text', x: nb2.x, y: nb2.y, w: nb2.w, h: nb2.h, paras: [para(none, R0)], anchor: 'T' }); }
  var kv = root.querySelector('.os-kv');
  if (kv) [].forEach.call(kv.children, function(c){ var b = box(c, R0); els.push({ k: 'text', x: b.x, y: b.y, w: b.w, h: b.h, paras: [para(c, R0)], anchor: 'T', nowrap: 1 }); });
  var r = root.querySelector('.os-r');
  if (r) {   // คอลัมน์ขวา: ก้อนข้อความเดียว ไหลต่อกัน (เปลี่ยนฟอนต์แล้วไม่ทับกัน)
    var ps = [], first = null, last = null;
    [].forEach.call(r.children, function(c){
      if (c.classList.contains('os-kv')) return;
      first = first || c; last = c;
      if (c.tagName === 'OL' || c.tagName === 'UL') {
        var cb = c.getBoundingClientRect();
        [].forEach.call(c.children, function(li, j){ var lb = li.getBoundingClientRect(), fs = parseFloat(getComputedStyle(li).fontSize);
          var pre = c.tagName === 'OL' ? (j + 1) + '. ' : '- ', ind = Math.max(0, lb.left - R0.left - (cb.left - R0.left) - (c.tagName === 'OL' ? fs * 1.1 : 0));
          ps.push(para(li, R0, { pre: pre, ind: ind, hang: c.tagName === 'OL' ? fs * 1.1 : fs * 0.5 })); });
      } else if (c.classList.contains('os-nc')) [].forEach.call(c.children, function(d){ ps.push(para(d, R0)); });
      else ps.push(para(c, R0));
    });
    if (first) { var fb = first.getBoundingClientRect(), lb2 = last.getBoundingClientRect(), nx = r.nextElementSibling, rb = root.querySelector('.os-rc').getBoundingClientRect();
      var bottom = nx ? nx.getBoundingClientRect().top : rb.bottom;
      els.push({ k: 'text', x: rb.left - R0.left, y: fb.top - R0.top, w: rb.width, h: Math.max(lb2.bottom, bottom) - fb.top, paras: ps, anchor: 'T' }); }
  }
  var kp = root.querySelector('.os-kp');
  if (kp) [].forEach.call(kp.children, function(c){ var b = box(c, R0); els.push({ k: 'rect', x: b.x + 0.5, y: b.y + 0.5, w: b.w - 1, h: b.h - 1, fill: rgb(getComputedStyle(c).backgroundColor) || '#eeeeee' });
    els.push({ k: 'text', x: b.x, y: b.y, w: b.w, h: b.h, paras: [Object.assign(para(c, R0), { al: 'C' })], anchor: 'M', nowrap: 1 }); });
  [].forEach.call(root.querySelectorAll('.os-box'), function(bx){ var b = box(bx, R0), cs = getComputedStyle(bx), ps = [];
    els.push({ k: 'rect', x: b.x, y: b.y, w: b.w, h: b.h, fill: rgb(cs.backgroundColor) });
    [].forEach.call(bx.children, function(c){ if (c.tagName === 'UL') [].forEach.call(c.children, function(li){ ps.push(para(li, R0, { pre: '- ', ind: 0, hang: parseFloat(getComputedStyle(li).fontSize) * 0.5 })); }); else ps.push(para(c, R0)); });
    els.push({ k: 'text', x: b.x + parseFloat(cs.paddingLeft), y: b.y + parseFloat(cs.paddingTop), w: b.w - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h: b.h - parseFloat(cs.paddingTop), paras: ps, anchor: 'T' }); });
  var round = function(o){ ['x', 'y', 'w', 'h', 'lh', 'ind', 'hang'].forEach(function(k){ if (typeof o[k] === 'number') o[k] = Math.round(o[k] * 10) / 10; }); (o.paras || []).forEach(round); return o; };
  return { row: p.row, pname: p.name, els: els.map(round) };
};

/* ---------- อนุมัติ → ส่งข้อมูลหน้าตาสไลด์ให้หลังบ้าน แล้วติดตามความคืบหน้า ---------- */
window.osApprove = function(){
  if (!R.pages) return;
  var wn = R.pages.filter(function(g){ return g.w && g.w.length; }).length;
  if (!confirm('อนุมัติ One Sheet ' + R.pages.length + ' หน้า' + (wn ? '\n(ยังมีหน้าที่ควรตรวจ ' + wn + ' หน้า)' : '') + '\nแล้วสร้างไฟล์ PowerPoint + PDF ?')) return;
  var host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-2000px;top:0;width:960px;height:540px;overflow:hidden';
  document.body.appendChild(host);
  var slides = [];
  R.pages.forEach(function(g, i){
    host.innerHTML = g.div ? osDivHtml(g.div, g.n, R.asof) : '<div class="os">' + osHtml(g.p, g.x) + '</div>';
    var root = host.firstChild; if (!g.div) osFit(root);
    var sp = osSpec(root, g.p || {}); if (g.div) sp.year = g.div; slides.push(sp);
  });
  host.remove();
  var bar = document.querySelector('.osr-bar');
  bar.innerHTML = '<div class="t">⏳ กำลังส่งข้อมูล ' + slides.length + ' หน้า…</div>';
  call('buildOneSheet', authArg({ slides: slides, asof: R.asof }), function(j){ osWatch(j); }, function(m){ bar.innerHTML = '<div class="t" style="color:var(--no)">สร้างไฟล์ไม่สำเร็จ: ' + esc(m) + '</div><button class="osr-go" onclick="drawReview()">ลองใหม่</button>'; });
};
window.osWatch = function(j){
  var bar = document.querySelector('.osr-bar') || (function(){ var d = document.createElement('div'); d.className = 'osr-bar'; document.getElementById('app').appendChild(d); return d; })();
  if (j && j.status === 'done') {
    bar.innerHTML = '<div class="t">✅ สร้างไฟล์เสร็จแล้ว (' + j.total + ' หน้า)</div>'
      + '<a class="osr-go" target="_blank" rel="noopener" href="' + j.pptx + '">PowerPoint</a> <a class="osr-go" style="background:#0f5f8f" target="_blank" rel="noopener" href="' + j.pdf + '">PDF</a>';
    return;
  }
  if (j && j.status === 'error') { bar.innerHTML = '<div class="t" style="color:var(--no)">สร้างไฟล์ไม่สำเร็จ: ' + esc(j.error || '') + '</div>'; return; }
  var stp = { pptx: 'ขั้น 1/3 ทำ PowerPoint', pdf: 'ขั้น 2/3 ทำ PDF', export: 'ขั้น 3/3 บันทึกไฟล์' }[j && j.step] || '';
  bar.innerHTML = '<div class="t">⏳ กำลังสร้างไฟล์ ' + (j ? (j.total || '?') + ' หน้า' + (stp ? ' · ' + stp : '') : '') + '<br><small>ใช้เวลาประมาณ 3–5 นาที ปิดหน้านี้ได้ ระบบทำต่อเอง กลับมาดูที่ปุ่ม "ตรวจและอนุมัติ"</small></div>';
  setTimeout(function(){ call('oneSheetStatus', authArg({ id: j && j.id }), osWatch, function(){ setTimeout(function(){ osWatch(j); }, 8000); }); }, 6000);
};

/* ---------- ไฟล์ที่อนุมัติแล้ว (สัปดาห์เก่า) ---------- */
window.osLoadOld = function(id){
  var e = document.getElementById(id); if (!e || !canApproveOS()) return;
  e.innerHTML = '<p class="hint" style="margin:4px 0">กำลังโหลดไฟล์ที่อนุมัติแล้ว…</p>';
  call('oneSheetHistory', authArg(), function(r){
    var a = (r && r.items) || [];
    if (r && r.running) osWatch(r.running);
    e.innerHTML = '<div class="osr-old"><b style="display:block;margin:6px 0 2px">📁 ไฟล์ที่อนุมัติแล้ว</b>' + (a.length ? a.slice(0, 12).map(function(x){
      return '<div style="padding:6px 0;border-bottom:1px solid #eee"><b>' + esc(x.title) + '</b><br><small style="color:var(--muted)">อนุมัติโดย ' + esc(x.by) + ' · ' + esc(x.at) + ' · ' + x.total + ' หน้า</small><br>'
        + (x.pptx ? '<a style="display:inline;border:0;margin-right:14px" target="_blank" rel="noopener" href="' + x.pptx + '">📊 PowerPoint</a>' : '')
        + (x.pdf ? '<a style="display:inline;border:0" target="_blank" rel="noopener" href="' + x.pdf + '">📄 PDF</a>' : '') + '</div>'; }).join('') : '<p class="hint" style="margin:4px 0">ยังไม่มี</p>')
      + (r && r.folder ? '<a target="_blank" rel="noopener" href="' + r.folder + '">เปิดโฟลเดอร์ใน Drive ›</a>' : '') + '</div>';
  }, function(m){ e.innerHTML = /ไม่รู้จักคำสั่ง/.test(m) ? '' : '<p class="hint">' + esc(m) + '</p>'; });
};
})();
