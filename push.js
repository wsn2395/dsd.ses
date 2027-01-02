/* ===== 🔔 แจ้งเตือนเด้งในแอปกองท่อ (พี่อนุมัติ 29 ธ.ค. 69) =====
   - ศุกร์ 08:00 เปิดรอบกรอก One Sheet → เจ้าหน้าที่ทุกคน
   - เสาร์ 16:00 ยังไม่อัปเดต One Sheet → เฉพาะคนที่ยังไม่อัปเดต
   - เช้าวันประชุม ประชุมที่เกี่ยวกับคุณวันนี้ → เฉพาะคนที่ติดป้าย ⭐
   ใช้ Firebase Cloud Messaging (Web Push) โปรเจกต์เดียวกับแอปธุรการ แยก service worker ตาม scope /dsd.ses/
   ค่า PUSH_CFG เป็นค่าสาธารณะของเว็บ (ไม่ใช่รหัสลับ) ถ้ายังเป็น null ปุ่มแจ้งเตือนจะไม่ขึ้น */
(function(){
var PUSH_CFG = {apiKey: 'AIzaSyCbt0Z2un6ypvlfzrsAWsw_B25shZptvoI', authDomain: 'dsd-apps-notify.firebaseapp.com', projectId: 'dsd-apps-notify', messagingSenderId: '167102925259', appId: '1:167102925259:web:b351fb36a27d5738b68e4e', vapidKey: 'BK0gW3Bi0uyRzlZman-xCrN48_PRwy_X_-Tvv5pTPZsJxuv8xQIbcWphNEGueM6tx0MFC1VECaLD1MnHcaDsrGY'};   // Firebase dsd-apps-notify (ค่าสาธารณะของเว็บ ใช้ร่วมกับแอปธุรการ)
var FB_VER = '10.12.2';   // รุ่นเดียวกับแอปธุรการ
window.PUSH_CFG = PUSH_CFG;

function supported(){ return !!(PUSH_CFG && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && location.protocol === 'https:'); }
function iosNeedsInstall(){ return typeof isIOS === 'function' && isIOS() && !(typeof isStandalone === 'function' && isStandalone()); }
function mine(){ return store('os_push_for') === state.person && Notification.permission === 'granted'; }

window.pushTile = function(){
  if (!PUSH_CFG || !state.person || window.VIEWAS) return '';
  if (iosNeedsInstall()) return '<div class="ghost push-tile" style="width:100%;margin:0 0 10px;padding:12px 14px;border:1px dashed #1478b4;border-radius:12px;background:#fff">🔔 <b>อยากได้แจ้งเตือนเด้ง</b><br><small style="opacity:.8">iPhone ต้องติดตั้งแอปลงหน้าจอก่อน (ปุ่ม 📲) แล้วเปิดแอปจากไอคอน จะมีปุ่มเปิดแจ้งเตือนให้กด</small></div>';
  if (!supported() || mine()) return '';
  if (Notification.permission === 'denied') return '<div class="ghost push-tile" style="width:100%;margin:0 0 10px;padding:12px 14px;border:1px dashed #c0392b;border-radius:12px;background:#fff">🔕 <b>แจ้งเตือนถูกปิดไว้</b><br><small style="opacity:.8">เปิดได้ที่ ตั้งค่าเบราว์เซอร์/มือถือ → การแจ้งเตือน → อนุญาตให้แอปนี้</small></div>';
  return '<button class="ghost push-tile" style="width:100%;margin:0 0 10px;text-align:left;padding:12px 14px;border:1px dashed #1478b4" onclick="pushEnable()">🔔 <b>เปิดแจ้งเตือน</b><br><small style="opacity:.8">เตือนรอบกรอก One Sheet และประชุมที่เกี่ยวกับคุณ แตะครั้งเดียวจบ</small></button>';
};

function loadScript(src){ return new Promise(function(ok, bad){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ bad(new Error('โหลดไม่สำเร็จ')); }; document.head.appendChild(s); }); }
var fbReady = null;
function fb(){
  if (!fbReady) fbReady = loadScript('https://www.gstatic.com/firebasejs/' + FB_VER + '/firebase-app-compat.js')
    .then(function(){ return loadScript('https://www.gstatic.com/firebasejs/' + FB_VER + '/firebase-messaging-compat.js'); })
    .then(function(){
      if (!firebase.apps.length) firebase.initializeApp(PUSH_CFG);
      var m = firebase.messaging();
      m.onMessage(function(p){ var n = (p && (p.data || p.notification)) || {}; toast('🔔 ' + (n.title || '') + (n.body ? ' · ' + n.body : '')); });
      return m;
    });
  return fbReady;
}
function getTok(){
  return navigator.serviceWorker.register('sw.js').then(function(){ return navigator.serviceWorker.ready; })
    .then(function(reg){ return fb().then(function(m){ return m.getToken({ vapidKey: PUSH_CFG.vapidKey, serviceWorkerRegistration: reg }); }); });
}
function save(tok, quiet){
  return new Promise(function(ok, bad){
    google.script.run.withSuccessHandler(function(){ store('os_push_for', state.person); store('os_push_tok', tok); ok(); })
      .withFailureHandler(function(e){ if (!quiet) toast('บันทึกการแจ้งเตือนไม่สำเร็จ: ' + (e && e.message || e)); bad(e); })
      .savePushToken({ name: state.person, pin: state.pin, token: tok, ua: navigator.userAgent.slice(0, 120) });
  });
}
window.pushEnable = function(){
  if (!supported()) return toast('เครื่องนี้ยังไม่รองรับแจ้งเตือน');
  Notification.requestPermission().then(function(p){
    if (p !== 'granted') { toast('ยังไม่ได้อนุญาตแจ้งเตือน'); document.querySelectorAll('.push-tile').forEach(function(b){ b.outerHTML = pushTile(); }); return; }
    return getTok().then(function(tok){
      if (!tok) throw new Error('ไม่ได้รับรหัสเครื่อง');
      return save(tok).then(function(){ document.querySelectorAll('.push-tile').forEach(function(b){ b.remove(); }); toast('✅ เปิดแจ้งเตือนแล้ว'); });
    });
  }).catch(function(e){ toast('เปิดแจ้งเตือนไม่สำเร็จ: ' + (e && e.message || e)); });
};
/* เปิดแอปครั้งต่อไป: ถ้าเคยอนุญาตแล้ว อัปเดตรหัสเครื่องเงียบ ๆ (รหัสเปลี่ยนได้ / เปลี่ยนคนใช้เครื่อง) */
window.pushSync = function(){
  if (!supported() || !state.person || window.VIEWAS || Notification.permission !== 'granted') return;
  getTok().then(function(tok){
    if (tok && (tok !== store('os_push_tok') || store('os_push_for') !== state.person)) save(tok, true).catch(function(){});
  }).catch(function(){});
};
/* ออกจากระบบ: เลิกส่งแจ้งเตือนของชื่อนี้มาที่เครื่องนี้ */
window.pushOff = function(name, pin){
  var tok = store('os_push_tok'); if (!tok || !name) return;
  google.script.run.withSuccessHandler(function(){}).withFailureHandler(function(){}).removePushToken({ name: name, pin: pin, token: tok });
  store('os_push_for', null);
};
var lo = window.logout;
window.logout = function(){ if (!window.VIEWAS) pushOff(state.person, state.pin); lo(); };
setTimeout(pushSync, 3000);
})();
