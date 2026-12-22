import {DurableObject} from 'cloudflare:workers';
import {norm,weekList,pickFor,noConf,roster,wkScore,standings,CFP,bracketGames,wkDone,currentWeek} from '../public/scoring.js';
import {SHEET,useState,qt,syncRows,syncPen,syncPotw,cellv} from './sheet.js';
import {keyOf,readRanges,writeCells} from './google.js';
import {scoreboard,applyScore,needsFill,details,candidates,etDay} from './espn.js';
import {allowed,newKeys,ping} from './push.js';

const SETUP_HASH='d069289055db5c25c0bf15bb2df7aa07309268f8e9dd05310a7b84f79fec3314'; // fingerprint of the key inside pickem-setup-file.json
const HOUR=36e5,DAY=864e5,YEAR=365*DAY,HIDDEN='hidden';
const nth=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
const gap=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+' minutes':m<90?'an hour':Math.round(m/60)+' hours'};
const te=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rand=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',te.encode(s)));
const clone=o=>JSON.parse(JSON.stringify(o));
const json=(o,status=200,h={})=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','cache-control':'no-store',...h}});
class Bad extends Error{constructor(m,s=400,c=''){super(m);this.status=s;this.code=c}}
const str=(v,n)=>String(v??'').trim().slice(0,n);
const nameKey=n=>str(n,40).toLowerCase().replace(/\s+/g,' ');
const codeOf=c=>str(c,20).toUpperCase().replace(/[^A-Z0-9]/g,'');
async function pwHash(pw,salt){const k=await crypto.subtle.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode(salt),iterations:100000},k,256))}
const same=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};

export default{
  async fetch(req,env){const p=new URL(req.url).pathname;
    if(p.startsWith('/api/')||p.startsWith('/_blob/'))return env.PICKEM.get(env.PICKEM.idFromName('main')).fetch(req);
    return env.ASSETS.fetch(req)},
  async scheduled(_e,env,ctx){ctx.waitUntil(env.PICKEM.get(env.PICKEM.idFromName('main')).tick())}
};

export class Pickem extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.q=(s,...b)=>ctx.storage.sql.exec(s,...b).toArray();
    this.q('CREATE TABLE IF NOT EXISTS docs(path TEXT PRIMARY KEY,data TEXT NOT NULL)');
    this.q('CREATE TABLE IF NOT EXISTS blobs(id TEXT PRIMARY KEY,type TEXT,data BLOB)');
    this.q('CREATE TABLE IF NOT EXISTS users(uid TEXT PRIMARY KEY,name TEXT,nkey TEXT UNIQUE,salt TEXT,hash TEXT,created TEXT,unlocked TEXT)');
    this.q('CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,uid TEXT,exp INTEGER)');
    this.q('CREATE TABLE IF NOT EXISTS fails(k TEXT PRIMARY KEY,n INTEGER,until INTEGER)');
    this.q('CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v TEXT)');
    this.q('CREATE TABLE IF NOT EXISTS push(endpoint TEXT PRIMARY KEY,uid TEXT,at TEXT)');
    this.docs=new Map(this.q('SELECT path,data FROM docs').map(r=>[r.path,JSON.parse(r.data)]));const v=JSON.parse(this.kv('ver')||'null')||{ver:Date.now(),lv:0,lw:{}};this.ver=v.ver;this.lv=v.lv;this.lw=v.lw;this.syncing=false}
  kv(k,v){if(v===undefined){const r=this.q('SELECT v FROM kv WHERE k=?',k)[0];return r?r.v:null}this.q('INSERT INTO kv VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v',k,String(v))}
  put(path,data){const s=JSON.stringify(data);if(s.length>1.5e6)throw new Bad('That is too much to save.');this.q('INSERT INTO docs VALUES(?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data',path,s);this.docs.set(path,JSON.parse(s));this.bump()}
  /* A live score only touches one week, so open pages are sent just that week. */
  putScore(id,w){const s=JSON.stringify(w);this.q('UPDATE docs SET data=? WHERE path=?',s,'weeks/'+id);this.docs.set('weeks/'+id,JSON.parse(s));this.lw[id]=++this.lv;this.saveVer()}
  del(path){this.q('DELETE FROM docs WHERE path=?',path);this.docs.delete(path);this.bump()}
  bump(){this.ver++;this.saveVer()}
  saveVer(){this.kv('ver',JSON.stringify({ver:this.ver,lv:this.lv,lw:this.lw}))}
  col(c){const o={},n=c.length+1;for(const [p,d] of this.docs)if(p.startsWith(c+'/')&&!p.slice(n).includes('/'))o[p.slice(n)]=d;return o}
  state(){const S={cfg:this.docs.get('meta/config')||{},weeks:this.col('weeks'),leagues:this.col('leagues'),members:this.col('members'),picks:this.col('picks'),L:{},_m:{},seasons:{}};
    for(const l of Object.keys(S.leagues))S.L[l]={players:this.col(`leagues/${l}/players`),archive:this.col(`leagues/${l}/archive`),proxy:this.col(`leagues/${l}/proxy`)};return S}
  locked(g){return !!(g.kick&&Date.now()>=Date.parse(g.kick))||!!g.winner||g.status==='live'}
  seasonLocked(l){const w=this.docs.get('weeks/'+(l.startWeek||'w01'));const k=((w&&w.games)||[]).map(g=>g.kick).filter(Boolean).sort()[0];return !!k&&Date.now()>=Date.parse(k)}

  /* ---- sign-in ---- */
  get owner(){return this.kv('owner')}
  async user(req){const m=/(?:^|;\s*)pk=([0-9a-f]{64})/.exec(req.headers.get('cookie')||'');if(!m)return null;
    const s=this.q('SELECT uid,exp FROM sessions WHERE id=?',await sha(m[1]))[0];if(!s||s.exp<Date.now())return null;
    const u=this.q('SELECT * FROM users WHERE uid=?',s.uid)[0];return u?{...u,unlocked:JSON.parse(u.unlocked||'[]'),owner:u.uid===this.owner}:null}
  async session(uid,req){const t=rand(32);this.q('DELETE FROM sessions WHERE exp<?',Date.now());this.q('INSERT INTO sessions VALUES(?,?,?)',await sha(t),uid,Date.now()+YEAR);return this.cookie(t,YEAR/1000,req)}
  cookie(t,age,req){return {'set-cookie':`pk=${t}; Path=/; Max-Age=${age}; HttpOnly; SameSite=Lax${new URL(req.url).protocol==='https:'?'; Secure':''}`}}
  guard(keys){const now=Date.now();for(const [k,max] of keys){const r=this.q('SELECT n,until FROM fails WHERE k=?',k)[0];if(r&&r.until>now&&r.n>=max)throw new Bad('Too many tries. Wait 15 minutes and try again.',429)}}
  miss(keys){const now=Date.now();this.q('DELETE FROM fails WHERE until<?',now);for(const [k] of keys)this.q('INSERT INTO fails VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1',k,now+15*60e3)}
  checkPw(p){p=String(p??'');if(p.length<6||p.length>200)throw new Bad('Use at least 6 characters for the password.');return p}
  async makeUser(uid,name,pw,unlocked){name=str(name,40);if(name.length<2)throw new Bad('Enter your name.');this.checkPw(pw);const salt=rand(16);const h=await pwHash(pw,salt);
    if(this.q('SELECT 1 FROM users WHERE nkey=?',nameKey(name))[0])throw new Bad('Someone already signs in with that name. Use Sign in, or add a last initial.');
    this.q('INSERT INTO users VALUES(?,?,?,?,?,?,?)',uid,name,nameKey(name),salt,h,new Date().toISOString(),JSON.stringify(unlocked))}
  byCode(code){code=codeOf(code);if(!code)return null;const e=Object.entries(this.col('leagues')).find(([,l])=>codeOf(l.code)===code);return e?e[0]:null}

  async fetch(req){try{return await this.route(req)}catch(e){if(e instanceof Bad)return json({error:e.message,code:e.code},e.status);console.error(e);return json({error:'Something went wrong. Try again.'},500)}}
  async route(req){
    const url=new URL(req.url),p=url.pathname,ip=req.headers.get('cf-connecting-ip')||'local';
    if(p.startsWith('/_blob/')){const b=this.q('SELECT type,data FROM blobs WHERE id=?',p.slice(7))[0];if(!b)return new Response('Not found',{status:404});
      return new Response(b.data,{headers:{'content-type':b.type,'cache-control':'public, max-age=31536000, immutable','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; sandbox"}})}
    const post=req.method==='POST';if(post&&req.headers.get('x-pickem')!=='1')throw new Bad('Bad request',403);
    const ready=!!this.owner;const u=ready?await this.user(req):null;
    if(p==='/api/me')return json({state:!ready?'setup':u?'in':'out',uid:u?.uid,name:u?.name,owner:!!u?.owner});
    if(post&&p==='/api/setup')return this.setup(req,ip);
    if(!ready)throw new Bad('Pickem has not been set up yet.',409);
    if(post&&p==='/api/login'){const b=await req.json(),nk=nameKey(b.name),keys=[['ln:'+nk+ip,8],['n:'+nk,40],['i:'+ip,80]];this.guard(keys);
      const r=this.q('SELECT * FROM users WHERE nkey=?',nk)[0];const h=await pwHash(String(b.password??'').slice(0,200),r?r.salt:'x');
      if(!r||!same(h,r.hash)){this.miss(keys);throw new Bad('That name and password don’t match.',401)}
      return json({ok:1},200,await this.session(r.uid,req))}
    if(post&&p==='/api/signup'){const b=await req.json(),keys=[['c:'+ip,40]];this.guard(keys);const l=this.byCode(b.code);
      if(!l){this.miss(keys);throw new Bad('No league has that invite code. Check it with your commissioner.',404)}
      const uid='p_'+rand(12);await this.makeUser(uid,b.name,b.password,[l]);return json({ok:1,code:codeOf(b.code)},200,await this.session(uid,req))}
    if(!u)throw new Bad('Sign in first.',401);
    if(post&&p==='/api/logout'){const m=/pk=([0-9a-f]{64})/.exec(req.headers.get('cookie')||'');this.q('DELETE FROM sessions WHERE id=?',await sha(m[1]));return json({ok:1},200,this.cookie('',0,req))}
    if(post&&p==='/api/unlock'){const b=await req.json(),keys=[['c:'+ip,40]];this.guard(keys);const l=this.byCode(b.code);if(!l){this.miss(keys);throw new Bad('No league with that code.',404)}
      if(!u.unlocked.includes(l)){this.q('UPDATE users SET unlocked=? WHERE uid=?',JSON.stringify([...u.unlocked,l]),u.uid);this.bump()}return json({lid:l})}
    if(post&&p==='/api/password'){const b=await req.json(),keys=[['pw:'+u.uid,8]];this.guard(keys);if(!same(await pwHash(String(b.old??''),u.salt),u.hash)){this.miss(keys);throw new Bad('Your current password is not right.',401)}
      this.checkPw(b.password);const salt=rand(16),h=await pwHash(b.password,salt);this.q('UPDATE users SET salt=?,hash=? WHERE uid=?',salt,h,u.uid);this.q('DELETE FROM sessions WHERE uid=?',u.uid);return json({ok:1},200,await this.session(u.uid,req))}
    if(post&&p==='/api/reset'){if(!u.owner)throw new Bad('Only the site owner can reset passwords.',403);const b=await req.json();const r=this.q('SELECT name FROM users WHERE uid=?',str(b.uid,80))[0];
      if(!r||b.uid===u.uid)throw new Bad('That player has no sign-in yet.');const t='pickem-'+rand(3),salt=rand(16),h=await pwHash(t,salt);this.q('UPDATE users SET salt=?,hash=? WHERE uid=?',salt,h,b.uid);this.q('DELETE FROM sessions WHERE uid=?',b.uid);return json({name:r.name,password:t})}
    if(p==='/api/state'){const v=this.tag(u),had=url.searchParams.get('v')||'';if(had===v)return new Response(null,{status:204});
      const a=v.split('.'),b=had.split('.');if(b.length===3&&a[0]===b[0]&&a[1]===b[1])return json({v,part:1,docs:Object.fromEntries(Object.entries(this.lw).filter(([,n])=>n>+b[2]).map(([w])=>['weeks/'+w,this.docs.get('weeks/'+w)]))});
      return json({v,live:this.liveNow(),docs:this.view(u),names:this.names(u),google:u.owner?{email:keyOf(this.env)?.client_email||'',bad:!!this.env.GOOGLE_KEY&&!keyOf(this.env)}:null})}
    if(post&&p==='/api/set'){const b=await req.json();return json(this.set(u,String(b.path||''),b.body)||{ok:1})}
    if(post&&p==='/api/upload')return this.upload(u,req);
    if(p==='/api/espn'){if(!u.owner)throw new Bad('Owner only',403);const d=url.searchParams.get('dates')||'';if(!/^\d{8}$/.test(d))throw new Bad('Bad date');try{return json({events:await scoreboard(d)})}catch{throw new Bad('ESPN is not answering right now.',502)}}
    if(post&&p==='/api/sync'){if(!u.owner)throw new Bad('Owner only',403);const b=await req.json().catch(()=>({}));return json(await this.sync(!!b.manual))}
    if(p==='/api/nudge')return json(JSON.parse(this.kv('msg:'+u.uid)||'null')||{});
    if(p==='/api/push'){if(!post)return json({key:(await this.keys()).pub});const b=await req.json(),e=String(b.endpoint||'');if(b.off){this.q('DELETE FROM push WHERE endpoint=? AND uid=?',e,u.uid);return json({ok:1})}
      if(!allowed(e))throw new Bad('This browser can’t get alerts from Pickem.');this.kv('origin',url.origin);this.q('INSERT INTO push VALUES(?,?,?) ON CONFLICT(endpoint) DO UPDATE SET uid=excluded.uid,at=excluded.at',e,u.uid,new Date().toISOString());
      this.q('DELETE FROM push WHERE uid=? AND endpoint NOT IN (SELECT endpoint FROM push WHERE uid=? ORDER BY at DESC LIMIT 5)',u.uid,u.uid);return json({ok:1})}
    if(post&&p==='/api/newseason'){if(!u.owner)throw new Bad('Owner only',403);return json(this.newSeason(await req.json()))}
    if(p==='/api/backup'){if(!u.owner)throw new Bad('Owner only',403);return new Response(JSON.stringify(this.backup()),{headers:{'content-type':'application/json','cache-control':'no-store','content-disposition':`attachment; filename="pickem-backup-${new Date().toISOString().slice(0,10)}.json"`}})}
    throw new Bad('Not found',404);
  }

  async setup(req,ip){
    if(this.owner)throw new Bad('Pickem is already set up. Sign in instead.',409);const keys=[['s:'+ip,20]];this.guard(keys);
    const b=await req.json(),f=b.backup;if(!f||f.pickemBackup!==1||typeof f.setupKey!=='string'||!same(await sha(f.setupKey),SETUP_HASH)){this.miss(keys);throw new Bad('That is not your Pickem setup file.',403)}
    const old=(f.users||[]).find(x=>x.uid===f.ownerUid);
    const name=str(b.name,40);this.checkPw(b.password);if(name.length<2)throw new Bad('Enter your name.');
    if((f.users||[]).some(x=>x.uid!==f.ownerUid&&x.nkey===nameKey(name)))throw new Bad('Another player signs in with that name.');
    const salt=rand(16),h=await pwHash(b.password,salt);if(this.owner)throw new Bad('Pickem is already set up. Sign in instead.',409);
    this.ctx.storage.transactionSync(()=>{
      for(const x of f.users||[])if(x.uid!==f.ownerUid)this.q('INSERT INTO users VALUES(?,?,?,?,?,?,?)',x.uid,x.name,x.nkey,x.salt,x.hash,x.created,x.unlocked);
      this.q('INSERT INTO users VALUES(?,?,?,?,?,?,?)',f.ownerUid,name,nameKey(name),salt,h,new Date().toISOString(),old?old.unlocked:'[]');
      for(const [path,d] of Object.entries(f.docs))this.put(path,d);
      for(const x of f.blobs)this.q('INSERT OR REPLACE INTO blobs VALUES(?,?,?)',x.id,x.type,Uint8Array.from(atob(x.data),c=>c.charCodeAt(0)).buffer);
      this.kv('key',f.setupKey);this.kv('owner',f.ownerUid)});
    return json({ok:1},200,await this.session(f.ownerUid,req))}
  backup(){const b64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
    return {pickemBackup:1,at:new Date().toISOString(),setupKey:this.kv('key'),ownerUid:this.owner,docs:Object.fromEntries(this.docs),users:this.q('SELECT * FROM users'),blobs:this.q('SELECT * FROM blobs').map(b=>({id:b.id,type:b.type,data:b64(b.data)}))}}

  /* ---- what each person is allowed to see ---- */
  leaguesOf(u){const L=this.col('leagues');if(u.owner)return new Set(Object.keys(L));const m=this.docs.get('members/'+u.uid);
    return new Set([...u.unlocked,...Object.keys((m&&m.leagues)||{}),...Object.keys(L).filter(l=>L[l].commish===u.uid)].filter(l=>L[l]))}
  names(u){const vis=this.view(u),o={};for(const r of this.q('SELECT uid,name FROM users'))if(vis['members/'+r.uid]||r.uid===u.uid)o[r.uid]=r.name;return o}
  tag(u){let n=0;for(const w of Object.values(this.col('weeks')))for(const g of w.games||[])if(this.locked(g))n++;return this.ver+'.'+n+'.'+this.lv}
  view(u){
    if(u.owner)return Object.fromEntries(this.docs);
    const vis=this.leaguesOf(u),L=this.col('leagues'),weeks=this.col('weeks'),out={};const boss=l=>L[l].commish===u.uid;
    const mine=this.docs.get('members/'+u.uid);const myPid=l=>mine?.leagues?.[l]?.pid;const open={};for(const [w,d] of Object.entries(weeks))open[w]=new Set((d.games||[]).filter(g=>!this.locked(g)).map(g=>g.id));
    const hideWeeks=d=>{const x=clone(d);for(const w in x.w||{})for(const g in x.w[w])if(!open[w]||open[w].has(g)||!weeks[w].games.some(y=>y.id===g))x.w[w][g]={t:HIDDEN,c:null};return x};
    const members=this.col('members');const bossOf=id=>Object.keys(members[id]?.leagues||{}).some(l=>L[l]&&boss(l));
    const shares=id=>id===u.uid||Object.keys(members[id]?.leagues||{}).some(l=>vis.has(l));
    for(const [p,d] of this.docs){const s=p.split('/');
      if(s[0]==='meta'){if(['config','helmets','logos'].includes(s[1]))out[p]=d}
      else if(s[0]==='weeks'||s[0]==='seasons'){out[p]=s[0]==='seasons'?{...d,leagues:Object.fromEntries(Object.entries(d.leagues||{}).filter(([l])=>vis.has(l)))}:d}
      else if(s[0]==='leagues'){if(!vis.has(s[1]))continue;const l=s[1];
        if(s.length===2||boss(l))out[p]=d;
        else if(s[2]==='players')out[p]=s[3]===myPid(l)||this.seasonLocked(L[l])?d:{...d,heisman:'',natty:''};
        else if(s[2]==='proxy')out[p]=s[3]===myPid(l)?d:hideWeeks(d);
        else if(s[2]==='archive'){const gs=weeks[s[3]]?.games||[];out[p]={...d,picks:Object.fromEntries(Object.entries(d.picks||{}).map(([k,v])=>[k,k===myPid(l)?v:String(v).split('|').map((t,i)=>t&&!(gs[i]&&this.locked(gs[i]))?HIDDEN+':':t).join('|')]))}}}
      else if(s[0]==='members'){if(!shares(s[1]))continue;if(s[1]===u.uid){out[p]=d;continue}const x={leagues:{}};
        for(const [l,e] of Object.entries(d.leagues||{}))if(vis.has(l)){const y={...e};if(!boss(l)){delete y.sig;if(!this.seasonLocked(L[l])){delete y.fut;delete y.heisman;delete y.natty}}x.leagues[l]=y}out[p]=x}
      else if(s[0]==='picks'){if(!shares(s[1]))continue;out[p]=s[1]===u.uid||bossOf(s[1])?d:hideWeeks(d)}
      else if(s[0]==='chat'){if(shares(s[1]))out[p]={...d,msgs:(d.msgs||[]).filter(m=>vis.has(m.lid))}}}
    return out}

  /* ---- what each person is allowed to change ---- */
  set(u,path,body){
    if(!/^[A-Za-z0-9_.-]+(\/[A-Za-z0-9_.-]+)+$/.test(path)||!body||typeof body!=='object'||Array.isArray(body))throw new Bad('Could not save that.');
    const s=path.split('/'),no=()=>{throw new Bad('You are not allowed to change that.',403)};if(s.length!==2&&s.length!==4)no();
    if(s[0]==='picks'&&s.length===2)return s[1]===u.uid?this.setPicks(u,body):no();
    if(s[0]==='chat'&&s.length===2){if(s[1]!==u.uid)no();const vis=this.leaguesOf(u),rx={};for(const [k,v] of Object.entries(body.rx||{}).slice(-500))rx[str(k,120)]=str(v,8);
      return this.put(path,{msgs:(Array.isArray(body.msgs)?body.msgs:[]).slice(-60).filter(m=>m&&vis.has(m.lid)).map(m=>({id:str(m.id,40).replace(/[^\w-]/g,''),lid:m.lid,t:str(m.t,280),at:isNaN(Date.parse(m.at))||Date.parse(m.at)>Date.now()?new Date().toISOString():m.at})),rx})}
    if(s[0]==='members'&&s.length===2){if(s[1]===u.uid)return this.setMember(u,body);return u.owner?this.put(path,body):no()}
    if(s[0]==='leagues'){const L=this.col('leagues'),cur=L[s[1]];
      if(s.length===2){if(!cur&&!u.owner&&s[1]!==u.uid)no();if(cur&&!u.owner&&cur.commish!==u.uid)no();
        const code=codeOf(body.code);if(!code)throw new Bad('Add an invite code.');if(Object.entries(L).some(([l,x])=>l!==s[1]&&codeOf(x.code)===code))throw new Bad('That invite code is taken. Try another.');
        return this.put(path,{...body,code,commish:cur?(u.owner?body.commish??cur.commish??null:cur.commish):u.uid})}
      if(!cur||!(u.owner||cur.commish===u.uid)||!['players','proxy','archive'].includes(s[2]))no();return this.put(path,body)}
    if(!u.owner||!['meta','weeks','slate','seasons'].includes(s[0])||s.length!==2||['meta/sync','meta/auto'].includes(path))no();
    this.put(path,body);if(s[0]==='weeks')this.ctx.waitUntil(this.arm())}
  setMember(u,body){
    const path='members/'+u.uid,old=this.docs.get(path)||{leagues:{}},out=clone(old),vis=this.leaguesOf(u),now=new Date().toISOString(),members=this.col('members');out.leagues=out.leagues||{};
    for(const [l,e] of Object.entries(body.leagues||{})){if(!vis.has(l)||!e)continue;const o=old.leagues?.[l],L=this.docs.get('leagues/'+l);
      if(!o){const self=!!e.self,pid=self?'u-'+u.uid.slice(0,24).replace(/[^\w-]/g,''):str(e.pid,60);
        if(!self&&!this.docs.has(`leagues/${l}/players/${pid}`))throw new Bad('That player is not on the roster.');
        if(Object.entries(members).some(([id,m])=>id!==u.uid&&m.leagues?.[l]?.pid===pid))throw new Bad('Someone already joined as that player. Ask your commissioner.');
        const n={pid,joinedAt:now};if(self)Object.assign(n,{self:true,name:str(e.name,40)||u.name,team:str(e.team,40),heisman:str(e.heisman,60),natty:str(e.natty,40)});
        if(e.agreedAt){n.agreedAt=now;n.sig=str(e.sig,80)}out.leagues[l]=n;continue}
      const n=out.leagues[l];if(e.agreedAt&&!o.agreedAt){n.agreedAt=now;n.sig=str(e.sig,80)}
      if(e.fut&&JSON.stringify(e.fut)!==JSON.stringify(o.fut)){if(this.seasonLocked(L))throw new Bad('Futures locked at the first kickoff.');n.fut={h:str(e.fut.h,60),n:str(e.fut.n,40),at:now}}}
    this.put(path,out)}
  setPicks(u,body){
    const path='picks/'+u.uid,prev=this.docs.get(path)||{},S=this.state(),now=new Date().toISOString();const out={w:clone(prev.w||{}),at:clone(prev.at||{})};let kept=0;
    const mine=Object.entries(S.members[u.uid]?.leagues||{}).filter(([l])=>S.leagues[l]);if(!mine.length)throw new Bad('Join a league first.');
    const eq=(a,b)=>!!a&&!!b&&norm(a.t)===norm(b.t)&&(a.c??null)===(b.c??null);
    for(const [wid,inc] of Object.entries(body.w||{})){const w=S.weeks[wid];if(!w||!inc||JSON.stringify(inc)===JSON.stringify(prev.w?.[wid]))continue;
      const effs=mine.map(([l,m])=>pickFor(S,l,m.pid,wid)),N=(w.games||[]).length,wk={},used=new Set();
      for(const g of w.games||[]){if(!this.locked(g))continue;const p=inc[g.id];const hit=p&&effs.map(e=>e[g.id]).find(e=>eq(e,p));const keep=hit||effs.map(e=>e[g.id]).find(e=>e&&e.t);
        if(p&&p.t&&!hit)kept++;if(keep){wk[g.id]=clone(keep);if(keep.c)used.add(+keep.c)}}
      for(const g of w.games||[]){if(this.locked(g))continue;const p=inc[g.id];if(!p||!p.t)continue;const t=norm(p.t)===norm(g.away)?g.away:norm(p.t)===norm(g.home)?g.home:null;if(!t)continue;
        let c=noConf(w)?null:Number.isInteger(+p.c)&&+p.c>=1&&+p.c<=N?+p.c:null;if(c&&used.has(c))c=null;if(c)used.add(c);
        const o=effs.map(e=>e[g.id]).find(e=>eq(e,{t,c}));wk[g.id]=o?clone(o):{t,c,ts:now}}
      out.w[wid]=wk;out.at[wid]=now}
    this.put(path,out);return {ok:1,kept}}
  async upload(u,req){const L=this.col('leagues');if(!u.owner&&!Object.values(L).some(l=>l.commish===u.uid))throw new Bad('Only commissioners can upload photos.',403);
    const type=(req.headers.get('content-type')||'').split(';')[0];if(!['image/png','image/jpeg','image/webp','image/gif','image/svg+xml'].includes(type))throw new Bad('Use a PNG, JPG, WebP, GIF or SVG image.');
    const b=await req.arrayBuffer();if(!b.byteLength||b.byteLength>1.9e6)throw new Bad('Use an image under 1.9 MB.');const id=rand(16);this.q('INSERT INTO blobs VALUES(?,?,?)',id,type,b);return json({id})}

  /* ---- runs by itself ---- */
  async tick(){if(!this.owner)return;for(const f of ['scores','backfill','refresh','playoff','slate','hourly','nudges'])try{await this[f]()}catch(e){console.error(f,e)}await this.arm()}
  /* While a game is on, check ESPN every 30 seconds. Otherwise sleep until the next kickoff. */
  async alarm(){try{await this.scores(true)}catch(e){console.error('live',e)}await this.arm()}
  onNow(g){const k=Date.parse(g.kick||'');return !g.winner&&g.status!=='off'&&k<=Date.now()&&Date.now()-k<8*HOUR}
  liveNow(){return Object.values(this.col('weeks')).some(w=>(w.games||[]).some(g=>this.onNow(g)))}
  async arm(){const now=Date.now();if(this.liveNow())return this.ctx.storage.setAlarm(now+3e4);
    const next=Object.values(this.col('weeks')).flatMap(w=>w.games||[]).filter(g=>!g.winner&&g.kick).map(g=>Date.parse(g.kick)).filter(k=>k>now).sort((a,b)=>a-b)[0];if(next)await this.ctx.storage.setAlarm(next+2e4)}
  async pull(days){let ev=[];for(const d of days)try{ev=ev.concat(await scoreboard(d))}catch(e){console.error('espn',d,e.message)}return ev}
  put2(id,fn){const w=this.docs.get('weeks/'+id);if(!w)return 0;let n=0;const games=(w.games||[]).map(g=>{const x=fn(g);if(x)n++;return x||g});if(n)this.putScore(id,{...w,games});return n}
  async scores(live){
    const now=Date.now(),due=[];for(const [id,w] of Object.entries(this.col('weeks')))for(const g of w.games||[]){const k=Date.parse(g.kick||'');if(!(k<=now&&now-k<7*DAY)||(g.winner&&!needsFill(g)))continue;if(!live||this.onNow(g))due.push([id,g])}
    if(!due.length)return 0;const ev=await this.pull([...new Set(due.map(([,g])=>etDay(Date.parse(g.kick))))].slice(0,8));
    let n=0;for(const id of new Set(due.map(x=>x[0])))n+=this.put2(id,g=>g.kick&&Date.parse(g.kick)<=now?applyScore(g,ev):null);return n}
  /* Finished games whose score was never saved (their winner came from the sheet). A few days at a time. */
  async backfill(){
    const now=Date.now(),t=JSON.parse(this.kv('fill')||'{}'),want={};
    for(const [id,w] of Object.entries(this.col('weeks')))for(const g of w.games||[])if(needsFill(g)&&g.kick&&now-Date.parse(g.kick)>=7*DAY){const d=etDay(Date.parse(g.kick));if((t[d]||0)<3)(want[d]=want[d]||new Set()).add(id)}
    const days=Object.keys(want).sort().reverse().slice(0,4);if(!days.length)return;
    for(const d of days){const off=[0,-1,1][t[d]||0];t[d]=(t[d]||0)+1;this.kv('fill',JSON.stringify(t));const at=Date.parse(`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6)}T17:00:00Z`)+off*DAY;const ev=await this.pull([etDay(at)]);for(const id of want[d])this.put2(id,g=>applyScore(g,ev))}}
  /* Upcoming games: keep kickoff, TV and the line right. Playoff games get their kickoff here too. */
  async refresh(force){
    const p=this.ct(),k=p.day+p.hour,now=Date.now();if(!force&&this.kv('refHour')===k)return;this.kv('refHour',k);
    const y=+this.season()+1,win={r1:[`${y-1}-12-14`,9],qf:[`${y-1}-12-29`,6],sf:[`${y}-01-06`,11],nc:[`${y}-01-15`,13]};
    for(const [id,w] of Object.entries(this.col('weeks'))){const days=new Set();for(const g of w.games||[]){if(g.winner||!g.away||!g.home||(g.kick&&this.locked(g)))continue;
        if(g.kick){if(Date.parse(g.kick)-now<9*DAY)days.add(etDay(Date.parse(g.kick)))}else if(w.kind==='cfp'&&win[w.round]){const [d,n]=win[w.round];for(let i=0;i<n;i++)days.add(etDay(Date.parse(d+'T17:00:00Z')+i*DAY))}}
      if(!days.size)continue;const ev=await this.pull([...days]);const cur=this.docs.get('weeks/'+id);let ch=0;const games=(cur.games||[]).map(g=>{if(g.winner||(g.kick&&this.locked(g)))return g;const x=details(g,ev);if(x)ch++;return x||g});if(ch)this.put('weeks/'+id,{...cur,games})}}
  season(){const c=this.docs.get('meta/config')||{};if(c.season)return c.season;const d=new Date();return d.getMonth()<3?d.getFullYear()-1:d.getFullYear()}
  /* Builds each playoff round as soon as the round before it is final. */
  async playoff(){
    const S=this.state(),c=S.cfg;if((c.cfpSeeds||[]).filter(Boolean).length<12)return;const B=bracketGames(S);
    for(const r of CFP){const w=S.weeks[r.id];if(w&&(w.games||[]).length){if(!wkDone(w))return;continue}
      const m=B[r.round];if(m.some(x=>!x.away||!x.home))return;const sd=t=>{const i=c.cfpSeeds.findIndex(x=>norm(x)===norm(t));return i<0?'':String(i+1)};
      this.put('weeks/'+r.id,{n:r.n,label:r.label,kind:'cfp',round:r.round,games:m.map((x,i)=>({id:'g'+(i+1),away:x.away,home:x.home,ar:sd(x.away),hr:sd(x.home),kick:null,winner:null,tag:r.tag}))});
      this.put('meta/config',{...this.docs.get('meta/config'),currentWeek:r.id});return this.refresh(true)}
    const champ=B.nc[0].g.winner;if(champ&&!c.nattyWinner)this.put('meta/config',{...this.docs.get('meta/config'),nattyWinner:champ})}
  ct(){const p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hourCycle:'h23',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit'}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);p.hour=p.hour==='24'?'00':p.hour;return p}
  /* Mondays: find next week's best games. If nobody has chosen by Tuesday at 6pm Central, the top 10 go up. */
  async slate(){
    const p=this.ct(),day=p.year+p.month+p.day,mo=+p.month,h=+p.hour;
    const late=(p.weekday==='Tue'&&h>=18)||p.weekday==='Wed'||p.weekday==='Thu';
    if(late){for(const [id,sl] of Object.entries(this.col('slate')))if(sl.auto&&!(this.docs.get('weeks/'+id)?.games||[]).length&&Date.now()-Date.parse(sl.at)<5*DAY)this.publish(id,sl);return}
    if(p.weekday!=='Mon'||h<9||this.kv('slate')===day||mo<8)return;
    const S=this.state(),reg=weekList(S).filter(w=>/^w\d+$/.test(w.id)&&w.kind!=='cfp'&&(w.games||[]).length);const last=reg[reg.length-1];
    if(last&&!last.games.every(g=>this.locked(g))){this.kv('slate',day);return}
    const ev=await this.pull([1,2,3,4,5,6,7].map(d=>etDay(Date.now()+d*DAY)));this.kv('slate',day);if(!ev.length)return;
    if(last&&last.kind==='conf'){const {list}=candidates(ev),c=list.find(x=>/^army$/i.test(x.away)&&/^navy$/i.test(x.home)||/^navy$/i.test(x.away)&&/^army$/i.test(x.home));
      if(c&&!S.weeks.wan){const {pre,...g}=c;this.put('weeks/wan',{n:last.n+.5,label:'Army vs Navy',kind:'special',pts:5,noPerfect:true,games:[{...g,id:'g1',winner:null,tag:'Rivalry'}]});this.live('wan')}return}
    const n=last?Math.round(last.n)+1:1;if(n>15)return;const {list,ranked}=candidates(ev);if(!list.length)return;const conf=mo===12;const id='w'+String(n).padStart(2,'0');
    this.put('slate/'+id,{label:conf?'Conference Championships':'Week '+n,n,kind:conf?'conf':'reg',auto:1,at:new Date().toISOString(),note:`${ranked} games this week have a ranked team. The 10 biggest are already checked.`,cands:list})}
  publish(id,sl){const c=(sl.cands||[]).filter(x=>x.pre).sort((a,b)=>(a.kick||'').localeCompare(b.kick||''));if(!c.length||c.some(x=>x.kick&&Date.parse(x.kick)<Date.now()))return;
    this.put('weeks/'+id,{n:sl.n,label:sl.label,kind:sl.kind||'reg',games:c.map(({pre,...g},i)=>({...g,id:'g'+(i+1),winner:null}))});this.live(id)}
  live(id){const c=this.docs.get('meta/config')||{},cur=this.docs.get('weeks/'+c.currentWeek);if(!cur||wkDone(cur))this.put('meta/config',{...c,currentWeek:id})}

  /* ---- alerts ---- */
  async keys(){const k=this.kv('push');if(k)return JSON.parse(k);const n=await newKeys();const again=this.kv('push');if(again)return JSON.parse(again);this.kv('push',JSON.stringify(n));return n}
  async nudges(){
    const subs=this.q('SELECT endpoint,uid FROM push');const S=this.state(),w=currentWeek(S);if(!w)return;const now=Date.now(),h=+this.ct().hour,day=h>=9&&h<22;const once=k=>{if(this.kv('n:'+k))return false;this.kv('n:'+k,1);return true};
    const say=async(fn)=>{for(const uid of new Set(subs.map(x=>x.uid))){const m=fn(uid,Object.entries(S.members[uid]?.leagues||{}).filter(([l])=>S.leagues[l]));if(!m)continue;this.kv('msg:'+uid,JSON.stringify(m));
        for(const x of subs.filter(x=>x.uid===uid))try{const c=await ping(await this.keys(),x.endpoint,this.kv('origin')||'https://workers.dev');if(c===404||c===410)this.q('DELETE FROM push WHERE endpoint=?',x.endpoint)}catch(e){console.error('push',e.message)}}};
    const open=(w.games||[]).filter(g=>g.kick&&!this.locked(g)).sort((a,b)=>a.kick.localeCompare(b.kick));
    if(open.length){const left=Date.parse(open[0].kick)-now;
      if(left<3*HOUR&&once('soon:'+w.id+':'+etDay(Date.parse(open[0].kick))))await say((uid,ls)=>{const need=Math.max(0,...ls.map(([l,m])=>{const pk=pickFor(S,l,m.pid,w.id);return open.filter(g=>!(pk[g.id]?.t&&(noConf(w)||pk[g.id].c))).length}));
          return need?{title:need===1?'You have 1 pick left':`You have ${need} picks left`,body:`${open[0].away} at ${open[0].home} locks in ${gap(left)}.`,go:'#picks'}:null});
      else if(day&&left>3*HOUR&&open.length===w.games.length&&once('new:'+w.id))await say(()=>({title:`${w.label} is up`,body:`${w.games.length===1?'One game':w.games.length+' games'} to pick. The first one is ${open[0].away} at ${open[0].home}.`,go:'#picks'}))}
    const done=weekList(S).filter(x=>wkDone(x)).slice(-1)[0];if(!done||!day)return;const last=Math.max(...done.games.map(g=>Date.parse(g.kick||0)||0));
    if(once('done:'+done.id)&&now-last<3*DAY)await say((uid,ls)=>{if(!ls.length)return null;const [l,m]=ls[0],all=roster(S,l).map(r=>wkScore(S,l,r.pid,done).net),me=wkScore(S,l,m.pid,done);const wk=1+all.filter(x=>x>me.net).length,row=standings(S,l).find(r=>r.pid===m.pid);
      return {title:wk===1?`You won ${done.label}`:`You finished ${nth(wk)} in ${done.label}`,body:`${me.cor} of ${me.n} right for ${me.net} points.${row?` You’re ${nth(row.rank)} overall.`:''}`,go:'#home'}})}

  /* ---- new season: save this one, then clear the board ---- */
  newSeason(b){
    const S=this.state(),y=+this.season();if(+b.year!==y+1)throw new Bad(`Type ${y+1} to confirm.`);if(!(S.weeks.w19?.games||[])[0]?.winner)throw new Bad('The title game isn’t final yet. Start the new season after it is.',409);
    const cfg=S.cfg,leagues={};for(const id of Object.keys(S.leagues))leagues[id]={name:S.leagues[id].name,standings:standings(S,id).map(r=>({rank:r.rank,name:r.p.name,team:r.p.team||'',total:r.total,acc:Math.round(r.acc*1000)/10,perf:r.perf,potw:r.potw}))};
    this.ctx.storage.transactionSync(()=>{
      this.kv('season:'+y,JSON.stringify(Object.fromEntries([...this.docs].filter(([p])=>!p.startsWith('chat/')))));
      this.put('seasons/'+y,{year:y,closedAt:new Date().toISOString(),heisman:cfg.heismanWinner||'',natty:cfg.nattyWinner||'',leagues});
      for(const p of [...this.docs.keys()])if(/^(weeks|slate|picks)\//.test(p)||/^leagues\/[^/]+\/(archive|proxy)\//.test(p)||p==='meta/sync')this.del(p);
      const sh=this.docs.get('meta/sheet');if(sh)this.put('meta/sheet',{...sh,on:false});
      for(const [p,d] of [...this.docs]){if(/^leagues\/[^/]+\/players\//.test(p))this.put(p,{...d,heisman:'',natty:'',potwBase:0,penalties:[],paid:false});
        else if(/^leagues\/[^/]+$/.test(p))this.put(p,{...d,paidMap:{},pen:{},potw:{},paidOut:{},status:'active',startWeek:'w01',potwAutoFrom:1,note:null});
        else if(p.startsWith('members/'))this.put(p,{...d,leagues:Object.fromEntries(Object.entries(d.leagues||{}).map(([l,e])=>{const {fut,agreedAt,sig,paid,...x}=e;if(x.self){x.heisman='';x.natty=''}return [l,x]}))})}
      this.put('meta/config',{...cfg,season:y+1,cfpSeeds:[],heismanWinner:'',nattyWinner:'',currentWeek:''});
      this.q("DELETE FROM kv WHERE k LIKE 'n:%' OR k LIKE 'msg:%' OR k IN ('fill','slate','refHour')")});
    return {ok:1}}
  async hourly(){const p=this.ct(),k=p.day+p.hour;if(+p.hour<8||this.kv('syncHour')===k)return;this.kv('syncHour',k);await this.sync(false)}
  async sync(manual){
    const link=this.docs.get('meta/sheet')||{};if(!link.on||!link.id)return {off:1};if(!keyOf(this.env))return {error:'Add the Google key first.'};
    if(this.syncing)return {busy:1};if(!manual&&this.lastSync&&Date.now()-this.lastSync<100e3)return {ok:1,changes:0};this.syncing=true;this.lastSync=Date.now();
    try{
      const head=this.state();const jobs=Object.entries(SHEET.tabs).filter(([w])=>head.weeks[w]).map(([wid,tab])=>({wid,tab}));const cfpW=Object.keys(SHEET.cfpRows).filter(w=>head.weeks[w]);
      const reads=jobs.map(j=>qt(j.tab)+'!A1:BJ16');if(cfpW.length)reads.push(qt(SHEET.cfp)+'!A1:BJ13');reads.push("'Leaderboard'!A1:I40","'Player_Profiles'!A2:GH10");
      const vals=await readRanges(this.env,link.id,reads);
      const S=this.state();useState(S);const doc=this.docs.get('meta/sync')||{};const snap=clone((doc.sheet||'1vpPtmMCeKLaGjPMgAWvC5WUvdvKOcJgli4cw_qWmdIo')===link.id?doc.snap||{}:{});snap.res=snap.res||{};snap.picks=snap.picks||{};snap.pen=snap.pen||{};
      const ch={cells:[],weeks:{},arch:{},proxy:{},players:{},log:[]};
      jobs.forEach((j,k)=>{const V=vals[k];let last=2;for(let r=3;r<=V.length;r++){if(/total|correct/i.test(cellv(V,r,0)))break;last=r}const rows=[];for(let r=3;r<=last;r++)rows.push(r);syncRows(j.wid,j.tab,V,rows,false,snap,ch)});
      if(cfpW.length)cfpW.forEach(id=>syncRows(id,SHEET.cfp,vals[jobs.length],SHEET.cfpRows[id],true,snap,ch));
      syncPen(vals[vals.length-2],snap,ch);syncPotw(vals[vals.length-1],ch);
      const P='leagues/'+SHEET.lid+'/';
      this.ctx.storage.transactionSync(()=>{for(const [w,x] of Object.entries(ch.weeks))this.put('weeks/'+w,x);for(const [w,x] of Object.entries(ch.arch))this.put(P+'archive/'+w,{picks:x});for(const [k,x] of Object.entries(ch.proxy))this.put(P+'proxy/'+k,x);for(const [k,x] of Object.entries(ch.players))this.put(P+'players/'+k,x)});
      if(ch.cells.length)await writeCells(this.env,link.id,ch.cells);
      const at=new Date().toISOString();this.put('meta/sync',{sheet:link.id,snap,at,log:ch.log.map(t=>({t,at})).concat(doc.log||[]).slice(0,40)});return {ok:1,changes:ch.log.length}
    }catch(e){return {error:e.message}}finally{this.syncing=false}}
}
