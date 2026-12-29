/* service worker ขั้นต่ำ ให้ Android ติดตั้งแอปลงหน้าจอได้ (ไม่เก็บแคช ข้อมูลโหลดสดทุกครั้งเหมือนเดิม)
   + แจ้งเตือนเด้ง (29 ธ.ค. 69): หลังบ้านส่งผ่าน Firebase แบบ data {title, body, url, tag} แล้วไฟล์นี้แสดงเอง */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
self.addEventListener('push', function(e){
  var j = {}; try { j = e.data ? e.data.json() : {}; } catch(x){ j = { data: { body: e.data ? e.data.text() : '' } }; }
  var d = j.data || j.notification || j;
  e.waitUntil(self.registration.showNotification(d.title || 'กองระบบท่อระบายน้ำ', {
    body: d.body || '', tag: d.tag || 'dsd', renotify: true,
    icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || self.registration.scope }
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list){
    for (var i = 0; i < list.length; i++) { var c = list[i]; if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) { return c.navigate(url).then(function(w){ return (w || c).focus(); }).catch(function(){ return c.focus(); }); } }
    return self.clients.openWindow(url);
  }));
});
