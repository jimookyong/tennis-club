// Network-first, no stored club data or stale HTML.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  if(event.request.mode==='navigate'&&new URL(event.request.url).origin===self.location.origin){
    event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>메이트 테니스클럽</title><body style="background:#101813;color:white;font-family:system-ui;padding:32px"><h1>인터넷 연결 필요</h1><p>인터넷 연결을 확인한 다음 다시 열어 주세요.</p><a style="color:#d3ef75" href="./">다시 연결</a></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
  }
});
