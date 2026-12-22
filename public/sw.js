/* Shows Pickem alerts. It does not store any pages, so the site is always up to date. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{let m={title:'Pickem',body:'Something new in your league.',go:'#home'};
  try{const r=await fetch('/api/nudge',{cache:'no-store'});if(r.ok)m=Object.assign(m,await r.json())}catch(_){}
  await self.registration.showNotification(m.title,{body:m.body,icon:'/icon-192.png',badge:'/icon-192.png',tag:'pickem',data:m.go})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const u=new URL('/'+(e.notification.data||'#home'),location.origin).href;
  for(const c of await self.clients.matchAll({type:'window'})){try{await c.navigate(u)}catch(_){}return c.focus()}return self.clients.openWindow(u)})())});
