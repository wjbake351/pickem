/* Connects the Pickem page to its own server: sign-in, live data, uploads. */
window.PICKEM=true;
window.Site=(()=>{
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let me={},ver='',docs={},names={},ready,poll,subs=[],raw={};const signedIn=new Promise(r=>ready=r);
  const Site={google:null};
  async function api(path,body,opt={}){let r;try{r=await fetch('/api/'+path,body===undefined&&!opt.body?{cache:'no-store'}:{method:'POST',headers:{'x-pickem':'1','content-type':opt.type||'application/json'},body:opt.body||JSON.stringify(body)})}catch{throw new Error('No connection. Check your internet and try again.')}
    if(r.status===204)return null;const j=await r.json().catch(()=>({}));if(!r.ok){if(r.status===401&&me.state==='in'&&path!=='password'){location.reload()}const e=new Error(j.error||'Something went wrong. Try again.');e.status=r.status;throw e}return j}
  /* live data */
  const inCol=(c,p)=>p.startsWith(c+'/')&&!p.slice(c.length+1).includes('/');
  const doc=p=>({id:p.split('/').pop(),exists:p in docs,data:()=>JSON.parse(raw[p]),metadata:{}});
  const fire=s=>{try{s.fn(s.col?{docs:Object.keys(docs).filter(p=>inCol(s.p,p)).map(doc),metadata:{}}:doc(s.p))}catch(e){console.error(e)}};
  let pulling=null,again=false;
  function pull(){if(pulling){again=true;return pulling}pulling=(async()=>{try{const j=await api('state?v='+encodeURIComponent(ver));if(j){ver=j.v;if(j.part)j.docs=Object.assign({},docs,j.docs);else{names=j.names;Site.google=j.google}const nr={},ch=new Set();for(const p in j.docs){nr[p]=j.docs[p]===docs[p]?raw[p]:JSON.stringify(j.docs[p]);if(nr[p]!==raw[p])ch.add(p)}for(const p in raw)if(!(p in nr))ch.add(p);raw=nr;docs=j.docs;
      for(const s of subs.slice())if([...ch].some(p=>s.col?inCol(s.p,p):s.p===p))fire(s)}}finally{pulling=null;if(again){again=false;await pull()}}})();return pulling}
  const sub=s=>{subs.push(s);queueMicrotask(()=>fire(s))};
  const db={collection:p=>({onSnapshot:fn=>sub({p,fn,col:1})}),doc:p=>({onSnapshot:fn=>sub({p,fn}),set:async body=>{const r=await api('set',{path:p,body});await pull().catch(()=>{});return r}})};
  const user={id:async()=>me.uid,isOwner:async()=>!!me.owner,profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:names[i]||''}]))};
  const assets={upload:async f=>{let b=f;if(f.type!=='image/svg+xml'&&f.size>1.9e6)b=await shrink(f);return api('upload',undefined,{body:b,type:b.type})}};
  const shrink=async f=>{const i=await createImageBitmap(f);const k=Math.min(1,1200/Math.max(i.width,i.height));const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',.88))};
  window.claude={use:async n=>{await signedIn;return n==='db'?db:n==='user'?user:n==='assets'?assets:null}};
  Site.unlock=async code=>{await api('unlock',{code});await pull()};
  Site.sync=async manual=>{const r=await api('sync',{manual:!!manual});await pull().catch(()=>{});return r||{}};
  const invite=()=>{const m=/^#join-([A-Za-z0-9]+)/.exec(location.hash);return m?m[1].toUpperCase():''};
  addEventListener('hashchange',()=>{const c=invite();if(c&&me.state==='in'&&!Object.entries(docs).some(([p,d])=>/^leagues\/[^/]+$/.test(p)&&String(d.code).toUpperCase()===c))Site.unlock(c).then(()=>{location.hash='#start';setTimeout(()=>location.hash='#join-'+c,0)}).catch(()=>{})});
  Site.me=()=>me;
  Site.api=api;
  /* alerts */
  const swReg=()=>navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready);
  const iosWeb=()=>/iPhone|iPad/.test(navigator.userAgent)&&!matchMedia('(display-mode: standalone)').matches;
  Site.alerts={state:'off',
    async check(){try{if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){Site.alerts.state=iosWeb()?'ios':'none';return}
      if(Notification.permission==='denied'){Site.alerts.state='blocked';return}const r=await navigator.serviceWorker.getRegistration();const s=r&&await r.pushManager.getSubscription();Site.alerts.state=s?'on':'off'}catch{Site.alerts.state='none'}},
    async on(){if(await Notification.requestPermission()!=='granted'){await Site.alerts.check();throw new Error('Your browser is blocking alerts from Pickem. Allow them in its settings, then try again.')}
      const {key}=await api('push'),r=await swReg();const k=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
      const s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});try{await api('push',{endpoint:s.endpoint})}catch(e){await s.unsubscribe();throw e}Site.alerts.state='on'},
    async off(){const r=await navigator.serviceWorker.getRegistration();const s=r&&await r.pushManager.getSubscription();if(s){await api('push',{endpoint:s.endpoint,off:1}).catch(()=>{});await s.unsubscribe()}Site.alerts.state='off'}};
  /* sign-in screen */
  const css=`.gate{position:fixed;inset:0;z-index:100;background:#08090a;color:#eef0f3;overflow:auto;display:grid;place-items:center;padding:24px 16px;color-scheme:dark}.gate form{width:min(400px,100%);display:grid;gap:14px}.gate img{width:84px;height:84px;margin:0 auto;border-radius:20px}.gate h1{text-align:center;font-size:28px}.gate p{margin:0;text-align:center;color:#a7adb6;font-size:15px}.gate label{display:grid;gap:6px;font:600 14px Inter,system-ui,sans-serif}.gate input{background:#15171b;border:1px solid #343942;color:#fff;border-radius:9px;padding:11px 12px;font-size:16px;width:100%}.gate .btn{width:100%;min-height:48px;font-size:17px}.gate .sw{background:none;border:0;color:#ffd24a;font:600 15px Inter,system-ui,sans-serif;min-height:44px}.gate .er{background:#3a141a;color:#ffb3bb;border-radius:9px;padding:10px 12px;font-size:14.5px}.gate .er:empty{display:none}.gate small{color:#a7adb6;font-weight:400;font-size:13px}`;
  function gate(mode){let g=document.querySelector('.gate');if(!g){const s=document.createElement('style');s.textContent=css;document.head.append(s);g=document.createElement('div');g.className='gate';document.body.append(g)}
    const pw=(l,a,h='')=>`<label>${l}<input name="password" type="password" required minlength="${a==='new-password'?6:1}" autocomplete="${a}">${h?`<small>${h}</small>`:''}</label>`;
    const nm=h=>`<label>Your name<input name="name" type="text" required maxlength="40" autocomplete="username" autocapitalize="words">${h?`<small>${h}</small>`:''}</label>`;
    const V={in:['Welcome back','Sign in to see your league and make your picks.',nm()+pw('Password','current-password'),'Sign in','up','New here? Join with an invite code'],
      up:['Join your league','Enter the code your commissioner sent you, then pick a name and password. That’s the whole setup.',`<label>Invite code<input name="code" type="text" required autocapitalize="characters" autocomplete="off" value="${esc(invite())}"></label>`+nm('First and last, so your league knows it’s you.')+pw('Make a password','new-password','At least 6 characters.'),'Join','in','Already joined? Sign in'],
      setup:['Set up Pickem','Do this once. It loads your league, picks and logos, and makes you the owner.',`<label>Your setup file<input name="file" type="file" required accept=".json,application/json"><small>The file named pickem-setup-file.json. Keep it private.</small></label>`+nm()+pw('Make a password','new-password','At least 6 characters. This is the owner sign-in, so make it a good one.'),'Set up Pickem']}[mode];
    g.innerHTML=`<form><img src="/icon-192.png" alt=""><h1>${V[0]}</h1><p>${V[1]}</p>${V[2]}<div class="er" role="alert"></div><button class="btn" type="submit">${V[3]}</button>${V[4]?`<button class="sw" type="button">${V[5]}</button>`:''}${mode==='in'?'<p>Forgot your password? Ask your commissioner to reset it.</p>':''}</form>`;
    const f=g.querySelector('form'),er=g.querySelector('.er'),b=g.querySelector('.btn');const sw=g.querySelector('.sw');if(sw)sw.onclick=()=>gate(V[4]);
    f.onsubmit=async e=>{e.preventDefault();er.textContent='';b.disabled=true;b.textContent='One moment…';const d=Object.fromEntries(new FormData(f));
      try{if(mode==='setup'){let j;try{j=JSON.parse(await d.file.text())}catch{throw new Error('That file could not be read. Choose pickem-setup-file.json.')}await api('setup',{backup:j,name:d.name,password:d.password})}
        else if(mode==='up'){const r=await api('signup',d);history.replaceState(null,'','#join-'+r.code)}else await api('login',d);
        await start();g.remove()}catch(x){er.textContent=x.message;b.disabled=false;b.textContent=V[3];if(mode==='setup'&&x.status===409)gate('in')}}}
  async function start(){me=await api('me');if(me.state!=='in')return gate(me.state==='setup'?'setup':invite()?'up':'in');
    const c=invite();if(c)await api('unlock',{code:c}).catch(()=>{});await Promise.all([pull(),Site.alerts.check()]);ready();clearInterval(poll);
    let used=Date.now(),last=Date.now();for(const e of ['pointerdown','keydown','scroll'])addEventListener(e,()=>{used=Date.now()},{passive:true});
    poll=setInterval(()=>{const n=Date.now();if(document.visibilityState==='visible'&&n-last>=(n-used>6e5?(Site.live?6e4:18e4):Site.live?15e3:3e4)){last=n;pull().catch(()=>{})}},5000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pull().catch(()=>{})})}
  /* account card */
  Site.card=()=>{if(me.state!=='in')return '';const a=Site.alerts.state;return `<div class="card mt"><div class="ch"><div><h3>Your account</h3><div class="sub">You’re signed in as ${esc(me.name)}.</div></div></div>
    <div class="li"><div class="x"><b>Pick reminders</b><div class="sub">${a==='on'?'On for this device. You’ll hear from Pickem before picks lock and when a week is final.':a==='ios'?'On iPhone, first tap Share, then Add to Home Screen. Open Pickem from there and you can turn these on.':a==='blocked'?'Your browser is blocking alerts from Pickem. Allow them in its settings first.':a==='none'?'This browser can’t show alerts.':'Get a heads-up before picks lock and when a week is final.'}</div></div>${a==='on'?'<button class="btn ghost" data-site="aoff">Turn off</button>':a==='off'?'<button class="btn" data-site="aon">Turn on</button>':''}</div>
    <div class="cb row"><button class="btn ghost" data-site="pw">Change password</button><button class="btn ghost" data-site="out">Sign out</button></div></div>`};
  const box=(t,b)=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card" role="dialog" aria-label="${esc(t)}"><div class="ch"><h2>${esc(t)}</h2><button class="lnk" type="button" data-x>Close</button></div><div class="cb">${b}</div></div>`;m.addEventListener('click',e=>{e.stopPropagation();if(e.target===m||e.target.closest('[data-x]'))m.remove()});document.body.append(m);return m};
  document.addEventListener('click',async e=>{const t=e.target.closest('[data-site]');if(!t)return;const k=t.dataset.site;
    try{if(k==='out'){await Site.alerts.off().catch(()=>{});await api('logout',{});location.hash='';location.reload()}
      if(k==='backup')location.href='/api/backup';
      if(k==='aon'||k==='aoff'){t.disabled=true;try{await Site.alerts[k==='aon'?'on':'off']()}finally{Site.redraw&&Site.redraw()}}
      if(k==='reset'){const r=await api('reset',{uid:t.dataset.uid});box('Password reset',`<p style="margin:0">Send this to ${esc(r.name)}. It replaces their old password. They can change it from their own page after signing in.</p><p style="font:700 24px ui-monospace,monospace;margin:14px 0 0">${esc(r.password)}</p>`)}
      if(k==='pw'){const m=box('Change password','<form style="display:grid;gap:12px"><div class="f"><label for="opw">Current password</label><input class="pwi" id="opw" type="password" required autocomplete="current-password"></div><div class="f"><label for="npw">New password</label><input class="pwi" id="npw" type="password" required minlength="6" autocomplete="new-password"></div><p class="sub" role="alert" style="margin:0"></p><button class="btn">Save password</button></form><style>.pwi{border:1px solid var(--line);background:var(--card);border-radius:7px;padding:8px 10px;font-size:16px;min-height:42px;width:100%}</style>');
        m.querySelector('form').onsubmit=async v=>{v.preventDefault();const p=m.querySelector('[role=alert]');try{await api('password',{old:m.querySelector('#opw').value,password:m.querySelector('#npw').value});p.textContent='Saved. Your other devices will need to sign in again.'}catch(x){p.textContent=x.message}}}}
    catch(x){box('That didn’t work',`<p style="margin:0">${esc(x.message)}</p>`)}});
  const go=()=>start().catch(x=>{gate('in');document.querySelector('.gate .er').textContent=x.message});go();
  return Site;
})();
