/* service worker ขั้นต่ำ ให้ Android ติดตั้งแอปลงหน้าจอได้ (ไม่เก็บแคช ข้อมูลโหลดสดทุกครั้งเหมือนเดิม) */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
