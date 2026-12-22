import {norm,favSide,spreadOf,weekList,LD,roster,pickFor,fixedPts,noConf,isLate,wkScore,potwOf,standings,CFP,bracketGames as bracketOf,wkDone,currentWeek,prevN as prevOf} from './scoring.js';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TEAMS={};
`Air Force:AF:#003087::#8a8d8f|Alabama:ALA:#9e1b32::#ffffff|Arizona:ARIZ:#0c234b::#ab0520|Arizona State:ASU:#8c1d40::#ffc627|Arkansas:ARK:#9d2235::#ffffff|Army:ARMY:#d4bf91:#111:#000000|Auburn:AUB:#0c2340::#e87722|BYU:BYU:#002e5d::#ffffff|Ball State:BALL:#ba0c2f::#ffffff|Baylor:BAY:#154734::#ffb81c|Boise State:BSU:#0033a0::#d64309|Boston College:BC:#98002e::#bc9b6a|Buffalo:BUFF:#005bbb::#ffffff|Cal:CAL:#003262::#fdb515|Cincinnati:CIN:#e00122::#000000|Clemson:CLEM:#f56600::#522d80|Colorado:COLO:#cfb87c:#111:#000000|Colorado State:CSU:#1e4d2b::#c8c372|Duke:DUKE:#003087::#ffffff|Eastern Michigan:EMU:#046a38::#ffffff|Florida:FLA:#0021a5::#fa4616|Florida State:FSU:#782f40::#ceb888|Fresno State:FRES:#db0032::#002e6d|Georgia:UGA:#ba0c2f::#000000|Georgia Southern:GASO:#041e42::#a3aaae|Georgia Tech:GT:#b3a369:#111:#003057|Hawaii:HAW:#024731::#ffffff|Houston:HOU:#c8102e::#ffffff|Illinois:ILL:#e84a27::#13294b|Indiana:IU:#990000::#ffffff|Iowa:IOWA:#ffcd00:#111:#000000|Iowa State:ISU:#c8102e::#f1be48|Jacksonville State:JVST:#cc0000::#ffffff|James Madison:JMU:#450084::#cbb677|Kansas:KU:#0051ba::#e8000d|Kansas State:KSU:#512888::#ffffff|Kentucky:UK:#0033a0::#ffffff|LSU:LSU:#461d7c::#fdd023|Liberty:LIB:#0a254e::#c8102e|Louisiana Tech:LT:#002f8b::#e31b23|Louisville:LOU:#ad0000::#000000|Marshall:MRSH:#00b140::#ffffff|Maryland:MD:#e03a3e::#ffd520|Memphis:MEM:#003087::#898d8d|Miami:MIA:#005030::#f47321|Michigan:MICH:#00274c::#ffcb05|Michigan State:MSU:#18453b::#ffffff|Minnesota:MINN:#7a0019::#ffcc33|Mississippi State:MSST:#660000::#ffffff|Missouri:MIZ:#f1b82d:#111:#000000|NC State:NCST:#cc0000::#ffffff|NDSU:NDSU:#0a5640::#ffc72a|North Dakota State:NDSU:#0a5640::#ffc72a|Navy:NAVY:#00205b::#c5b783|Nebraska:NEB:#e41c38::#ffffff|New Mexico:UNM:#ba0c2f::#a7a8aa|New Mexico State:NMSU:#861f41::#ffffff|North Carolina:UNC:#7bafd4:#13294b:#13294b|Northwestern:NU:#4e2a84::#ffffff|Notre Dame:ND:#0c2340::#c99700|Ohio State:OSU:#bb0000::#a7b1b7|Oklahoma:OU:#841617::#fdf9d8|Oklahoma State:OKST:#ff7300::#000000|Ole Miss:MISS:#ce1126::#14213d|Oregon:ORE:#154733::#fee123|Oregon State:ORST:#dc4405::#000000|Penn State:PSU:#041e42::#ffffff|Pitt:PITT:#003594::#ffb81c|Purdue:PUR:#ceb888:#111:#000000|Rutgers:RUTG:#cc0033::#5f6a72|SMU:SMU:#0033a0::#c8102e|Sacramento State:SAC:#043927::#c4b581|San Diego State:SDSU:#a6192e::#000000|San Jose State:SJSU:#0055a2::#e5a823|South Carolina:SC:#73000a::#000000|Stanford:STAN:#8c1515::#ffffff|Syracuse:SYR:#f76900::#002d72|TCU:TCU:#4d1979::#a3a9ac|Tennessee:TENN:#ff8200::#ffffff|Texas:TEX:#bf5700::#ffffff|Texas A&M:TAMU:#500000::#ffffff|Texas Tech:TTU:#cc0000::#000000|Toledo:TOL:#002855::#ffce00|Tulane:TULN:#006747::#418fde|UCF:UCF:#ba9b37:#111:#000000|UCLA:UCLA:#2d68c4::#f2a900|UNLV:UNLV:#cf0a2c::#8a8d8f|UNT:UNT:#00853e::#000000|USC:USC:#990000::#ffcc00|UTSA:UTSA:#0c2340::#f15a22|Utah:UTAH:#cc0000::#ffffff|Vanderbilt:VAN:#866d4b::#000000|Virginia:UVA:#232d4b::#f84c1e|Virginia Tech:VT:#630031::#cf4420|Wake Forest:WAKE:#9e7e38::#000000|Washington:WASH:#4b2e83::#b7a57a|Washington State:WSU:#981e32::#5e6a71|West Virginia:WVU:#002855::#eaaa00|Western Michigan:WMU:#6c4023::#b5a167|Wisconsin:WIS:#c5050c::#ffffff`.split('|').forEach(s=>{const [n,a,c,t,s2]=s.split(':');TEAMS[n.toLowerCase()]={a,c,t:t||'#fff',s:s2||'#ffffff'}});
function ti(n){const k=norm(n);const t=TEAMS[k]||TEAMS[String(n||'').toLowerCase()];if(t)return t;
  const w=String(n||'?').replace(/^#\d+\s*/,'').split(/\s+/).filter(Boolean);const a=(w.length>1?w.map(x=>x[0]).join(''):(w[0]||'?').slice(0,4)).toUpperCase().slice(0,4);
  let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;return {a,c:`hsl(${h%360} 45% 32%)`,t:'#fff',s:'#ffffff'}}
const logoId=n=>S.logos&&S.logos[norm(n)];
function logo(n,cls=''){const id=logoId(n);if(id&&/^[\w.-]+$/.test(id)){const m=logoMeta(id);cls+=' '+((m&&m.tone)||'')}if(id&&/^[\w.-]+$/.test(id))return `<img class="lgo ${cls}" src="/_blob/${esc(id)}" alt="" loading="lazy">`;const t=ti(n);return `<span class="tm ${cls}" style="--tc:${t.c};--tt:${t.t}" aria-hidden="true">${esc(t.a)}</span>`}
const abbr=n=>ti(n).a;
const HELMETS={'texas tech':['#16171a','#cc0000'],'texas':['#ffffff','#b9bec6'],'ohio state':['#b5bcc3','#9aa1a8'],'penn state':['#ffffff','#b9bec6'],'notre dame':['#c9a447','#0c2340'],'lsu':['#fdd023','#f4f4f4'],'iowa':['#16171a','#ffcd00'],'colorado':['#16171a','#cfb87c'],'purdue':['#ceb888','#16171a'],'ucla':['#f2a900','#2d68c4'],'nebraska':['#ffffff','#b9bec6'],'wisconsin':['#ffffff','#b9bec6'],'miami':['#ffffff','#b9bec6'],'florida state':['#c9a86a','#782f40'],'michigan':['#00274c','#00274c'],'tennessee':['#ffffff','#b9bec6'],'alabama':['#9e1b32','#b9bec6'],'georgia':['#ba0c2f','#16171a']};
function hcol(n){const k=norm(n);const o=S.helmets&&S.helmets[k];const d=HELMETS[k];const t=ti(n);
  const dflt=[t.c,(t.s||'').toLowerCase()==='#ffffff'?'#b9bec6':t.s];const b=d||dflt;return {s:(o&&o.s)||b[0],f:(o&&o.f)||b[1]}}
const hex2rgb=h=>{h=String(h||'#888').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255]};
const cdist=(a,b)=>Math.sqrt((a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11)*1.7;
const LM={};let lmTick;
function logoMeta(id){
  if(LM[id])return LM[id]==='p'?null:LM[id];LM[id]='p';
  const img=new Image();img.onload=()=>{try{
    let nw=img.naturalWidth||400,nh=img.naturalHeight||400;const k=600/Math.max(nw,nh);nw=Math.round(nw*k);nh=Math.round(nh*k);
    const c=document.createElement('canvas');c.width=nw;c.height=nh;const x=c.getContext('2d');x.drawImage(img,0,0,nw,nh);
    const d=x.getImageData(0,0,nw,nh).data;let x0=nw,y0=nh,x1=-1,y1=-1;const smp=[];
    for(let y=0;y<nh;y++)for(let q=0;q<nw;q++){const i=(y*nw+q)*4;if(d[i+3]>24){if(q<x0)x0=q;if(q>x1)x1=q;if(y<y0)y0=y;if(y>y1)y1=y;if(d[i+3]>160&&((q+y*3)%5===0))smp.push([d[i],d[i+1],d[i+2]])}}
    if(x1<0){LM[id]={url:'/_blob/'+id,a:1,fx:0,fy:0,fw:1,fh:1,smp:[]};return}
    const bw=x1-x0+1,bh=y1-y0+1;const step=Math.max(1,Math.floor(smp.length/1500));
    const sm=smp.filter((_,i)=>i%step===0);const lum=p=>(.2126*p[0]+.7152*p[1]+.0722*p[2])/255;
    const dkF=sm.length?sm.filter(p=>lum(p)<.3).length/sm.length:0,ltF=sm.length?sm.filter(p=>lum(p)>.82).length/sm.length:0;
    LM[id]={url:'/_blob/'+id,a:bw/bh,fx:x0/nw,fy:y0/nh,fw:bw/nw,fh:bh/nh,smp:sm,tone:dkF>.45?'dk':dkF>.25?'md':ltF>.55?'lt':''};
  }catch(_){LM[id]={url:'/_blob/'+id,a:1,fx:0,fy:0,fw:1,fh:1,smp:[]}}
  clearTimeout(lmTick);lmTick=setTimeout(()=>{if(!(view()==='commish'&&S.ui.formDirty)&&!document.querySelector('input:focus,select:focus,textarea:focus')){S.ui.keepScroll=true;render()}},120)};
  img.onerror=()=>{LM[id]={url:'/_blob/'+id,a:1,fx:0,fy:0,fw:1,fh:1,smp:[]}};img.src='/_blob/'+id;return null;
}
function decalFor(n,hc){
  const id=logoId(n);const t=ti(n);const o=(S.helmets&&S.helmets[norm(n)])||{};const z=+o.z||1;
  const fit=a=>{let w=29*Math.sqrt(a),h=29/Math.sqrt(a);const sc=Math.min(1,44/w,30/h);w*=sc*z;h*=sc*z;return {w,h:h*1021/813}};
  if(!(id&&/^[\w.-]+$/.test(id))){const f=fit(1.6);return `<span class="dcw" style="width:${f.w.toFixed(2)}%;height:${f.h.toFixed(2)}%"><span class="dc dct" style="color:${t.t==='#111'?'#111':(hc.s.toLowerCase()===t.c.toLowerCase()?t.s:t.c)}">${esc(t.a)}</span></span>`}
  const m=logoMeta(id);if(!m)return `<span class="dcw" style="width:30%;height:37%;visibility:hidden"></span>`;
  const f=fit(m.a);const sh=hex2rgb(hc.s);
  const near=m.smp.length?m.smp.filter(p=>cdist(p,sh)<70).length/m.smp.length:0;
  let ol=o.o==='on'||(o.o!=='off'&&near>0.32);let oc='';
  if(ol){const avg=m.smp.reduce((a,p)=>[a[0]+p[0],a[1]+p[1],a[2]+p[2]],[0,0,0]).map(v=>v/Math.max(1,m.smp.length));
    const cands=[o.oc,hc.f,'#ffffff','#111214',t.s,t.c].filter(Boolean);let best=-1;
    for(const cnd of cands){const r=hex2rgb(cnd);const sc=Math.min(cdist(r,sh),cdist(r,avg)*0.8)+(cnd===o.oc?500:0);if(sc>best){best=sc;oc=cnd}}}
  return `<span class="dcw" style="width:${f.w.toFixed(2)}%;height:${f.h.toFixed(2)}%"><img class="dc ${ol?'ol':''}" style="${ol?'--oc:'+oc+';':''}width:${(100/m.fw).toFixed(3)}%;height:${(100/m.fh).toFixed(3)}%;left:${(-m.fx/m.fw*100).toFixed(3)}%;top:${(-m.fy/m.fh*100).toFixed(3)}%" src="${esc(m.url)}" alt="" decoding="async"></span>`;
}
function helmet(n,uid,flip){
  const hc=hcol(n);
  return `<span class="hel ${flip?'fl':''}" style="--tc:${hc.s};--fc:${hc.f}" role="img" aria-label="${esc(n)} helmet"><img class="h0" src="helmet.png" alt=""><span class="h1"></span><span class="h4"></span><span class="dl">${decalFor(n,hc)}</span><img class="h3" src="helmet-shade.png" alt=""><img class="h5" src="helmet-spec.png" alt=""></span>`}
/* conferences */
const CONFS={sec:{n:'SEC',s:'SEC',c:'#004b8d'},b10:{n:'Big Ten',s:'B1G',c:'#0088ce'},b12:{n:'Big 12',s:'BIG 12',c:'#c8102e'},acc:{n:'ACC',s:'ACC',c:'#013ca6'},p12:{n:'Pac-12',s:'PAC-12',c:'#1d4f91'},mw:{n:'Mountain West',s:'MW',c:'#4e5b73'},aac:{n:'American',s:'AAC',c:'#c8102e'},cusa:{n:'Conference USA',s:'C-USA',c:'#002d72'},sbc:{n:'Sun Belt',s:'SUN BELT',c:'#f2a900'},mac:{n:'MAC',s:'MAC',c:'#005a2b'}};
const TCONF={};
`sec:Alabama,Arkansas,Auburn,Florida,Georgia,Kentucky,LSU,Ole Miss,Mississippi State,Missouri,Oklahoma,South Carolina,Tennessee,Texas,Texas A&M,Vanderbilt|b10:Illinois,Indiana,Iowa,Maryland,Michigan,Michigan State,Minnesota,Nebraska,Northwestern,Ohio State,Oregon,Penn State,Purdue,Rutgers,UCLA,USC,Washington,Wisconsin|b12:Arizona,Arizona State,Baylor,BYU,Cincinnati,Colorado,Houston,Iowa State,Kansas,Kansas State,Oklahoma State,TCU,Texas Tech,UCF,Utah,West Virginia|acc:Boston College,Cal,Clemson,Duke,Florida State,Georgia Tech,Louisville,Miami,NC State,North Carolina,Pitt,SMU,Stanford,Syracuse,Virginia,Virginia Tech,Wake Forest|p12:Boise State,Colorado State,Fresno State,Oregon State,San Diego State,Texas State,Utah State,Washington State|mw:Air Force,Hawaii,Nevada,New Mexico,San Jose State,UNLV,Wyoming,NDSU,North Dakota State,UTEP,Northern Illinois|aac:Army,Charlotte,East Carolina,FAU,Memphis,Navy,North Texas,UNT,Rice,South Florida,Temple,Tulane,Tulsa,UAB,UTSA|cusa:Delaware,FIU,Jacksonville State,Kennesaw State,Liberty,Louisiana Tech,Middle Tennessee,Missouri State,New Mexico State,Sam Houston,Western Kentucky|sbc:Appalachian State,Arkansas State,Coastal Carolina,Georgia Southern,Georgia State,James Madison,Louisiana,Marshall,Old Dominion,South Alabama,Southern Miss,Troy,UL Monroe|mac:Akron,Ball State,Bowling Green,Buffalo,Central Michigan,Eastern Michigan,Kent State,Miami (OH),Ohio,Sacramento State,Toledo,UMass,Western Michigan|ind:Notre Dame,UConn`.split('|').forEach(r=>{const [k,l]=r.split(':');l.split(',').forEach(t=>TCONF[norm(t)]=k)});
const TAGCONF={big12:'b12',big10:'b10',bigten:'b10',b1g:'b10',pac12:'p12',mountainwest:'mw',mw:'mw',conferenceusa:'cusa',cusa:'cusa',sunbelt:'sbc',mac:'mac',sec:'sec',acc:'acc',american:'aac',aac:'aac'};
function gameConf(g){const k=String(g.tag||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(TAGCONF[k])return TAGCONF[k];const a=TCONF[norm(g.away)],h=TCONF[norm(g.home)];return a&&a===h&&CONFS[a]?a:null}
function confBadge(k){if(!k||!CONFS[k])return '';const id=S.logos&&S.logos['conf:'+(k||'nc')];const C=CONFS[k];
  if(id&&/^[\w.-]+$/.test(id))return `<span class="cbadge"><img src="/_blob/${esc(id)}" alt="${esc(C?C.n:'Non-conference')}"></span>`;
  return `<span class="cbadge" style="--cc:${C?C.c:'#555'}"><b class="cft">${esc(C?C.s:'NON-CONF')}</b></span>`}
const initials=n=>String(n||'?').split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
const kt=g=>g&&g.kick?new Date(g.kick):null;
const locked=g=>{const k=kt(g);return !!(k&&Date.now()>=k.getTime())||!!g.winner||g.status==='live'};
const fmtK=(g,long)=>{const k=kt(g);if(!k)return 'Time not set';return k.toLocaleString([],!long&&Math.abs(k-Date.now())>6*864e5?{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}:long?{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}:{weekday:'short',hour:'numeric',minute:'2-digit'})};
const pct=x=>Math.round(x*100)+'%';
const money=x=>'$'+(Math.round(x*100)/100).toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:2});
const until=ms=>{const m=Math.max(0,Math.round(ms/60000));const d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;const u=(n,w)=>`${n} ${w}${n===1?'':'s'}`;return d>1?u(d,'day'):d?`1 day, ${u(h,'hour')}`:h>3?u(h,'hour'):h?`${u(h,'hour')}, ${u(mm,'minute')}`:u(mm,'minute')};
const lineTxt=g=>{const f=favSide(g);const sp=spreadOf(g);if(f&&sp)return `${abbr(f==='a'?g.away:g.home)} -${sp}`;if(g.fav==='pk')return 'Even';return g.line||''};
const gStatus=g=>g.winner?'final':g.status==='off'?'off':(g.status==='live'||locked(g))?'live':'pre';
const hasScore=g=>g.as!=null&&g.as!==''&&g.hs!=null&&g.hs!=='';

const S={cfg:{},logos:{},helmets:{},weeks:{},leagues:{},L:{},members:{},picks:{},slate:{},chat:{},seasons:{},me:{uid:null,owner:false},
  ui:{lid:null,draft:null,as:null,pw:null,week:null,open:{},stAll:false,stThrough:null,ct:'week',edWeek:null,wiz:null,undo:null},db:null,user:null,assets:null,names:{},loaded:false};
try{S.ui.lid=localStorage.getItem('sickos.lid')}catch(_){}
let toastT;function toast(m){clearTimeout(toastT);let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.remove('hide');toastT=setTimeout(()=>t.classList.add('hide'),3200)}
const curWeek=()=>currentWeek(S);
const prevN=w=>prevOf(S,w);
const bracketGames=()=>bracketOf(S);
const wkTag=w=>w.kind==='cfp'?'CFP':w.kind==='conf'?'Conf':w.kind==='special'?'A/N':'Wk '+w.n;
const lastGraded=()=>weekList(S).filter(w=>(w.games||[]).some(g=>g.winner)).slice(-1)[0];
const myLeagues=()=>{const m=S.members[S.me.uid];const ids=new Set(Object.keys((m&&m.leagues)||{}));for(const [id,l] of Object.entries(S.leagues)){if(S.me.owner||l.commish===S.me.uid)ids.add(id)}return [...ids].filter(id=>S.leagues[id])};
const lid=()=>{const ls=myLeagues();if(S.ui.lid&&ls.includes(S.ui.lid))return S.ui.lid;return ls[0]||null};
const league=()=>S.leagues[lid()]||null;
const myMemb=()=>{const m=S.members[S.me.uid];return m&&m.leagues&&m.leagues[lid()]||null};
const myPid=()=>{const x=myMemb();return x&&x.pid||null};
const isCommish=()=>S.me.owner||(league()&&league().commish===S.me.uid&&!!S.me.uid);
const pl=(pid)=>roster(S,lid()).find(r=>r.pid===pid)||{name:pid,team:''};
function playerLink(pid,sub){const p=pl(pid);return `<a class="pl" href="#player-${esc(pid)}">${logo(p.team)}<span>${esc(p.name)}${sub?`<small>${esc(sub)}</small>`:''}</span></a>`}
const lpath=(l,c)=>`leagues/${l}/${c}`;

/* ---------- ticker ---------- */
/* ---------- START ---------- */
/* ---------- HOME ---------- */
/* ---------- STANDINGS ---------- */
/* ---------- PICKS ---------- */
function pickTarget(){return (isCommish()&&S.ui.as)||myPid()}
/* ---------- SCORES ---------- */
/* ---------- PLAYER ---------- */
/* ---------- BRACKET ---------- */
function vBracket(){
  const seeds=S.cfg.cfpSeeds||[];const B=bracketGames();const seedOf=t=>{const i=seeds.findIndex(s=>s&&norm(s)===norm(t));return i<0?'':i+1};
  const pts=S.cfg.cfpPoints||{};const pid=myPid();
  const myPick=(wid,gid)=>{if(!pid)return null;const p=pickFor(S,lid(),pid,wid)[gid];return p&&p.t};
  const W=1360,BW=160,BH=64;let svg='';
  const box=(x,y,m,wid,gi,big)=>{const w=big?BW+40:BW,h=big?BH+16:BH;const mp=myPick(wid,(m.g&&m.g.id)||'');
    let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#121418" stroke="#f2b705" stroke-width="${big?2.5:1.5}"/><line x1="${x}" y1="${y+h/2}" x2="${x+w}" y2="${y+h/2}" stroke="#2c2f36"/>`;
    [m.away,m.home].forEach((t,i)=>{const ry=y+i*h/2;const win=t&&m.g.winner&&norm(m.g.winner)===norm(t);const lose=t&&m.g.winner&&!win;const sc=i?m.g.hs:m.g.as;
      if(win)s+=`<rect x="${x+1}" y="${ry+1}" width="${w-2}" height="${h/2-2}" rx="5" fill="#f2b705" opacity=".16"/>`;
      const id=t&&logoId(t);const tt=ti(t||'?');
      s+=`<text x="${x+10}" y="${ry+h/4+5}" font-family="Barlow Semi Condensed" font-weight="700" font-size="13" fill="#f2b705">${t?esc(seedOf(t)):''}</text>`;
      s+=t?(id&&/^[\w.-]+$/.test(id)?`<image href="/_blob/${esc(id)}" x="${x+26}" y="${ry+h/4-10}" width="20" height="20"/>`:`<circle cx="${x+36}" cy="${ry+h/4}" r="10" fill="${tt.c}"/><text x="${x+36}" y="${ry+h/4+3.5}" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="800" font-size="8" fill="${tt.t}">${esc(tt.a)}</text>`):'';
      s+=`<text x="${x+52}" y="${ry+h/4+5}" font-family="Inter" font-weight="${win?700:600}" font-size="${Math.min(big?15:13.5,(w-62)/(Math.max(4,(t||'TBD').length)*0.56)).toFixed(1)}" fill="${t?(lose?'#7f8792':'#fff'):'#5d636d'}">${esc(t||'Not set')}</text>`;
      if(sc!=null&&sc!=='')s+=`<text x="${x+w-10}" y="${ry+h/4+5}" text-anchor="end" font-family="Barlow Semi Condensed" font-weight="800" font-size="16" fill="${win?'#f2b705':'#9aa1ab'}">${esc(sc)}</text>`;
      else if(mp&&t&&norm(mp)===norm(t))s+=`<circle cx="${x+w-12}" cy="${ry+h/4}" r="4" fill="#19d3e6"><title>Your pick</title></circle>`;
    });return s};
  const el=(x1,y1,x2,y2)=>{const mx=(x1+x2)/2;return `<path d="M${x1} ${y1}H${mx}V${y2}H${x2}" fill="none" stroke="#f2b705" stroke-width="1.5" opacity=".85"/>`};
  const L={r1a:[10,90],r1b:[10,470],qfa:[200,150],qfb:[200,410],sfl:[390,280]},R={r1c:[W-10-BW,90],r1d:[W-10-BW,470],qfc:[W-200-BW,150],qfd:[W-200-BW,410],sfr:[W-390-BW,280]};
  const nc=[W/2-(BW+40)/2,272];
  svg+=`<rect x="${W/2-210}" y="14" width="420" height="40" rx="6" fill="#121418" stroke="#f2b705" stroke-width="2"/><text x="${W/2}" y="41" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="800" font-size="22" letter-spacing="2" fill="#f2b705">COLLEGE FOOTBALL PLAYOFF</text>`;
  // connectors
  const mid=(p,h=BH)=>p[1]+h/2,row=(p,i)=>p[1]+BH/4+i*BH/2;
  svg+=el(L.r1a[0]+BW,mid(L.r1a),L.qfa[0],row(L.qfa,0))+el(L.r1b[0]+BW,mid(L.r1b),L.qfb[0],row(L.qfb,0))+el(L.qfa[0]+BW,mid(L.qfa),L.sfl[0],row(L.sfl,0))+el(L.qfb[0]+BW,mid(L.qfb),L.sfl[0],row(L.sfl,1))+el(L.sfl[0]+BW,mid(L.sfl),nc[0],nc[1]+40);
  svg+=el(R.r1c[0],mid(R.r1c),R.qfc[0]+BW,row(R.qfc,0))+el(R.r1d[0],mid(R.r1d),R.qfd[0]+BW,row(R.qfd,0))+el(R.qfc[0],mid(R.qfc),R.sfr[0]+BW,row(R.sfr,0))+el(R.qfd[0],mid(R.qfd),R.sfr[0]+BW,row(R.sfr,1))+el(R.sfr[0],mid(R.sfr),nc[0]+BW+40,nc[1]+40);
  const lab=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Barlow Semi Condensed" font-weight="700" font-size="12" letter-spacing="1.2" fill="#9aa1ab">${t}</text>`;
  svg+=lab(10,80,'FIRST ROUND')+lab(200,140,'QUARTERFINAL')+lab(390,270,'SEMIFINAL')+lab(W-10-BW,80,'FIRST ROUND')+lab(W-200-BW,140,'QUARTERFINAL')+lab(W-390-BW,270,'SEMIFINAL');
  svg+=box(...L.r1a,B.r1[0],'w16')+box(...L.r1b,B.r1[1],'w16')+box(...R.r1c,B.r1[2],'w16')+box(...R.r1d,B.r1[3],'w16');
  svg+=box(...L.qfa,B.qf[0],'w17')+box(...L.qfb,B.qf[1],'w17')+box(...R.qfc,B.qf[2],'w17')+box(...R.qfd,B.qf[3],'w17');
  svg+=box(...L.sfl,B.sf[0],'w18')+box(...R.sfr,B.sf[1],'w18')+box(nc[0],nc[1],B.nc[0],'w19',0,true);
  // trophy
  svg+=`<g transform="translate(${W/2-26} 176)" fill="none" stroke="#f2b705" stroke-width="2.5"><path d="M10 6h32v14c0 12-7 20-16 20S10 32 10 20z" fill="rgba(242,183,5,.18)"/><path d="M10 10H2c0 10 4 14 9 15M42 10h8c0 10-4 14-9 15M26 40v12M16 60h20l-3-8H19z"/></g>`;
  svg+=`<text x="${W/2}" y="${nc[1]+108}" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="800" font-size="15" letter-spacing="2" fill="#f2b705">NATIONAL CHAMPIONSHIP</text>`;
  const champ=B.nc[0].g.winner;if(champ)svg+=`<text x="${W/2}" y="${nc[1]+136}" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="800" font-size="28" fill="#ffd84a">${esc(champ)}</text>`;
  // my cfp
  const me=pid?standings(S,lid()).find(r=>r.pid===pid):null;
  let maxP=me?me.cfp:0;if(pid){const elim=new Set();for(const c of CFP){const w=S.weeks[c.id];if(!w)continue;for(const g of w.games||[]){if(g.winner){[g.away,g.home].forEach(t=>{if(t&&norm(t)!==norm(g.winner))elim.add(norm(t))})}}}
    for(const c of CFP){const w=S.weeks[c.id];if(!w)continue;for(const g of w.games||[]){if(g.winner)continue;const t=myPick(c.id,g.id);if(t&&!elim.has(norm(t)))maxP+=+pts[c.round]||0}}}
  const tally={};roster(S,lid()).forEach(r=>{if(r.natty){const k=r.natty;tally[k]=(tally[k]||0)+1}});
  const alive=Object.entries(tally).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([t,n])=>`${t} ${n}`).join(', ');
  const nb=seeds.filter(Boolean).length===12;
  return `<section class="hero"><div><h1>${champ?esc(champ)+' won it all':nb?'The playoff bracket':'The bracket fills in after Selection Sunday'}</h1><p class="sub">${nb?'Your picks have a blue dot. ':''}Each right pick is worth ${pts.r1||0} in the first round, ${pts.qf||0} in the quarterfinals, ${pts.sf||0} in the semifinals and ${pts.nc||0} for the title.${+S.cfg.cfpBracketBonus?` Hit every one for ${+S.cfg.cfpBracketBonus} more.`:''}</p></div>${me?`<div class="stat"><b>${me.cfp}</b><span>${maxP>me.cfp?`playoff points, with ${maxP} still possible`:'playoff points so far'}</span></div>`:''}</section>
  <div class="card"><div class="bk"><svg viewBox="0 0 ${W} 600" role="img" aria-label="College Football Playoff bracket">${svg}</svg></div>${alive?`<div class="cb sub">Preseason title picks in this league: ${esc(alive)}</div>`:''}</div>`;
}

/* ---------- LEAGUE / BANK ---------- */
/* ---------- COMMISH ---------- */
const toLocal=iso=>{if(!iso)return '';const d=new Date(iso);const z=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`};
function cLogos(){
  const back='<button class="lnk" data-ct="site">Back to Site</button>';
  const teams=new Set();weekList(S).forEach(w=>(w.games||[]).forEach(g=>{teams.add(g.away);teams.add(g.home)}));Object.values(S.L).forEach(d=>Object.values(d.players).forEach(p=>p.team&&teams.add(p.team)));(S.cfg.cfpSeeds||[]).forEach(t=>t&&teams.add(t));
  const list=[...teams].filter(Boolean).map(t=>t.trim()).filter((t,i,a)=>a.findIndex(x=>norm(x)===norm(t))===i).sort();
  const have=list.filter(t=>logoId(t)).length;
  return `<div class="card"><div class="cb" style="padding-bottom:0">${back}</div><div class="ch"><div><h2>Logos and helmets</h2><div class="sub">${have} of ${list.length} uploaded. Set the shell and mask colors to match each school’s real helmet.</div></div><span style="display:flex;gap:8px;flex-wrap:wrap"><label class="btn" for="bulkDir" style="cursor:pointer">Upload a folder</label><input id="bulkDir" type="file" accept="image/*" multiple webkitdirectory class="hide"><label class="btn ghost" for="bulkLogo" style="cursor:pointer">Pick files</label><input id="bulkLogo" type="file" accept="image/*" multiple class="hide"></span></div>
  <div class="cb sub" style="font-size:13px;border-bottom:1px solid var(--line)">Works with the <b>cfb-logos</b> pack on GitHub: download it, then tap <b>Upload a folder</b> and choose its <b>images/fbs</b> folder. Every school lands on the right team automatically, including teams that aren’t on this year’s slate yet. Any file named for a school or conference works too (<b>alabama.png</b>, <b>texas_am.png</b>, <b>SEC.png</b>).</div>
  <div class="cb"><div class="cap" style="margin-bottom:10px;color:var(--mut)">Conferences, shown in the middle of a conference game</div><div class="lgrid">${Object.keys(CONFS).map(k=>`<div class="it">${confBadge(k)}<span>${esc(CONFS[k].n)}</span><label class="btn ghost" style="min-height:34px">${S.logos['conf:'+k]?'Replace':'Upload'}<input type="file" accept="image/*" class="hide" data-logo="conf:${k}"></label></div>`).join('')}</div></div>
  <div class="cap" style="padding:0 16px;color:var(--mut)">The Heisman, shown with season picks</div><div class="cb"><div class="lgrid"><div class="it">${logoId('Heisman')?heismanMark():''}<span>Heisman Trophy</span><label class="btn ghost" style="min-height:34px">${logoId('Heisman')?'Replace':'Upload'}<input type="file" accept="image/*" class="hide" data-logo="Heisman"></label></div></div></div>
  <div class="cap" style="padding:0 16px;color:var(--mut)">Teams</div><div class="cb" style="padding-bottom:0"><div class="seg" role="group" aria-label="Helmet review"><button data-hrev="0" class="${S.ui.hrev?'':'on'}">All helmets</button><button data-hrev="1" class="${S.ui.hrev?'on':''}">Not checked yet (${list.filter(t=>!((S.helmets||{})[norm(t)]||{}).ok).length})</button></div></div><div class="cb lgrid hgrid">${list.filter(t=>!S.ui.hrev||!((S.helmets||{})[norm(t)]||{}).ok).map(t=>{const hc=hcol(t);const okd=((S.helmets||{})[norm(t)]||{}).ok;return `<div class="it"><span style="width:100%;max-width:170px;display:block">${helmet(t,'pv'+norm(t).replace(/\W/g,''),false)}</span><span>${esc(t)}</span><button class="btn ${okd?'':'ghost'}" style="min-height:30px;font-size:12px" data-hok="${esc(t)}">${okd?'✓ Looks right':'Mark as right'}</button><span class="hcol"><label>Shell <input type="color" value="${esc(hc.s)}" data-hc="s" data-team="${esc(t)}"></label><label>Mask <input type="color" value="${esc(hc.f)}" data-hc="f" data-team="${esc(t)}"></label></span>${(()=>{const o=(S.helmets||{})[norm(t)]||{};return `<span class="hcol"><label style="flex:1">Size <input type="range" min="0.6" max="1.6" step="0.05" value="${esc(o.z||1)}" data-hc="z" data-team="${esc(t)}" style="flex:1;width:auto;height:auto;border:0"></label></span><span class="hcol"><label>Outline <select data-hc="o" data-team="${esc(t)}" style="min-height:30px;padding:2px 6px;font-size:13px;width:auto">${[['','Auto'],['on','On'],['off','Off']].map(([v,l])=>`<option value="${v}" ${(o.o||'')===v?'selected':''}>${l}</option>`).join('')}</select></label><label>Color <input type="color" value="${esc(o.oc||'#ffffff')}" data-hc="oc" data-team="${esc(t)}"></label></span>`})()}<label class="btn ghost" style="min-height:34px">${logoId(t)?'Replace':'Upload'}<input type="file" accept="image/*" class="hide" data-logo="${esc(t)}"></label></div>`}).join('')}</div></div>`}
/* ---------- 2027 features ---------- */
const APP_URL=location.origin+'/';
const seasonLockAt=()=>{const L=league()||{};const w=S.weeks[L.startWeek||'w01'];const k=w&&(w.games||[]).map(g=>g.kick).filter(Boolean).sort()[0];return k?Date.parse(k):null};
const gradedWeeks=()=>weekList(S).filter(w=>(w.games||[]).some(g=>g.winner));
function lastChance(){
  const pid=myPid();const w=curWeek();if(!pid||!w||!myMemb()||!myMemb().agreedAt)return '';
  const pk=pickFor(S,lid(),pid,w.id);const soon=(w.games||[]).filter(g=>!locked(g)&&g.kick&&kt(g)-Date.now()<6*3600e3&&!hasPick(w,pk[g.id]));
  if(!soon.length)return '';const first=soon.map(kt).sort((a,b)=>a-b)[0];
  return `<div class="banner lc"><span>You still have <b>${pz(soon.length,'pick')}</b> to make, and the next kickoff is in ${until(first-Date.now())}.</span><a class="btn" href="#picks">Finish my picks</a></div>`;
}
/* futures */
const heismanMark=()=>{const id=logoId('Heisman');if(!id||!/^[\w.-]+$/.test(id))return '';const u=`url(/_blob/${id})`;return `<span class="hzm" role="img" aria-label="Heisman Trophy"><i style="-webkit-mask-image:${u};mask-image:${u}"></i></span>`};
async function saveFut(){
  const lockAt=seasonLockAt();if(lockAt&&Date.now()>=lockAt){toast('Those locked at the first kickoff.');return}
  const m=S.members[S.me.uid];if(!m)return;const x=Object.assign({},m.leagues[lid()],{fut:{h:$('#fuH').value.trim(),n:$('#fuN').value.trim(),at:new Date().toISOString()}});
  try{await S.db.doc('members/'+S.me.uid).set(Object.assign({},m,{leagues:Object.assign({},m.leagues,{[lid()]:x})}));toast('Season picks saved')}catch(e){toast(e&&e.message||'That didn’t save. Try again.')}
}
/* buy-in checklist */
/* integrity */
function lateList(){const R=roster(S,lid());const out=[];
  for(const w of weekList(S))for(const r of R){const pk=pickFor(S,lid(),r.pid,w.id);for(const g of w.games||[]){const p=pk[g.id];if(isLate(p,g))out.push({w,r,g,p})}}return out}
/* slate builder */
function nextWeekGuess(){const cw=S.cfg.currentWeek||'w00';const w=S.weeks[cw];let n=(+(cw.replace(/\D/g,''))||0)+(w&&(w.games||[]).length?1:0);if(n>15)n=1;
  const k=w&&(w.games||[]).map(g=>g.kick).filter(Boolean).sort().slice(-1)[0];const base=k?new Date(Date.parse(k)+2*864e5):new Date();const d=new Date(base);while(d.getDay()!==2)d.setDate(d.getDate()+1);return {n,d:d.toISOString().slice(0,10)}}
async function espnPull(){const n=+$('#esN').value;const d0=new Date($('#esD').value+'T12:00:00');if(!n&&n!==0||isNaN(d0)){toast('Enter a week number and start date.');return}
  toast('Pulling games from ESPN…');let ev=[];
  for(let i=0;i<7;i++){const d=new Date(d0.getTime()+i*864e5).toISOString().slice(0,10).replace(/-/g,'');try{const r=await fetch('/api/espn?dates='+d);if(r.ok)ev=ev.concat((await r.json()).events||[])}catch(_){}}
  if(!ev.length){toast('ESPN has no games for that week yet.');return}
  const nm=t=>{const s2=t.location||t.shortDisplayName||'';return ({'North Texas':'UNT','Pittsburgh':'Pitt','California':'Cal','Miami (FL)':'Miami',"Hawai'i":'Hawaii','Mississippi':'Ole Miss'})[s2]||s2};
  const rk=c=>{const r=c.curatedRank&&c.curatedRank.current;return r&&r<=25?String(r):''};
  const cands=ev.map((e,i)=>{const c=e.competitions[0];const A=c.competitors.find(x=>x.homeAway==='away'),H=c.competitors.find(x=>x.homeAway==='home');
    const o=(c.odds||[])[0]||{};let fav='',spread='';const m=/^([A-Z&]+)\s+-?([\d.]+)/.exec(o.details||'');if(m){fav=m[1]===H.team.abbreviation?'h':m[1]===A.team.abbreviation?'a':'';spread=m[2]}else if(/even|pk/i.test(o.details||''))fav='pk';
    const rec=x=>((x.records||[])[0]||{}).summary||'';const tv=((c.broadcasts||[])[0]||{}).names;
    return {id:'c'+(i+1),away:nm(A.team),home:nm(H.team),ar:rk(A),hr:rk(H),kick:e.date,tv:tv?tv[0]:'',arec:rec(A),hrec:rec(H),fav,spread,tag:(c.notes||[])[0]?c.notes[0].headline||'':'',espn:e.id}});
  const ranked=cands.filter(c=>c.ar||c.hr).sort((a,b)=>Math.min(+a.ar||99,+a.hr||99)-Math.min(+b.ar||99,+b.hr||99));
  const rest=cands.filter(c=>!c.ar&&!c.hr).sort((a,b)=>(+a.spread||99)-(+b.spread||99));
  const list=ranked.concat(rest).slice(0,40);list.slice(0,10).forEach(c=>c.pre=true);
  const id='w'+String(n).padStart(2,'0');
  await write('slate/'+id,{label:n===0?'Week 0':'Week '+n,n,at:new Date().toISOString(),note:`${ranked.length} games this week have a ranked team. The 10 biggest are already checked.`,cands:list},`${list.length} games loaded`);S.ui.sw=id;S.ui.ssel=null;S.ui.open.slate=true;render()}
async function buildSlate(){
  const id=S.ui.sw;const sl=S.slate[id];const on=S.ui.ssel.on;const wk=S.weeks[id];const old=(wk&&wk.games)||[];
  const pick=(sl.cands||[]).filter(c=>on[c.id]);if(!pick.length){toast('Select at least one game.');return}
  let nx=old.reduce((m,g)=>Math.max(m,+(String(g.id).replace(/\D/g,''))||0),0);
  const games=pick.map(c=>{const ex=old.find(g=>norm(g.away)===norm(c.away)&&norm(g.home)===norm(c.home));
    const base={away:c.away,home:c.home,ar:c.ar||'',hr:c.hr||'',kick:c.kick||null,fav:c.fav||'',spread:c.spread||'',tv:c.tv||'',arec:c.arec||'',hrec:c.hrec||'',tag:c.tag||'',espn:c.espn||''};
    if(c.fav==='a'||c.fav==='h')base.line=`${abbr(c.fav==='a'?c.away:c.home)} -${c.spread||0}`;else if(c.fav==='pk')base.line='PK';
    return ex?Object.assign({},base,{id:ex.id,winner:ex.winner||null,as:ex.as??null,hs:ex.hs??null,status:ex.status||'',clock:ex.clock||'',star:!!ex.star}):Object.assign(base,{id:'g'+(++nx),winner:null,star:!!c.gameday})});
  const dropped=old.filter(g=>!games.find(x=>x.id===g.id));if(dropped.some(g=>locked(g))){toast('A dropped game already kicked off. Keep it on the slate.');return}
  games.sort((a,b)=>(a.kick||'').localeCompare(b.kick||''));
  await write('weeks/'+id,Object.assign({},wk||{n:+sl.n||+(id.replace(/\D/g,''))||0,label:sl.label||id,kind:sl.kind||'reg'},{games}),`${sl.label||id} saved with ${games.length} games`);
  if(S.cfg.currentWeek!==id&&(!S.weeks[S.cfg.currentWeek]||(S.weeks[S.cfg.currentWeek].games||[]).every(g=>g.winner)))await write('meta/config',Object.assign({},S.cfg,{currentWeek:id}),'This week is now live');
}

/* sicko badges */
const BADGES=[
 {k:'win',t:'Week Winner',d:'Top score in a week',c:'#f2b705',i:'M-9 4l-2-11 6 5 5-8 5 8 6-5-2 11z'},
 {k:'perf',t:'Perfect Week',d:'Every pick right',c:'#19d3e6',i:'M0-11l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L0 5.5l-6.5 3.4 1.3-7.2-5.3-5.1 7.3-1z'},
 {k:'potw',t:'Pick of the Week',d:'The pick that gained the most on everyone',c:'#f2b705',i:'M0-11a11 11 0 1 0 .01 0zm0 5a6 6 0 1 1-.01 0zm0 4a2 2 0 1 0 .01 0z'},
 {k:'upset',t:'Upset Sicko',d:'Right when a quarter of the league or less agreed',c:'#ff5a3c',i:'M2-12L-7 2h6l-2 10 9-14h-6z'},
 {k:'lone',t:'Lone Wolf',d:'The only one in the league who got it',c:'#b38cff',i:'M3-11a10 10 0 1 0 8 15A8 8 0 0 1 3-11z'},
 {k:'heat',t:'Heater',d:'7 straight correct picks',c:'#ff8a00',i:'M0-12c2 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-6 0 3 1 4 2 4 0-4 0-7 2-11z'},
 {k:'lock',t:'Lock of the Week',d:'Your top-points pick won in 5 different weeks',c:'#2bd47d',i:'M-6-2v-3a6 6 0 0 1 12 0v3h2v12h-16v-12zm3 0h6v-3a3 3 0 0 0-6 0z'},
 {k:'champ',t:'Sicko of the Year',d:'Won a season',c:'#f2b705',i:'M-8-10h16v4a8 8 0 0 1-16 0zm-4 1h4v3h-2a2 2 0 0 0 0 2h2v1a1 1 0 0 1-4-6zm20 0h4a1 1 0 0 1-4 6v-1h2a2 2 0 0 0 0-2h-2zM-2 3h4v4h4v3h-12v-3h4z'}];
function badgeSvg(b,mini){const id='bg'+b.k+(mini?'m':'');
  return `<svg viewBox="-30 -34 60 68" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".45" stop-color="#f2b705"/><stop offset="1" stop-color="#8a5a00"/></linearGradient></defs>
  <path d="M0-32L27-20V6C27 20 14 28 0 33-14 28-27 20-27 6V-20z" fill="url(#${id})"/><path d="M0-27L22-17V5C22 17 11 23.5 0 27.5-11 23.5-22 17-22 5V-17z" fill="#0b0b0c"/>
  <path d="M0-27L22-17V5C22 17 11 23.5 0 27.5-11 23.5-22 17-22 5V-17z" fill="none" stroke="#19d3e6" stroke-width=".8" opacity=".7"/>
  <g transform="translate(0 -1)" fill="${b.c}" fill-rule="evenodd">${`<path d="${b.i}"/>`}</g>${mini?'':`<text y="22" text-anchor="middle" font-family="Barlow Semi Condensed,sans-serif" font-weight="800" font-size="6.5" fill="#f2b705" letter-spacing=".6">SICKO</text>`}</svg>`}
function sickoBadges(pid){const M=S._m,key='bd|'+lid()+'|'+pid;if(M&&M[key])return M[key];
  const led=pickLedger(pid);const wl=gradedWeeks();let run=0,long=0;for(const x of led){if(x.ok){run++;long=Math.max(long,run)}else run=0}
  const r=standings(S,lid()).find(x=>x.pid===pid)||{};
  let locks=0;for(const w of wl){if(noConf(w))continue;const g=(w.games||[]).length;const pk=pickFor(S,lid(),pid,w.id);const top=Object.entries(pk).find(([,p])=>+p.c===g);const gm=top&&(w.games||[]).find(x=>x.id===top[0]);if(gm&&gm.winner&&norm(gm.winner)===norm(top[1].t))locks++}
  const p=pl(pid);let champ=0;for(const sz of Object.values(S.seasons||{})){const st=sz.leagues&&sz.leagues[lid()]&&sz.leagues[lid()].standings;if(st&&st[0]&&st[0].rank===1&&st[0].name===p.name)champ++}
  const n={win:wl.filter(w=>wkDone(w)&&w.games.length>1&&weekWinners(w).who.includes(pid)).length,perf:r.perf||0,potw:r.potw||0,upset:led.filter(x=>x.ok&&x.n>=4&&x.same/x.n<=.25).length,lone:led.filter(x=>x.ok&&x.n>=4&&x.same===1).length,heat:long>=7?Math.floor(long/7):0,lock:locks>=5?Math.floor(locks/5):0,champ};
  const out=BADGES.map(b=>Object.assign({n:n[b.k]||0},b));if(M)M[key]=out;return out}
/* stats */
function pickLedger(pid){const out=[];const R=roster(S,lid());
  for(const w of gradedWeeks()){const pk=pickFor(S,lid(),pid,w.id);
    for(const g of (w.games||[]).slice().sort((a,b)=>(a.kick||'').localeCompare(b.kick||''))){if(!g.winner)continue;const p=pk[g.id];if(!p||!p.t)continue;
      let k=0,n=0;for(const r of R){const q=pickFor(S,lid(),r.pid,w.id)[g.id];if(q&&q.t){n++;if(norm(q.t)===norm(p.t))k++}}
      out.push({w,g,p,ok:norm(p.t)===norm(g.winner),same:k,n,c:noConf(w)?fixedPts(S,w):(+p.c||0)})}}
  return out}
function weekWinners(w){const R=roster(S,lid());let best=-1,who=[];for(const r of R){const s=wkScore(S,lid(),r.pid,w).net;if(s>best){best=s;who=[r.pid]}else if(s===best)who.push(r.pid)}return {best,who}}
function rankChart(pid){const wl=gradedWeeks();if(wl.length<2)return '';const N=roster(S,lid()).length;
  const pts=wl.map(w=>{const r=standings(S,lid(),w.n).find(x=>x.pid===pid);return r?r.rank:N});
  const W=640,H=180,px=34,py=18;const x=i=>px+i*(W-2*px)/(wl.length-1),y=r=>py+(r-1)*(H-2*py)/Math.max(1,N-1);
  const path=pts.map((r,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(r).toFixed(1)}`).join('');
  return `<div class="card"><div class="ch"><div><h3>The climb</h3><div class="sub">${nth(pts[pts.length-1])} now. As high as ${nth(Math.min(...pts))} this season.</div></div></div><div class="cb"><svg viewBox="0 0 ${W} ${H}" class="rkc" role="img" aria-label="Rank by week">
   ${[1,Math.ceil(N/2),N].map(r=>`<line x1="${px}" x2="${W-px}" y1="${y(r)}" y2="${y(r)}" class="gl"/><text x="${px-8}" y="${y(r)+4}" text-anchor="end">${r}</text>`).join('')}
   <path d="${path}" class="ln"/>${pts.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r)}" r="${i===pts.length-1?5:3.2}" class="${i===pts.length-1?'last':''}"><title>${esc(wl[i].label)}: ${nth(r)}</title></circle>`).join('')}
   ${wl.map((w,i)=>i%Math.ceil(wl.length/9)===0||i===wl.length-1?`<text x="${x(i)}" y="${H-2}" text-anchor="middle">${esc(w.kind==='reg'?w.n:w.kind==='conf'?'Conf':w.kind==='cfp'?({r1:'R1',qf:'QF',sf:'SF',nc:'Title'})[w.round]:'A–N')}</text>`:'').join('')}</svg></div></div>`}
/* trash talk */
const RX=['🔥','😂','💀','🫡','🐐'];
function feed(){const out=[];for(const [uid,d] of Object.entries(S.chat||{}))for(const m of (d.msgs||[]))if(m.lid===lid())out.push(Object.assign({uid,key:uid+'.'+m.id},m));
  out.sort((a,b)=>(b.at||'').localeCompare(a.at||''));return out}
function rxCount(key){const o={};let mine='';for(const [uid,d] of Object.entries(S.chat||{})){const e=d.rx&&d.rx[key];if(e){o[e]=(o[e]||0)+1;if(uid===S.me.uid)mine=e}}return {o,mine}}
const ago=iso=>{const m=Math.round((Date.now()-Date.parse(iso||0))/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' hr ago':m<2880?'yesterday':Math.round(m/1440)+' days ago'};
async function chatWrite(fn){const me=S.me.uid;const cur=JSON.parse(JSON.stringify(S.chat[me]||{msgs:[],rx:{}}));cur.msgs=cur.msgs||[];cur.rx=cur.rx||{};fn(cur);cur.msgs=cur.msgs.slice(-60);
  try{await S.db.doc('chat/'+me).set(cur)}catch(_){toast('That didn’t post. Try again.')}}
/* recap */
function recapData(w){const R=roster(S,lid());const sc=R.map(r=>({r,s:wkScore(S,lid(),r.pid,w)})).sort((a,b)=>b.s.net-a.s.net);
  const now=standings(S,lid(),w.n),prev=standings(S,lid(),prevN(w));const pr={};prev.forEach(x=>pr[x.pid]=x.rank);
  const mv=now.map(x=>({x,d:(pr[x.pid]||x.rank)-x.rank})).sort((a,b)=>b.d-a.d)[0];
  let bad=null;for(const r of R){const pk=pickFor(S,lid(),r.pid,w.id);for(const g of w.games||[]){const p=pk[g.id];if(g.winner&&p&&p.t&&norm(p.t)!==norm(g.winner)&&(!bad||(+p.c||0)>bad.c))bad={r,g,c:+p.c||0,t:p.t}}}
  return {sc,pw:potwOf(S,lid(),w),mv,bad,leader:now[0],perf:sc.filter(x=>x.s.perfect)}}
/* confidence board */
/* seasons */
function seasonYear(){const k=weekList(S).map(w=>(w.games||[]).map(g=>g.kick).filter(Boolean).sort()[0]).filter(Boolean).sort()[0];return k?new Date(k).getFullYear():new Date().getFullYear()}
/* ---------- fun layer ---------- */
const LEVELS=[[0,'Walk-On'],[100,'Scout Team'],[250,'Starter'],[400,'Captain'],[550,'All-Conference'],[700,'All-American'],[900,'Heisman Sicko']];
function sickoLevel(pid){const r=standings(S,lid()).find(x=>x.pid===pid);if(!r)return null;const xp=Math.max(0,r.total)+20*sickoBadges(pid).reduce((a,b)=>a+b.n,0);
  let i=0;while(i<LEVELS.length-1&&xp>=LEVELS[i+1][0])i++;const nx=LEVELS[i+1];return {lv:i+1,name:LEVELS[i][1],xp,next:nx?nx[1]:'',need:nx?nx[0]-xp:0,pct:nx?(xp-LEVELS[i][0])/(nx[0]-LEVELS[i][0])*100:100}}
function curStreak(pid){const led=pickLedger(pid);let n=0;for(let i=led.length-1;i>=0&&led[i].ok;i--)n++;return n}
function party(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='party';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d');
  const col=['#f2b705','#fff0a0','#19d3e6','#ffffff','#ff7410'];const P=Array.from({length:140},()=>({x:innerWidth/2+(Math.random()-.5)*innerWidth*.5,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+3,c:col[Math.random()*col.length|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));
  let t=0;(function f(){x.clearRect(0,0,c.width,c.height);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-t/110);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()}if(++t<110)requestAnimationFrame(f);else c.remove()})()}
function countUp(){document.querySelectorAll('[data-cu]').forEach(el=>{const to=+el.dataset.cu;if(!to||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})}
/* ---------- render ---------- */
const view=()=>{const h=(location.hash||'#home').slice(1);if(h.startsWith('join-')){S.ui.joinHash=h.slice(5).toUpperCase();return 'start'}return h.startsWith('player-')?'player':h};
window.addEventListener('hashchange',()=>{savePicks();if(view()!=='picks'){S.ui.pwPin=false}S.ui.formDirty=false;closeMore();window.scrollTo(0,0);render()});
function closeMore(){const m=$('#moreMenu');if(m)m.remove()}
function setModal(fn){S.ui.modal=fn;$('#modal').innerHTML=fn?fn():''}

/* ---------- events ---------- */
document.addEventListener('click',async e=>{
  if(!e.target.closest('#moreMenu,#moreBtn'))closeMore();
  const t=e.target.closest('button,a,.modal,summary');if(!t)return;
  if(t.id==='moreBtn'){if($('#moreMenu')){closeMore();return}const m=document.createElement('div');m.id='moreMenu';m.className='more';m.innerHTML=`${isCommish()?'<a href="#commish">Commish</a>':''}<a href="#bracket">Playoff bracket</a><a href="#league">League, prizes and rules</a>${myPid()?`<a href="#player-${esc(myPid())}">My page and account</a>`:''}<a href="#start">All leagues</a>`;document.body.appendChild(m);return}
  if(t.id==='lgBtn'){location.hash='#start';return}
  if(t.id==='me'){if(myPid())location.hash='#player-'+myPid();else if(league()){openJoin(lid())}else location.hash='#start';return}
  if(t.dataset.golg){S.ui.lid=t.dataset.golg;try{localStorage.setItem('sickos.lid',S.ui.lid)}catch(_){}S.ui.draft=null;S.ui.as=null;location.hash='#home';render();return}
  if(t.classList.contains('wklink')&&t.dataset.week){e.preventDefault();S.ui.week=t.dataset.week;if(location.hash!=='#scores')location.hash='#scores';else render();return}
  if(t.dataset.wk){S.ui.week=t.dataset.wk;S.ui.keepScroll=true;render();return}
  if(t.dataset.ct){S.ui.ct=t.dataset.ct;S.ui.formDirty=false;if(t.dataset.sw){S.ui.sw=t.dataset.sw;S.ui.open.slate=true}if(t.dataset.ed)S.ui.edWeek=t.dataset.ed;if(t.dataset.open)S.ui.open[t.dataset.open]=true;scrollTo(0,0);render();return}
  const act=t.dataset.act;
  if(act==='noalert'){try{localStorage.setItem('pk_noalert','1')}catch(_){}S.ui.keepScroll=true;render();return}
  if(act==='stall'){S.ui.stAll=!S.ui.stAll;S.ui.keepScroll=true;render();return}
  if(act==='chatall'){S.ui.chatAll=true;S.ui.keepScroll=true;render();return}
  if(act==='review'){S.ui.rv={w:t.dataset.week,i:0};setModal(reviewModal);const top=1+roster(S,lid()).filter(r=>wkScore(S,lid(),r.pid,{id:t.dataset.week,...S.weeks[t.dataset.week]}).net>wkScore(S,lid(),myPid(),{id:t.dataset.week,...S.weeks[t.dataset.week]}).net).length;if(top<=3)party();return}
  if(act==='rvnext'||act==='rvback'){S.ui.rv.i+=act==='rvnext'?1:-1;setModal(reviewModal);return}
  if(act==='pickas'){S.ui.as=t.dataset.pid;S.ui.draft=null;S.ui.pw=(curWeek()||{}).id;S.ui.open.as=true;location.hash='#picks';return}
  if(act==='star'||act==='setwin'){const id=t.dataset.w2,w=S.weeks[id];if(!w)return;const g0=w.games.find(g=>g.id===t.dataset.gid);const games=w.games.map(g=>act==='star'?{...g,star:g.id===g0.id}:g.id!==g0.id?g:{...g,winner:t.dataset.s==='a'?g.away:g.home,status:'final'});await write('weeks/'+id,{...w,games},act==='star'?`College GameDay is at ${g0.home}`:`${t.dataset.s==='a'?g0.away:g0.home} it is. Scores are updated.`);return}
  if(act==='sethz'){const v=$('#hzSel').value;if(!v){toast('Choose the winner first.');return}await write('meta/config',{...S.cfg,heismanWinner:v},'Saved. Points are in.');return}
  if(act==='endlg'||act==='reoplg'){await write('leagues/'+lid(),{...league(),status:act==='endlg'?'complete':'active'},act==='endlg'?'Prizes are final':'The season is open again');return}
  if(act==='note'||act==='unnote'){const v=act==='note'?$('#lgNote').value.trim():'';if(act==='note'&&!v){toast('Write something first.');return}if(act==='unnote')$('#lgNote').value='';await write('leagues/'+lid(),{...league(),note:v?{t:v.slice(0,400),at:new Date().toISOString()}:null},v?'Posted to everyone’s Home page':'Taken down');return}
  if(act==='remind'){const w=curWeek(),open=w.games.filter(g=>!locked(g)).sort((a,b)=>(a.kick||'9').localeCompare(b.kick||'9'));const out=roster(S,lid()).filter(r=>{const p=pickFor(S,lid(),r.pid,w.id);return open.some(g=>!hasPick(w,p[g.id]))}).map(r=>r.name);copy(`${w.label} picks start locking ${fmtK(open[0],1)}. Still waiting on ${out.join(', ')}. ${APP_URL}#picks`,'Reminder copied. Paste it in the group chat.');return}
  if(act==='newseason'){setModal(seasonModal);return}
  if(act==='newseason2'){t.disabled=true;try{await Site.api('newseason',{year:$('#nsY').value.trim()});setModal(null);toast('New season. Clean slate.');setTimeout(()=>location.reload(),900)}catch(e){toast(e.message);t.disabled=false}return}
  if(act==='syncnow'){runSync(true);return}
  if(act==='sheeton'){const m=/\/d\/([\w-]{20,})/.exec($('#shUrl').value);if(!m){toast('Paste the full Google Sheets link.');return}SHEET.id=m[1];SHEET.on=true;await write('meta/sheet',{id:m[1],on:true},'Sheet link saved');runSync(true);return}
  if(act==='sheetoff'){SHEET.on=false;await write('meta/sheet',{id:SHEET.id,on:false},'Sheet link turned off');return}
  if(act==='closem'){S.ui.modal=null;S.ui.wiz=null;S.ui.join=null;$('#modal').innerHTML='';return}
  if(t.classList.contains('modal')){if(e.target===t){S.ui.modal=null;$('#modal').innerHTML=''}return}
  // start / wizard / join
  if(act==='wiz'){if(!S.me.uid){toast('Sign in first.');return}S.ui.wiz={step:0,code:makeCode()};setModal(wizModal);return}
  if(t.dataset.fp){S.ui.wiz.futuresPts=+t.dataset.fp;setModal(wizModal);return}
  if(act==='wizback'){S.ui.wiz.step--;setModal(wizModal);return}
  if(act==='wiznext'){const z=S.ui.wiz;
    if(z.step===0){z.name=$('#wzName').value.trim();z.rules=$('#wzRules').value.trim();if(!z.name){toast('Give the league a name.');return}}
    if(z.step===1){z.buyIn=Math.max(0,+$('#wzBuy').value||0);z.payouts=$('#wzPay').value.split(/[,\s]+/).map(Number).filter(x=>x>0);if(z.payouts.reduce((a,b)=>a+b,0)!==100){toast('The prizes need to add up to 100%.');return}}
    if(z.step<2){z.step++;setModal(wizModal);return}
    z.code=($('#wzCode').value||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(!z.code){toast('Add an invite code.');return}
    if(Object.values(S.leagues).some(l=>l.code===z.code)){toast('That code is taken. Try another.');return}
    const id=S.me.owner?'lg-'+Date.now().toString(36):S.me.uid;
    if(!S.me.owner&&S.leagues[id]){toast('You already run a league. Open it from Your leagues.');return}
    try{await S.db.doc('leagues/'+id).set({name:z.name,code:z.code,commish:S.me.uid,buyIn:z.buyIn,payouts:z.payouts,futuresPts:z.futuresPts||10,rules:z.rules||'',status:'active',startWeek:(curWeek()||{}).id||'w01',potwAutoFrom:1,createdAt:new Date().toISOString(),paidOut:{},potw:{}});
      S.ui.lid=id;try{localStorage.setItem('sickos.lid',id)}catch(_){}S.ui.wiz=null;setModal(null);toast('League created. Share code '+z.code);location.hash='#league'}
    catch(err){toast(err&&err.message||'Could not create the league.')}return}
  if(act==='join'){const code=($('#joinCode').value||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');try{await Site.unlock(code)}catch(e){toast(e.message);return}const e2=Object.entries(S.leagues).find(([,l])=>(l.code||'').toUpperCase()===code);if(!e2){toast('No league with that code.');return}openJoin(e2[0]);return}
  if(act==='joinCur'){openJoin(lid());return}
  if(t.dataset.jpid){S.ui.join.pid=t.dataset.jpid;setModal(S.ui.modal);return}
  if(act==='jback'){S.ui.join.pid=null;setModal(S.ui.modal);return}
  if(act==='jsign'){const z=S.ui.join;const lj=z.lid;if(!$('#jnOk').checked){toast('Check the box to join.');return}const sig=z.pid==='__new'?$('#jnName').value.trim():(LD(S,lj).players[z.pid]||{}).name||'';
    const m=JSON.parse(JSON.stringify(S.members[S.me.uid]||{leagues:{}}));m.leagues=m.leagues||{};const now=new Date().toISOString();
    if(z.pid==='__new'){const name=$('#jnName').value.trim();if(!name){toast('Add your name.');return}m.leagues[lj]={self:true,pid:'u-'+S.me.uid.slice(0,24).replace(/[^\w-]/g,''),name,team:$('#jnTeam').value.trim(),agreedAt:now,sig,joinedAt:now}}
    else m.leagues[lj]={pid:z.pid,agreedAt:now,sig,joinedAt:(m.leagues[lj]&&m.leagues[lj].joinedAt)||now};
    try{await S.db.doc('members/'+S.me.uid).set(m);S.ui.lid=lj;try{localStorage.setItem('sickos.lid',lj)}catch(_){}S.ui.join=null;setModal(null);toast('You’re in.');location.hash='#picks'}
    catch(err){toast(err&&err.message||'That didn’t work. Try again.')}return}
  if(act==='rmlpic'){const L=Object.assign({},league());delete L.pic;await write('leagues/'+lid(),L,'League photo removed');return}
  if(act==='savefut'){saveFut();return}
  if(act==='togvoid'){await write('meta/config',Object.assign({},S.cfg,{voidLate:S.cfg.voidLate===false}),S.cfg.voidLate===false?'Late picks now score 0':'Late picks now count');return}
  if(act==='buildslate'){buildSlate();return}
  if(act==='espnpull'){espnPull();return}
  if(act==='recap'){if(t.dataset.week)S.ui.week=t.dataset.week;setModal(recapModal);return}
  if(act==='copyrecap'){const txt=recapText();try{await navigator.clipboard.writeText(txt);toast('Recap copied')}catch(_){const ta=document.createElement('textarea');ta.value=txt;ta.className='cpy';$('#rcp').after(ta);ta.select();toast('Select all and copy')}return}
  if(act==='post'){const v=($('#chatIn').value||'').trim();if(!v)return;$('#chatIn').value='';await chatWrite(c=>c.msgs.push({id:Date.now().toString(36),lid:lid(),t:v.slice(0,280),at:new Date().toISOString()}));return}
  if(act==='delmsg'){await chatWrite(c=>{c.msgs=c.msgs.filter(m=>m.id!==t.dataset.id)});return}
  if(t.dataset.rx){if(!S.me.uid)return;const k=t.dataset.rx,e2=t.dataset.e;await chatWrite(c=>{if(c.rx[k]===e2)delete c.rx[k];else c.rx[k]=e2});return}
  if(t.dataset.hrev!=null){S.ui.hrev=t.dataset.hrev==='1';render();return}
  if(t.dataset.hok){const k=norm(t.dataset.hok);const cur=Object.assign({},S.helmets[k]||{});if(cur.ok)delete cur.ok;else cur.ok=1;try{await S.db.doc('meta/helmets').set({teams:Object.assign({},S.helmets,{[k]:cur})});toast(t.dataset.hok+(cur.ok?' marked right':' back in review'))}catch(_){toast('Could not save')}return}
  if(t.dataset.mv&&t.dataset.cg){const d=S.ui.draft;const w=S.weeks[S.ui.pw];const proxy=isCommish()&&pickTarget()!==myPid();const me=d.picks[t.dataset.cg];if(!me||!me.c)return;
    const tgt=me.c+(t.dataset.mv==='up'?1:-1);const ids=Object.keys(d.picks).filter(x=>d.picks[x].t&&d.picks[x].c).sort((a,b)=>d.picks[b].c-d.picks[a].c);const i=ids.indexOf(t.dataset.cg);const j=t.dataset.mv==='up'?i-1:i+1;const o=ids[j];if(!o)return;
    const og=w.games.find(x=>x.id===o);if(og&&locked(og)&&!proxy){toast('That game already locked.');return}
    S.ui.undo=JSON.parse(JSON.stringify(d.picks));const c1=me.c;me.c=d.picks[o].c;d.picks[o].c=c1;touch();return}
  if(act==='copycode'){const L=league();copy(`You’re invited to ${L.name} on Pickem. Join here: ${APP_URL}#join-${L.code}`,'Invite copied. Paste it in the group chat.');return}
  // picks
  if(t.classList.contains('gdh')&&t.dataset.g){const d=S.ui.draft;const p=d.picks[t.dataset.g]||(d.picks[t.dataset.g]={t:null,c:null});if(p.t===t.dataset.t)return;p.t=t.dataset.t;touch();return}
  if(t.classList.contains('cf')&&t.dataset.cg){const d=S.ui.draft;const g=t.dataset.cg,k=+t.dataset.c;const p=d.picks[g]||(d.picks[g]={t:null,c:null});
    const other=Object.keys(d.picks).find(x=>x!==g&&d.picks[x].c===k);const og=other&&(S.weeks[S.ui.pw].games||[]).find(x=>x.id===other);
    if(other&&og&&locked(og)&&!d.proxy){toast('Those points are on a game that already started.');return}
    if(other)d.picks[other].c=p.c===k?null:p.c;p.c=p.c===k?null:k;touch();return}
  if(act==='save'){S.ui.draft.err='';savePicks();return}
  if(act==='undo'){S.ui.draft.picks=S.ui.undo;S.ui.undo=null;touch();return}
  if(act==='autofill'){const w=S.weeks[S.ui.pw];const d=S.ui.draft;const N=w.games.length;const cfp=noConf(w);S.ui.undo=JSON.parse(JSON.stringify(d.picks));let n=0;
    for(const g of w.games){if(locked(g))continue;const p=d.picks[g.id];if(!p||!p.t){const f=favSide(g);if(f){d.picks[g.id]={t:f==='a'?g.away:g.home,c:p?p.c:null};n++}}}
    if(!cfp){const open=w.games.filter(g=>!locked(g)&&d.picks[g.id]&&d.picks[g.id].t);
      const used=new Set(w.games.filter(g=>locked(g)&&d.picks[g.id]&&d.picks[g.id].c).map(g=>+d.picks[g.id].c));
      const free=Array.from({length:N},(_,i)=>N-i).filter(k=>!used.has(k));
      const edge=g=>{const f=favSide(g),sp=+spreadOf(g)||0,mine=norm(d.picks[g.id].t)===norm(g.away)?'a':'h';return f===mine?sp:-sp};
      open.sort((a,b)=>edge(b)-edge(a)).forEach((g,i)=>{if(free[i]!=null&&d.picks[g.id].c!==free[i]){d.picks[g.id].c=free[i];n++}})}
    if(n)touch();else S.ui.undo=null;toast(n?(cfp?'Filled in the favorites.':'Filled in. The biggest favorite got the most points.'):'Nothing left to fill in.');return}
  // league bank
  if(act==='markout'){const L=league();await write('leagues/'+lid(),Object.assign({},L,{paidOut:Object.assign({},L.paidOut,{[t.dataset.pid]:new Date().toISOString()})}),'Marked as paid out');return}
  // commish
  if(t.dataset.w!==undefined&&t.closest('.wbtn')){const wb=t.closest('.wbtn');wb.dataset.win=t.dataset.w;wb.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));S.ui.formDirty=true;return}
  if(act==='addgame'||act==='delgame'){const w=Object.assign({},S.weeks[S.ui.edWeek]);const games=readGames();
    if(act==='addgame')games.push({id:'g'+(Math.max(0,...games.map(g=>+String(g.id).slice(1)||0))+1),away:'',home:'',kick:null,winner:null});else{const g=games[+t.dataset.i];if(g&&locked(g)&&!confirm('This game already started, so everyone’s picks on it go too. Remove it?'))return;games.splice(+t.dataset.i,1)}
    S.weeks[S.ui.edWeek]=Object.assign(w,{games});S.ui.formDirty=true;S.ui.keepScroll=true;render();if(act==='delgame')await write('weeks/'+S.ui.edWeek,S.weeks[S.ui.edWeek],'Game removed');return}
  if(act==='saveweek'){const w=Object.assign({},S.weeks[S.ui.edWeek]);w.games=readGames();w.label=$('#wLabel').value.trim()||w.label;const ov=$('#wPotw')?$('#wPotw').value:'';
    await write('weeks/'+S.ui.edWeek,w,'Week saved');const L=league();const potw=Object.assign({},L.potw||{});if(ov)potw[S.ui.edWeek]=ov;else delete potw[S.ui.edWeek];if(JSON.stringify(potw)!==JSON.stringify(L.potw||{}))await write('leagues/'+lid(),Object.assign({},L,{potw}),'Pick of the Week updated');return}
  if(act==='newweek'){const wl=weekList(S);const n=(wl.length?wl[wl.length-1].n:0)+1;const id='w'+String(n).padStart(2,'0');await write('weeks/'+id,{n,label:'Week '+n,kind:'reg',games:[]},'Week added');S.ui.edWeek=id;render();return}
  if(act==='saveseeds'){await write('meta/config',Object.assign({},S.cfg,{cfpSeeds:Array.from({length:12},(_,i)=>$('#sd'+i).value.trim())}),'Seeds saved');return}
  if(act==='buildround'){await buildRound();return}
  if(act==='savecfg'){const n=id=>+$('#'+id).value||0;await write('meta/config',Object.assign({},S.cfg,{perfectBonus:n('cPerf'),starBonus:n('cStar'),cfpPoints:{r1:n('cR1'),qf:n('cQF'),sf:n('cSF'),nc:n('cNC')},cfpBracketBonus:n('cBB'),heismanWinner:$('#cHW').value.trim(),nattyWinner:$('#cNW').value.trim()}),'Season settings saved');return}
  if(t.dataset.lfp){t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));S.ui.formDirty=true;return}
  if(act==='saveleague'){const L=league();const pays=$('#lgP').value.split(/[,\s]+/).map(Number).filter(x=>x>0);if(pays.length&&pays.reduce((a,b)=>a+b,0)!==100){toast('The prizes need to add up to 100%.');return}
    const code=$('#lgC').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(Object.entries(S.leagues).some(([id,l])=>id!==lid()&&l.code===code)){toast('That invite code is taken.');return}
    const fp=+(document.querySelector('[data-lfp].on')||{dataset:{lfp:L.futuresPts||10}}).dataset.lfp;
    await write('leagues/'+lid(),Object.assign({},L,{name:$('#lgN').value.trim()||L.name,code,buyIn:$('#lgB').value===''?null:+$('#lgB').value,payouts:pays,futuresPts:fp,rules:$('#lgR').value.trim()}),'League saved');return}
  if(act==='saveplayer'||act==='delpen'){const pid=t.dataset.pid;const p=Object.assign({},LD(S,lid()).players[pid]);const box=document.querySelector(`.fg[data-pid="${CSS.escape(pid)}"]`);
    if(box)box.querySelectorAll('[data-k]').forEach(i=>p[i.dataset.k]=i.type==='checkbox'?i.checked:i.type==='number'?(+i.value||0):i.value.trim());
    p.penalties=(p.penalties||[]).slice();if(act==='delpen'){const j=+t.dataset.j,own=+t.dataset.own;if(j>=own){const L=league(),pen={...L.pen,[pid]:(L.pen[pid]||[]).filter((_,k)=>k!==j-own)};await write('leagues/'+lid(),{...L,pen},'Penalty removed');return}p.penalties.splice(j,1)}await write(lpath(lid(),'players')+'/'+pid,p,'Player saved');return}
  if(act==='addpen'){const pid=t.dataset.pid,note=t.dataset.note||'';setModal(()=>`<div class="modal"><div class="card"><div class="ch"><h2>Penalty for ${esc(pl(pid).name)}</h2>${xbtn}</div><div class="cb fg"><div class="f"><label for="penPts">Points off</label><input id="penPts" type="number" value="10"></div><div class="f"><label for="penNote">Reason</label><input id="penNote" type="text" value="${esc(note)}" placeholder="Forgot to pay"></div></div><div class="savebar"><span class="msg"></span><button class="btn" data-act="addpen2" data-pid="${esc(pid)}">Add penalty</button></div></div></div>`);return}
  if(act==='addpen2'){const pid=t.dataset.pid;if(!LD(S,lid()).players[pid]){const L=league(),e={pts:+$('#penPts').value||0,note:$('#penNote').value.trim()||'Penalty'};setModal(null);await write('leagues/'+lid(),{...L,pen:{...L.pen,[pid]:((L.pen||{})[pid]||[]).concat([e])}},'Penalty added');return}const p=Object.assign({},LD(S,lid()).players[pid]);p.penalties=(p.penalties||[]).concat([{pts:+$('#penPts').value||0,note:$('#penNote').value.trim()||'Penalty'}]);setModal(null);await write(lpath(lid(),'players')+'/'+pid,p,'Penalty added');return}
  if(act==='addplayer'){setModal(()=>`<div class="modal"><div class="card"><div class="ch"><h2>Add a player</h2>${xbtn}</div><div class="cb fg"><div class="f"><label for="npName">Name</label><input id="npName" type="text"></div><div class="f"><label for="npTeam">Favorite team</label><input id="npTeam" type="text" list="teamList"></div></div><div class="savebar"><span class="msg"></span><button class="btn" data-act="addplayer2">Add</button></div></div></div>`);return}
  if(act==='addplayer2'){const name=$('#npName').value.trim();if(!name)return;const pid=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');if(LD(S,lid()).players[pid]){toast('You already have a player with that name.');return}setModal(null);await write(lpath(lid(),'players')+'/'+pid,{name,team:$('#npTeam').value.trim(),heisman:'',natty:'',potwBase:0,penalties:[],paid:false},'Player added');return}
  if(act==='unlink'){const uid=t.dataset.uid;if(!confirm(`Disconnect ${t.dataset.nm}? They’ll have to join again.`))return;const m=JSON.parse(JSON.stringify(S.members[uid]||{leagues:{}}));delete m.leagues[lid()];try{await S.db.doc('members/'+uid).set(m);toast('Done')}catch(_){toast('That didn’t save. Try again.')}return}
});
document.addEventListener('change',async e=>{const t=e.target;
  if(t.dataset.paid){const pid=t.dataset.paid,L=league(),p=LD(S,lid()).players[pid],on=t.checked;const pm={...L.paidMap};if(on)pm[pid]=true;else delete pm[pid];if(p&&!!p.paid&&!on)await write(lpath(lid(),'players')+'/'+pid,{...p,paid:false},'Saved');await write('leagues/'+lid(),{...L,paidMap:pm},`${pl(pid).name} ${on?'is paid up':'marked unpaid'}`);return}
  if(t.dataset.sc){const on=S.ui.ssel.on;if(t.checked)on[t.dataset.sc]=1;else delete on[t.dataset.sc];S.ui.keepScroll=true;render();return}
  if(t.id==='asSel'){S.ui.as=t.value;S.ui.draft=null;render()}
  if(t.id==='pwSel'){S.ui.pw=t.value;S.ui.pwPin=t.value!==(curWeek()||{}).id;S.ui.draft=null;render()}
  if(t.id==='edSel'){S.ui.edWeek=t.value;S.ui.formDirty=false;render()}
  if(t.id==='stThr'){S.ui.stThrough=t.value?+t.value:null;S.ui.keepScroll=true;render()}
  if(t.dataset.hc){const k=norm(t.dataset.team);const cur=Object.assign({},S.helmets[k]||{});cur[t.dataset.hc]=t.dataset.hc==='z'?+t.value:t.value;if(cur[t.dataset.hc]==='')delete cur[t.dataset.hc];const all=Object.assign({},S.helmets,{[k]:cur});try{await S.db.doc('meta/helmets').set({teams:all});toast(t.dataset.team+' helmet updated')}catch(_){toast('Could not save')}return}
  if(t.dataset.lpic&&t.files[0]){if(!S.assets){toast('Uploads are not available right now.');return}toast('Uploading photo…');try{const r=await S.assets.upload(t.files[0]);await write('leagues/'+lid(),Object.assign({},league(),{pic:r.id}),'League photo updated')}catch(_){toast('Upload failed. Use a PNG or JPG under 1.9 MB.')}return}
  if(t.dataset.logo&&t.files[0])await uploadLogos([[t.dataset.logo,t.files[0]]]);
  if((t.id==='bulkLogo'||t.id==='bulkDir')&&t.files.length){const teams=[...document.querySelectorAll('[data-logo]')].map(i=>i.dataset.logo).filter(x=>!x.startsWith('conf:'));const pairs=[];const miss=[];
    for(const f of t.files){if(!/^image\//.test(f.type))continue;const base=f.name.replace(/\.[^.]+$/,'').toLowerCase().replace(/[_-]+/g,' ').trim();const sq=base.replace(/[^a-z0-9]/g,'');
      const ck=Object.keys(CONFS).find(k=>[k,CONFS[k].n,CONFS[k].s].some(v=>v.toLowerCase().replace(/[^a-z0-9]/g,'')===sq));
      if(ck){pairs.push(['conf:'+ck,f]);continue}
      const FA={'california':'cal','pittsburgh':'pitt','north texas':'unt','texas am':'texas a&m','texas a m':'texas a&m','miami oh':'miami (oh)','southern mississippi':'southern miss','florida international':'fiu','sam houston state':'sam houston','louisiana monroe':'ul monroe','florida atlantic':'fau','connecticut':'uconn'};
      const tm=teams.find(x=>norm(x)===base||norm(x).replace(/[^a-z0-9]/g,'')===sq||abbr(x).toLowerCase()===sq);
      if(tm)pairs.push([tm,f]);else if(/^[a-z0-9 &().']+$/.test(base))pairs.push([FA[base]||base,f]);else miss.push(f.name)}
    await uploadLogos(pairs,true);if(miss.length)toast(`No team matched: ${miss.slice(0,3).join(', ')}${miss.length>3?'…':''}`)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.ui.modal){const b=document.querySelector('#modal [data-act="closem"]');if(b)b.click()}if(e.key==='Enter'&&e.target.id==='chatIn'){e.preventDefault();const b=document.querySelector('[data-act="post"]');if(b)b.click()}});
document.addEventListener('input',e=>{if(view()==='commish'&&e.target.closest('#app')&&!e.target.dataset.sc&&!e.target.dataset.paid)S.ui.formDirty=true});
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.dk;if(k)S.ui.open[k]=e.target.open},true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')savePicks()});
async function uploadLogos(pairs,skipHave){if(!pairs.length||!S.assets)return;const map=Object.assign({},S.logos);
  const key=t=>t.startsWith('conf:')?t:norm(t);if(skipHave)pairs=pairs.filter(([t])=>!map[key(t)]);
  if(!pairs.length){toast('Those logos are already uploaded.');return}
  let ok=0,since=0;const save=async()=>{try{await S.db.doc('meta/logos').set({teams:map});since=0}catch(_){}};
  for(const [team,f] of pairs){if(f.size>1.9e6){toast(f.name+' is over 1.9 MB');continue}
    try{const r=await S.assets.upload(f);map[key(team)]=r.id;ok++;since++;toast(`Uploading logos… ${ok} of ${pairs.length}`);if(since>=10)await save()}catch(_){toast('Upload failed for '+team)}}
  await save();S.ui.formDirty=false;toast(ok+' logo'+(ok===1?'':'s')+' saved');S.ui.keepScroll=true;render()}
function openJoin(l){if(!S.me.uid){toast('Sign in to join.');return}const ex=S.members[S.me.uid]&&S.members[S.me.uid].leagues&&S.members[S.me.uid].leagues[l];S.ui.join={lid:l,pid:ex&&!ex.self?ex.pid:(Object.entries(LD(S,l).players).find(([p,x])=>norm(x.name).replace(/\s+/g,' ')===norm(Site.me().name).replace(/\s+/g,' ')&&!roster(S,l).some(r=>r.pid===p&&r.uid))||[null])[0]};setModal(()=>joinModal(S.leagues[l],l))}
function makeCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
function readGames(){const old=(S.weeks[S.ui.edWeek]||{}).games||[];
  return [...document.querySelectorAll('#edGames .gc')].map(c=>{const g=Object.assign({},old[+c.dataset.i]);
    c.querySelectorAll('[data-k]').forEach(i=>{const k=i.dataset.k;const v=i.value.trim();
      if(k==='star')g.star=i.checked;else if(['ar','hr','as','hs'].includes(k))g[k]=v===''?null:+v;else if(k==='spread')g.spread=v===''?null:Math.abs(+v);else if(k==='kick')g.kick=v?new Date(v).toISOString():null;else g[k]=v});
    const wb=c.querySelector('.wbtn').dataset.win;
    g.winner=wb==='a'?g.away:wb==='h'?g.home:null;
    if(g.winner)g.status='final';else if(g.status==='final'){g.status='';g.clock=''}
    if(g.fav==='a'||g.fav==='h')g.line=`${abbr(g.fav==='a'?g.away:g.home)} -${g.spread||0}`;else if(g.fav==='pk')g.line='PK';
    return g})}
async function write(path,body,msg){try{await S.db.doc(path).set(body);S.ui.formDirty=false;toast(msg);S.ui.keepScroll=true;render()}catch(e){toast((e&&e.message)||'That didn’t save. Try again.')}}
async function buildRound(){
  const seeds=S.cfg.cfpSeeds||[];if(seeds.filter(Boolean).length<12){toast('Enter all 12 seeds first.');return}
  const B=bracketGames();const lists=[B.r1,B.qf,B.sf,B.nc];
  for(let i=0;i<4;i++){const c=CFP[i];if(S.weeks[c.id])continue;if(lists[i].some(m=>!m.away||!m.home)){toast('Enter winners for the current round first.');return}
    await write('weeks/'+c.id,{n:c.n,label:c.label,kind:'cfp',round:c.round,games:lists[i].map((m,k)=>({id:'g'+(k+1),away:m.away,home:m.home,kick:null,winner:null,tag:c.tag}))},c.label+' is up. Kickoff times fill in from ESPN.');S.ui.ct='games';S.ui.edWeek=c.id;render();return}
  toast('Every round is already set up.')}

/* ---------- Google Sheet link (the matching itself runs on the server, see src/sheet.js) ---------- */
const SHEET={id:'',on:false};
const SY={busy:false,err:'',snap:null};
function syncRerender(){if(view()==='commish'&&S.ui.ct==='sheet'&&!S.ui.modal&&!S.ui.formDirty){S.ui.keepScroll=true;render()}}
async function runSync(manual){
  if(SY.busy||!S.me.owner||!SHEET.on)return;
  if(!manual&&((view()==='commish'&&S.ui.formDirty)||(view()==='picks'&&S.ui.draft&&S.ui.draft.dirty)))return;
  SY.busy=true;SY.err='';syncRerender();
  try{const r=await Site.sync(manual);if(r.error)SY.err=r.error;if(manual)toast(r.error||(r.changes?`Synced: ${r.changes} change${r.changes>1?'s':''}`:'App and sheet match'))}
  catch(e){SY.err=e.message;if(manual)toast(e.message)}finally{SY.busy=false;syncRerender()}}
function cSheet(){const L=(SY.snap&&SY.snap.log)||[];const at=SY.snap&&SY.snap.at;const g=Site.google||{};const step=(n,ok,t,d)=>`<div class="li"><span class="ck ${ok?'y':''}">${ok?'✓':n}</span><div class="x"><b>${t}</b><div class="sub" style="font-size:13px">${d}</div></div></div>`;
  return `<div class="card"><div class="cb" style="padding-bottom:0"><button class="lnk" data-ct="site">Back to Site</button></div><div class="ch"><div><h2>Google Sheet</h2><div class="sub">${SHEET.on?'Picks, winners and penalties stay matched both ways.':'Off. Pickem works fine without it.'}</div></div>${SHEET.on?`<button class="btn" data-act="syncnow" ${SY.busy?'disabled':''}>${SY.busy?'Syncing…':'Sync now'}</button>`:''}</div>
   ${SHEET.on&&at?`<p class="sub cb" style="margin:0">Last checked ${esc(ago(at))}.</p>`:''}
   ${SY.err?`<div class="cb"><div class="banner" style="margin:0">${esc(SY.err)}</div></div>`:''}
   ${step(1,!!g.email,'Google key saved',g.bad?'The key was not pasted in full. Copy the whole file and save it again.':g.email?'Pickem can sign in to Google.':'The README file that came with the site walks you through it.')}
   ${step(2,SHEET.on,'Share the sheet with Pickem',g.email?`In Google Sheets, tap Share and add <b style="overflow-wrap:anywhere">${esc(g.email)}</b> as an Editor.`:'The address to share it with shows here after step 1.')}
   <div class="cb" style="border-top:1px solid var(--line)"><div class="f"><label for="shUrl">Link to the sheet</label><input id="shUrl" type="text" value="${SHEET.id?`https://docs.google.com/spreadsheets/d/${esc(SHEET.id)}/edit`:''}" placeholder="Paste the Google Sheets link"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn" data-act="sheeton" ${g.email?'':'disabled'}>${SHEET.on?'Save link':'Turn on'}</button>${SHEET.on?'<button class="btn ghost" data-act="sheetoff">Turn off</button>':''}</div>
   <p class="sub" style="font-size:13px;margin:12px 0 0">A pick made here is written into the sheet, and a pick typed in the sheet comes in here. If both changed between checks, the sheet wins. Only use a sheet laid out like CFB Pickem 2026, and start each season with a fresh copy.</p></div>
   ${L.map(x=>`<div class="li"><div class="x">${esc(x.t)}</div><span class="sub">${esc(ago(x.at))}</span></div>`).join('')}</div>`}

/* ---------- live data ---------- */
let tick;
async function boot(){
  render();
  const C=window.claude;if(!C||!C.use){S.ui.loadNote='Could not load. Refresh the page.';render();return}
  const [db,user,assets]=await Promise.all([C.use('db'),C.use('user'),C.use('assets')]);
  S.db=db;S.user=user;S.assets=assets;
  if(user){try{S.me.uid=await user.id()}catch(_){}try{S.me.owner=!!(await user.isOwner())}catch(_){}}
  if(!db){S.ui.loadNote='Sign in to see your league.';render();return}
  const timer=setTimeout(()=>{if(!S.loaded){S.ui.loadNote="Can’t reach the league yet. It will appear as soon as it connects.";render()}},10000);
  const rerender=()=>{S._m={};clearTimeout(tick);tick=setTimeout(()=>{if(view()==='commish'&&S.ui.formDirty){renderTicker();return}if(S.ui.modal&&document.activeElement&&document.activeElement.closest('#modal'))return;S.ui.keepScroll=true;render()},80)};
  let got=0;const need=4;const mark=s=>{if(!s.metadata||!s.metadata.fromCache){got++;if(got>=need&&!S.loaded){S.loaded=true;clearTimeout(timer);S.ui.loadNote=''}}};
  const subs={};
  const col=(path,fn,count)=>db.collection(path).onSnapshot(s=>{fn(s);if(count)mark(s);rerender()},()=>{S.ui.loadNote='Live updates stopped. Refresh the page.';rerender()});
  col('weeks',s=>{S.weeks={};s.docs.forEach(d=>S.weeks[d.id]=d.data())},1);
  col('members',s=>{S.members={};s.docs.forEach(d=>S.members[d.id]=d.data());if(S.me.owner&&user){const ids=Object.keys(S.members);if(ids.length)user.profiles(ids).then(ps=>{ids.forEach(i=>S.names[i]=(ps[i]&&ps[i].name)||'')}).catch(()=>{})}},1);
  col('picks',s=>{S.picks={};s.docs.forEach(d=>S.picks[d.id]=d.data())},1);
  col('leagues',s=>{S.leagues={};s.docs.forEach(d=>{S.leagues[d.id]=d.data();if(!subs[d.id]){subs[d.id]=1;LD(S,d.id);
    col(lpath(d.id,'players'),x=>{const o={};x.docs.forEach(q=>o[q.id]=q.data());LD(S,d.id).players=o});
    col(lpath(d.id,'archive'),x=>{const o={};x.docs.forEach(q=>o[q.id]=q.data());LD(S,d.id).archive=o});
    col(lpath(d.id,'proxy'),x=>{const o={};x.docs.forEach(q=>o[q.id]=q.data());LD(S,d.id).proxy=o})}})},1);
  const opt=(path,fn)=>db.collection(path).onSnapshot(s=>{fn(s);rerender()},()=>{});
  opt('slate',s=>{S.slate={};s.docs.forEach(d=>S.slate[d.id]=d.data())});
  opt('chat',s=>{S.chat={};s.docs.forEach(d=>S.chat[d.id]=d.data())});
  opt('seasons',s=>{S.seasons={};s.docs.forEach(d=>S.seasons[d.id]=d.data())});
  db.doc('meta/config').onSnapshot(s=>{S.cfg=s.exists?s.data():{};rerender()},()=>{});
  db.doc('meta/helmets').onSnapshot(s=>{S.helmets=(s.exists&&s.data().teams)||{};rerender()},()=>{});
  db.doc('meta/logos').onSnapshot(s=>{S.logos=(s.exists&&s.data().teams)||{};rerender()},()=>{});
  db.doc('meta/sync').onSnapshot(s=>{SY.snap=s.exists?s.data():{};syncRerender()},()=>{SY.snap=SY.snap||{}});
  if(S.me.owner)db.doc('meta/sheet').onSnapshot(s=>{const x=s.exists?s.data():{};SHEET.id=x.id||'';SHEET.on=!!x.on;syncRerender()},()=>{});
  setTimeout(()=>runSync(false),5000);
  setInterval(()=>{if(S.me.owner&&document.visibilityState==='visible')runSync(false)},120000);
  setInterval(()=>{if(['home','picks','scores','standings'].includes(view())&&!S.ui.modal&&!document.querySelector('input:focus,select:focus')){S.ui.keepScroll=true;render()}},30000);
}

const WORDMARK=`<svg class="wmk big" viewBox="-246 -24 492 226" role="img" aria-label="Pickem"><defs><linearGradient id="lkgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#f5b800"/><stop offset="1" stop-color="#b87a00"/></linearGradient>
<linearGradient id="lkstl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8fa"/><stop offset=".5" stop-color="#9ea4ad"/><stop offset="1" stop-color="#5c616a"/></linearGradient>
<linearGradient id="lkorp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a83400"/><stop offset=".3" stop-color="#ff8f33"/><stop offset=".55" stop-color="#ff7410"/><stop offset="1" stop-color="#9c3000"/></linearGradient>
<linearGradient id="lkspk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5c616a"/><stop offset=".45" stop-color="#e6e9ed"/><stop offset="1" stop-color="#4a4f57"/></linearGradient>
<radialGradient id="lkbl" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#cf7d42"/><stop offset=".42" stop-color="#94431b"/><stop offset=".82" stop-color="#5a2309"/><stop offset="1" stop-color="#341204"/></radialGradient>
<radialGradient id="lkbh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<pattern id="lkpb" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".5" fill="#000" opacity=".25"/><circle cx="2" cy="1.9" r=".4" fill="#fff" opacity=".08"/></pattern>
<linearGradient id="lktf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3322"/><stop offset="1" stop-color="#0a120c"/></linearGradient></defs>
<path d="M-240 188H240" stroke="#0b0b0c" stroke-width="6"/><path d="M-240 188H240" stroke="#f4f6f8" stroke-width="3"/>
<g transform="skewX(-10)"><path d="M-157.6875 108.0V11.75H-132.2578125Q-124.2734375 11.75 -119.59765625 15.3046875Q-114.921875 18.859375 -112.8984375 25.421875Q-110.875 31.984375 -110.875 41.0625Q-110.875 49.8125 -112.5703125 56.29296875Q-114.265625 62.7734375 -118.61328125 66.328125Q-122.9609375 69.8828125 -130.9453125 69.8828125H-138.765625V108.0ZM-138.765625 52.6015625H-137.671875Q-132.3125 52.6015625 -131.109375 49.59375Q-129.90625 46.5859375 -129.90625 40.734375Q-129.90625 35.265625 -131.08203125 32.28515625Q-132.2578125 29.3046875 -136.6328125 29.3046875H-138.765625ZM-103.6796875 108.0V11.75H-85.0859375V108.0ZM-53.0078125 108.875Q-63.453125 108.875 -69.82421875 102.3671875Q-76.1953125 95.859375 -76.1953125 84.15625V39.75Q-76.1953125 25.75 -70.64453125 18.3125Q-65.09375 10.875 -52.5703125 10.875Q-45.734375 10.875 -40.40234375 13.390625Q-35.0703125 15.90625 -32.0078125 20.91015625Q-28.9453125 25.9140625 -28.9453125 33.515625V50.140625H-48.0859375V35.921875Q-48.0859375 31.6015625 -49.1796875 30.09765625Q-50.2734375 28.59375 -52.5703125 28.59375Q-55.25 28.59375 -56.1796875 30.53515625Q-57.109375 32.4765625 -57.109375 35.703125V83.8828125Q-57.109375 87.875 -55.93359375 89.515625Q-54.7578125 91.15625 -52.5703125 91.15625Q-50.109375 91.15625 -49.09765625 89.1328125Q-48.0859375 87.109375 -48.0859375 83.8828125V66.546875H-28.7265625V84.7578125Q-28.7265625 97.4453125 -35.125 103.16015625Q-41.5234375 108.875 -53.0078125 108.875ZM-20.328125 108.0V11.75H-1.296875V50.3046875L7.671875 11.75H27.03125L16.2578125 55.828125L29.2734375 108.0H9.3125L-1.1875 61.40625V108.0ZM34.5546875 108.0V11.75H73.0546875V30.34375H54.1328125V49.1015625H72.2890625V67.203125H54.1328125V89.2421875H74.3125V108.0ZM82.65625 108.0V11.75H111.96875L120.0625 70.4296875L128.1015625 11.75H157.6875V108.0H140.078125V38.65625L129.03125 108.0H111.75L100.046875 38.65625V108.0Z" fill="none" stroke="#f5b800" stroke-width="16" stroke-linejoin="round"/><path d="M-157.6875 108.0V11.75H-132.2578125Q-124.2734375 11.75 -119.59765625 15.3046875Q-114.921875 18.859375 -112.8984375 25.421875Q-110.875 31.984375 -110.875 41.0625Q-110.875 49.8125 -112.5703125 56.29296875Q-114.265625 62.7734375 -118.61328125 66.328125Q-122.9609375 69.8828125 -130.9453125 69.8828125H-138.765625V108.0ZM-138.765625 52.6015625H-137.671875Q-132.3125 52.6015625 -131.109375 49.59375Q-129.90625 46.5859375 -129.90625 40.734375Q-129.90625 35.265625 -131.08203125 32.28515625Q-132.2578125 29.3046875 -136.6328125 29.3046875H-138.765625ZM-103.6796875 108.0V11.75H-85.0859375V108.0ZM-53.0078125 108.875Q-63.453125 108.875 -69.82421875 102.3671875Q-76.1953125 95.859375 -76.1953125 84.15625V39.75Q-76.1953125 25.75 -70.64453125 18.3125Q-65.09375 10.875 -52.5703125 10.875Q-45.734375 10.875 -40.40234375 13.390625Q-35.0703125 15.90625 -32.0078125 20.91015625Q-28.9453125 25.9140625 -28.9453125 33.515625V50.140625H-48.0859375V35.921875Q-48.0859375 31.6015625 -49.1796875 30.09765625Q-50.2734375 28.59375 -52.5703125 28.59375Q-55.25 28.59375 -56.1796875 30.53515625Q-57.109375 32.4765625 -57.109375 35.703125V83.8828125Q-57.109375 87.875 -55.93359375 89.515625Q-54.7578125 91.15625 -52.5703125 91.15625Q-50.109375 91.15625 -49.09765625 89.1328125Q-48.0859375 87.109375 -48.0859375 83.8828125V66.546875H-28.7265625V84.7578125Q-28.7265625 97.4453125 -35.125 103.16015625Q-41.5234375 108.875 -53.0078125 108.875ZM-20.328125 108.0V11.75H-1.296875V50.3046875L7.671875 11.75H27.03125L16.2578125 55.828125L29.2734375 108.0H9.3125L-1.1875 61.40625V108.0ZM34.5546875 108.0V11.75H73.0546875V30.34375H54.1328125V49.1015625H72.2890625V67.203125H54.1328125V89.2421875H74.3125V108.0ZM82.65625 108.0V11.75H111.96875L120.0625 70.4296875L128.1015625 11.75H157.6875V108.0H140.078125V38.65625L129.03125 108.0H111.75L100.046875 38.65625V108.0Z" fill="none" stroke="#0b0b0c" stroke-width="10" stroke-linejoin="round"/><path d="M-157.6875 108.0V11.75H-132.2578125Q-124.2734375 11.75 -119.59765625 15.3046875Q-114.921875 18.859375 -112.8984375 25.421875Q-110.875 31.984375 -110.875 41.0625Q-110.875 49.8125 -112.5703125 56.29296875Q-114.265625 62.7734375 -118.61328125 66.328125Q-122.9609375 69.8828125 -130.9453125 69.8828125H-138.765625V108.0ZM-138.765625 52.6015625H-137.671875Q-132.3125 52.6015625 -131.109375 49.59375Q-129.90625 46.5859375 -129.90625 40.734375Q-129.90625 35.265625 -131.08203125 32.28515625Q-132.2578125 29.3046875 -136.6328125 29.3046875H-138.765625ZM-103.6796875 108.0V11.75H-85.0859375V108.0ZM-53.0078125 108.875Q-63.453125 108.875 -69.82421875 102.3671875Q-76.1953125 95.859375 -76.1953125 84.15625V39.75Q-76.1953125 25.75 -70.64453125 18.3125Q-65.09375 10.875 -52.5703125 10.875Q-45.734375 10.875 -40.40234375 13.390625Q-35.0703125 15.90625 -32.0078125 20.91015625Q-28.9453125 25.9140625 -28.9453125 33.515625V50.140625H-48.0859375V35.921875Q-48.0859375 31.6015625 -49.1796875 30.09765625Q-50.2734375 28.59375 -52.5703125 28.59375Q-55.25 28.59375 -56.1796875 30.53515625Q-57.109375 32.4765625 -57.109375 35.703125V83.8828125Q-57.109375 87.875 -55.93359375 89.515625Q-54.7578125 91.15625 -52.5703125 91.15625Q-50.109375 91.15625 -49.09765625 89.1328125Q-48.0859375 87.109375 -48.0859375 83.8828125V66.546875H-28.7265625V84.7578125Q-28.7265625 97.4453125 -35.125 103.16015625Q-41.5234375 108.875 -53.0078125 108.875ZM-20.328125 108.0V11.75H-1.296875V50.3046875L7.671875 11.75H27.03125L16.2578125 55.828125L29.2734375 108.0H9.3125L-1.1875 61.40625V108.0ZM34.5546875 108.0V11.75H73.0546875V30.34375H54.1328125V49.1015625H72.2890625V67.203125H54.1328125V89.2421875H74.3125V108.0ZM82.65625 108.0V11.75H111.96875L120.0625 70.4296875L128.1015625 11.75H157.6875V108.0H140.078125V38.65625L129.03125 108.0H111.75L100.046875 38.65625V108.0Z" fill="url(#lkgd)"/></g>
<g transform="rotate(0 178 165)"><clipPath id="lkbc2"><path d="M141 165C155.06 140.52 200.94 140.52 215 165 200.94 189.48 155.06 189.48 141 165Z"/></clipPath>
<ellipse cx="180" cy="183.9" rx="33.300000000000004" ry="3.6" fill="#000" opacity=".5"/>
<path d="M141 165C155.06 140.52 200.94 140.52 215 165 200.94 189.48 155.06 189.48 141 165Z" fill="url(#lkbl)"/><g clip-path="url(#lkbc2)"><rect x="141" y="139.8" width="74" height="50.4" fill="url(#lkpb)"/><path d="M154.0 142.5Q158.8 165.0 154.0 187.5" stroke="#f3efe6" stroke-width="3.0" fill="none"/><path d="M202.0 142.5Q197.2 165.0 202.0 187.5" stroke="#f3efe6" stroke-width="3.0" fill="none"/><path d="M142.11 163.92Q178 152.04 213.89 163.92" stroke="#2a0e02" stroke-width="1.04" fill="none" opacity=".8"/><path d="M142.11 166.08Q178 175.44 213.89 166.08" stroke="#2a0e02" stroke-width="0.89" fill="none" opacity=".45"/>
<ellipse cx="171.34" cy="154.56" rx="18.5" ry="5.3999999999999995" fill="url(#lkbh)"/></g><path d="M166.5 158.9Q178 157.4 189.5 158.9" stroke="#1f0a01" stroke-width="2.96" stroke-linecap="round" fill="none" opacity=".5" transform="translate(0 1)"/><path d="M166.5 158.9Q178 157.4 189.5 158.9" stroke="#fbf8f1" stroke-width="2.29" stroke-linecap="round" fill="none"/><path d="M168.8 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M168.8 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M171.3 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M171.3 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M173.9 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M173.9 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M176.5 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M176.5 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M179.5 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M179.5 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M182.1 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M182.1 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M184.7 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M184.7 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/><path d="M187.2 156.3l0.44 7.2" stroke="#1f0a01" stroke-width="2.77" stroke-linecap="round" opacity=".55"/><path d="M187.2 154.9l0.44 7.2" stroke="#fbf8f1" stroke-width="1.92" stroke-linecap="round"/>
<path d="M141 165C155.06 140.52 200.94 140.52 215 165 200.94 189.48 155.06 189.48 141 165Z" fill="none" stroke="#160600" stroke-width="1.7"/></g>
<g><ellipse cx="-210.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-210.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-205.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-186.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-186.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-181.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-162.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-162.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-157.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-138.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-138.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-133.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-114.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-114.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-109.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-90.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-90.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-85.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-66.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-66.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-61.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-42.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-42.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-37.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="-18.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="-18.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="-13.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="6.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="6.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="10.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="30.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="30.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="34.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="54.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="54.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="58.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="78.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="78.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="82.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="102.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="102.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="106.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="126.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="126.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="130.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="150.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="150.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="154.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="174.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="174.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="178.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/><ellipse cx="198.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="#0b0b0c" stroke-width="4.2"/><ellipse cx="198.0" cy="182" rx="7.6" ry="3.3" fill="none" stroke="url(#lkstl)" stroke-width="2.3"/><rect x="202.5" y="179.9" width="15.0" height="4.2" rx="2.1" fill="url(#lkstl)" stroke="#0b0b0c" stroke-width="1.1"/></g>
<g>
<path d="M-223.25 186h6.5l-3.25 12z" fill="url(#lkspk)" stroke="#0b0b0c" stroke-width="1.1"/>
<rect x="-223.25" y="34" width="6.5" height="154" fill="url(#lkorp)" stroke="#0b0b0c" stroke-width="1.3"/>
<rect x="-223.25" y="109.0" width="6.5" height="4" fill="#111" opacity=".75"/>
<rect x="-227.0" y="-8" width="14" height="42" rx="2.5" fill="url(#lkorp)" stroke="#0b0b0c" stroke-width="1.7"/>
<rect x="-226.2" y="-7.2" width="12.4" height="6" rx="2" fill="#151515"/>
<rect x="-226.2" y="13.84" width="12.4" height="4.5" fill="#f4f6f8" opacity=".92"/>
<path d="M-223.8 2v27" stroke="#fff" stroke-width="1.5" opacity=".35"/>
<rect x="-225.85" y="177.5" width="11.7" height="9" rx="2" fill="#1b1b1b" stroke="#000" stroke-width="1"/></g><g>
<path d="M216.75 186h6.5l-3.25 12z" fill="url(#lkspk)" stroke="#0b0b0c" stroke-width="1.1"/>
<rect x="216.75" y="34" width="6.5" height="154" fill="url(#lkorp)" stroke="#0b0b0c" stroke-width="1.3"/>
<rect x="216.75" y="109.0" width="6.5" height="4" fill="#111" opacity=".75"/>
<rect x="213.0" y="-8" width="14" height="42" rx="2.5" fill="url(#lkorp)" stroke="#0b0b0c" stroke-width="1.7"/>
<rect x="213.8" y="-7.2" width="12.4" height="6" rx="2" fill="#151515"/>
<rect x="213.8" y="13.84" width="12.4" height="4.5" fill="#f4f6f8" opacity=".92"/>
<path d="M216.2 2v27" stroke="#fff" stroke-width="1.5" opacity=".35"/>
<rect x="214.15" y="177.5" width="11.7" height="9" rx="2" fill="#1b1b1b" stroke="#000" stroke-width="1"/></g>
</svg>`;
const TEAMLIST=(()=>`<datalist id="teamList">${Object.keys(TEAMS).map(k=>`<option value="${esc(k.replace(/\b\w/g,c=>c.toUpperCase()).replace(/\b(Lsu|Byu|Smu|Tcu|Ucla|Usc|Unlv|Unt|Utsa|Ucf|Ndsu|Nc)\b/g,m=>m.toUpperCase()).replace('A&m','A&M'))}">`).join('')}</datalist>`)();
async function copy(txt,msg){try{await navigator.clipboard.writeText(txt);toast(msg)}catch(_){setModal(()=>`<div class="modal"><div class="card"><div class="ch"><h2>Copy this</h2>${xbtn}</div><div class="cb"><textarea readonly>${esc(txt)}</textarea></div></div></div>`)}}
const nth=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
const pz=(n,w,p)=>`${n} ${n===1?w:p||w+'s'}`;
const names=(a,max=4)=>{a=a.map(esc);if(a.length>max)return `${a.slice(0,max-1).join(', ')} and ${a.length-max+1} others`;return a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
const wkShort=w=>w.kind==='reg'?'Week '+w.n:w.kind==='conf'?'Conf champs':w.kind==='special'?'Army–Navy':({r1:'First round',qf:'Quarters',sf:'Semis',nc:'Title game'})[w.round]||w.label;
const wkIn=w=>w.kind==='reg'?w.label:w.id==='wan'?'the Army–Navy game':'the '+w.label.replace(/^CFP (\w)/,(m,a)=>a.toLowerCase()).replace('Round','round');
const wkUp=w=>w.kind==='reg'?w.label+' is up':w.id==='wan'?'Army–Navy week is here':w.round==='nc'?'It’s title game week':cap1(wkIn(w))+(w.round==='r1'?' is up':' are up');
const neutral=w=>w.kind==='conf'||w.kind==='special'||(w.kind==='cfp'&&w.round!=='r1');
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hasPick=(w,p)=>!!(p&&p.t&&(noConf(w)||p.c||p.t==='hidden'));
const onNow=g=>gStatus(g)==='live'&&Date.now()-(kt(g)||0)<8*36e5;
const sideOf=(g,t)=>norm(t)===norm(g.away)?'a':norm(t)===norm(g.home)?'h':null;
const favTxt=g=>{const f=favSide(g),sp=spreadOf(g);if(f&&sp)return `${f==='a'?g.away:g.home} favored by ${sp}`;return g.fav==='pk'?'No favorite, it’s a toss-up':''};
const dk=(k,sum,body,open,cls='')=>`<details class="dk ${cls}" data-dk="${esc(k)}" ${(S.ui.open[k]??open)?'open':''}><summary>${sum}</summary>${body}</details>`;
const xbtn='<button class="lnk" data-act="closem">Close</button>';

/* ---------- score bar ---------- */
const lastSc={};
function clockTxt(g){const st=gStatus(g);if(st==='final')return hasScore(g)&&/^Final/.test(g.clock||'')?g.clock:'Final';if(st==='pre')return g.kick?fmtK(g):'Time coming soon';if(st==='off')return g.clock||'Postponed';
  if(g.clock&&g.status==='live')return g.clock;return onNow(g)?'Kicking off':'Waiting on the final'}
function tkCard(g,extra=''){
  const st=gStatus(g),sc=hasScore(g);
  const row=(s)=>{const t=s==='a'?g.away:g.home,r=s==='a'?g.ar:g.hr,n=s==='a'?g.as:g.hs;const win=g.winner&&norm(g.winner)===norm(t),lose=g.winner&&!win;const k=lid()+g.id+t+(g.kick||'');const up=sc&&st==='live'&&lastSc[k]!=null&&+n>lastSc[k].n;if(sc&&(!lastSc[k]||lastSc[k].n!==+n))lastSc[k]={n:+n,at:up?Date.now():0};
    const flash=lastSc[k]&&Date.now()-lastSc[k].at<20000;
    return `<div class="r ${win?'won':lose?'lose':''}">${logo(t,'s')}<span class="nm">${r?`<span class="rk">${esc(r)}</span>`:''}${esc(t)}</span>${st==='live'&&g.poss===s?'<svg class="ball" viewBox="0 0 20 12" role="img" aria-label="has the ball"><ellipse cx="10" cy="6" rx="9" ry="5.2"/><path d="M6.5 6h7M8.5 4.6v2.8M11.5 4.6v2.8"/></svg>':''}${sc?`<b class="sc ${flash?'up':''}">${esc(n)}</b>`:win?'<b class="sc wd">Won</b>':''}</div>`};
  const side=st==='live'?(g.dd?`<span class="${g.rz?'rz':''}">${esc(g.dd)}</span>`:''):st==='pre'?`<span>${esc(lineTxt(g))}</span>`:'';
  return `<div class="tk ${st} ${extra}"><div class="st"><b>${st==='live'?'<i class="pulse"></i>':''}${esc(clockTxt(g))}</b>${g.star&&st!=='live'?'<span class="gdy">GameDay</span>':side}</div>${row('a')}${row('h')}`;
}
const byLive=(a,b)=>{const o={live:0,pre:1,off:2,final:3};return o[gStatus(a)]-o[gStatus(b)]||(a.kick||'9').localeCompare(b.kick||'9')};
function renderTicker(){
  const w=curWeek();const el=$('#ticker');let h;
  if(!w||!(w.games||[]).length)h='<div class="tk-l"><b>Scoreboard</b><span>No games yet</span></div>';
  else{const games=w.games.slice().sort(byLive);const live=games.filter(onNow).length,fin=games.filter(g=>g.winner).length;Site.live=live>0;
    const pid=myPid(),s=pid&&fin?wkScore(S,lid(),pid,w):null;
    h=`<a class="tk-l" href="#scores"><b>${esc(w.label)}</b><span>${live?pz(live,'game')+' on now':fin===games.length?'All final':fin?`${fin} of ${games.length} final`:games[0].kick?'Starts '+esc(fmtK(games[0])):'Kickoff times coming soon'}</span>${s?`<span class="you">You’re ${s.cor} for ${s.dec}</span>`:''}</a>`+games.map(g=>tkCard(g)+'</div>').join('')}
  if(el._h!==h){const x=el.scrollLeft;el._h=h;el.innerHTML=h;el.scrollLeft=x}
}
function renderTop(){
  const L=league();$('#lgName').textContent=L?L.name:'Leagues';{const b=$('#lgBtn');let a=b.querySelector('.lpic');const src=L&&L.pic&&/^[\w.-]+$/.test(L.pic)?'/_blob/'+L.pic:'';if(src){if(!a){a=document.createElement('img');a.className='lpic';a.alt='';b.prepend(a)}if(a.getAttribute('src')!==src)a.src=src}else if(a)a.remove()}
  const b=$('#me');const pid=myPid();let h;
  if(pid){const p=pl(pid);h=`<span class="av">${logoId(p.team)?logo(p.team):esc(initials(p.name))}</span><b>${esc(p.name)}</b>`;b.setAttribute('aria-label','Your page')}
  else h=S.me.uid?`<span class="av">+</span><b>${L?'Join this league':'Get started'}</b>`:'<span class="av">?</span><b>Sign in</b>';
  if(b._h!==h){b._h=h;b.innerHTML=h}
  $('#tabC').classList.toggle('hide',!isCommish());
}

/* ---------- all leagues ---------- */
function vStart(){
  const mine=myLeagues();
  let h=`<section class="start">${WORDMARK}<p>The biggest games in college football, every week. Make your picks and find out which sicko really knows ball.</p></section><div class="opts">`;
  if(mine.length)h+=`<div class="card"><div class="ch"><h3>Your leagues</h3></div>${mine.map(id=>{const l=S.leagues[id];const n=roster(S,id).length;const pid=S.members[S.me.uid]?.leagues?.[id]?.pid;const r=pid&&standings(S,id).find(x=>x.pid===pid);return `<button class="lgcard" data-golg="${esc(id)}">${l.pic&&/^[\w.-]+$/.test(l.pic)?`<img class="lpicL" src="/_blob/${esc(l.pic)}" alt="">`:`<span class="tm l" style="--tc:#111;--tt:#f2b705">${esc(initials(l.name))}</span>`}<span class="x"><b>${esc(l.name)}</b><span class="sub">${pz(n,'player')}${r&&r.total?`. You’re ${nth(r.rank)}.`:''}</span></span><span class="lnk">Open</span></button>`}).join('')}</div>`;
  h+=`<div class="card"><div class="ch"><h3>Join a league</h3></div><div class="cb"><div class="f"><label for="joinCode">Got an invite code? Type it here</label><input id="joinCode" type="text" autocomplete="off" autocapitalize="characters" class="up"></div><button class="btn wide" data-act="join">Find my league</button></div></div>`;
  h+=`<div class="card"><div class="ch"><h3>Start your own</h3></div><div class="cb"><p class="sub">Name it, set the buy-in, and send your friends the link. You’re the commissioner.</p><button class="btn ghost wide" data-act="wiz">Create a league</button></div></div></div>`;
  return h+`<div class="mt">${howCard()}</div>`+Site.card();
}
function wizModal(){
  const z=S.ui.wiz;if(!z)return '';const st=z.step;
  const steps=`<p class="sub" style="margin:0 0 14px">Step ${st+1} of 3</p>`;let body='';
  if(st===0)body=`<div class="f"><label for="wzName">What’s the league called?</label><input id="wzName" type="text" value="${esc(z.name||'')}" maxlength="60"></div><div class="f mt"><label for="wzRules">Any house rules? You can skip this</label><textarea id="wzRules" placeholder="Last place buys wings.">${esc(z.rules||'')}</textarea></div>`;
  if(st===1)body=`<div class="fg"><div class="f"><label for="wzBuy">Buy-in per player ($)</label><input id="wzBuy" type="number" min="0" step="1" value="${esc(z.buyIn??20)}"></div><div class="f"><label for="wzPay">Prizes, as a % of the pot</label><input id="wzPay" type="text" value="${esc((z.payouts||[60,25,15]).join(', '))}"></div></div><p class="sub">60, 25, 15 pays the top three. Pickem never touches the money. It just keeps track of who has paid you.</p>`;
  if(st===2)body=`<div class="f"><span class="lab">Heisman and national title picks are worth</span><div class="seg" role="group">${[5,10].map(v=>`<button type="button" data-fp="${v}" class="${(z.futuresPts||10)===v?'on':''}">${v} points each</button>`).join('')}</div></div><div class="f mt"><label for="wzCode">Invite code your friends will use</label><input id="wzCode" type="text" value="${esc(z.code||'')}" class="up"></div>`;
  return `<div class="modal"><div class="card" role="dialog" aria-label="Create a league"><div class="ch"><h2>Start a league</h2>${xbtn}</div><div class="body cb">${steps}${body}</div><div class="savebar">${st?'<button class="btn ghost" data-act="wizback">Back</button>':''}<span class="msg"></span><button class="btn" data-act="wiznext">${st===2?'Create league':'Next'}</button></div></div></div>`;
}
function joinModal(l,lidJ){
  const taken=new Set(roster(S,lidJ).filter(r=>r.uid&&r.uid!==S.me.uid).map(r=>r.pid));
  const free=Object.entries(LD(S,lidJ).players).filter(([pid])=>!taken.has(pid)).sort((a,b)=>a[1].name.localeCompare(b[1].name));
  const z=S.ui.join||{};let body;const pays=(l.payouts||[]).map((p,i)=>`${nth(i+1)} gets ${p}%`);
  if(!z.pid)return `<div class="modal"><div class="card" role="dialog" aria-label="Join league"><div class="ch"><h2>Which one is you?</h2>${xbtn}</div><div class="body">${free.map(([pid,p])=>`<button class="pickrow" data-jpid="${esc(pid)}">${logo(p.team)}<span><b>${esc(p.name)}</b>${p.team?`<span class="sub">${esc(p.team)} fan</span>`:''}</span></button>`).join('')}<button class="pickrow" data-jpid="__new"><span class="tm" style="--tc:#f2b705;--tt:#000">+</span><b>I’m not on this list</b></button></div></div></div>`;
  body=`${z.pid==='__new'?`<div class="fg"><div class="f"><label for="jnName">Your name</label><input id="jnName" type="text" value="${esc(z.name||Site.me().name||'')}"></div><div class="f"><label for="jnTeam">Favorite team</label><input id="jnTeam" type="text" list="teamList" value="${esc(z.team||'')}"></div></div>`:`<p style="margin-top:0">Welcome in, <b>${esc(LD(S,lidJ).players[z.pid].name)}</b>. Here’s the deal:</p>`}
    <ul class="deal ${z.pid==='__new'?'mt':''}">${l.buyIn?`<li>It’s <b>${money(+l.buyIn)}</b> to play, paid to your commissioner before the first kickoff.</li>`:''}${l.buyIn&&pays.length?`<li>Out of the pot, ${esc(pays.join(', '))}.</li>`:''}<li>Each game locks when it kicks off. That’s also when everyone sees who you picked.</li>${l.rules?`<li>${esc(l.rules)}</li>`:''}</ul>
    <label class="chk mt"><input type="checkbox" id="jnOk"> <span>I’m in${l.buyIn?`, and I’ll pay the ${money(+l.buyIn)}`:''}.</span></label>`;
  return `<div class="modal"><div class="card" role="dialog" aria-label="Join league"><div class="ch"><h2>Join ${esc(l.name)}</h2>${xbtn}</div><div class="body"><div class="cb">${body}</div></div><div class="savebar"><button class="btn ghost" data-act="jback">Back</button><span class="msg"></span><button class="btn" data-act="jsign">Join the league</button></div></div></div>`;
}

/* ---------- home ---------- */
const projected=w=>{const T={...S,weeks:{...S.weeks,[w.id]:{...S.weeks[w.id],games:(w.games||[]).map(g=>onNow(g)&&hasScore(g)&&+g.as!==+g.hs?{...g,winner:+g.as>+g.hs?g.away:g.home}:g)}},_m:{}};return T};
function vHome(){
  const L=league(),w=curWeek(),pid=myPid(),games=w?(w.games||[]):[];const st=standings(S,lid()),me=st.find(r=>r.pid===pid);const lg=lastGraded();
  const live=games.filter(onNow),open=games.filter(g=>!locked(g)).sort((a,b)=>(a.kick||'9').localeCompare(b.kick||'9'));const pk=pid&&w?pickFor(S,lid(),pid,w.id):{};
  const need=open.filter(g=>!hasPick(w,pk[g.id]));const s=pid&&w?wkScore(S,lid(),pid,w):null;const over=w&&wkDone(w);const next=open.find(g=>g.kick);
  const wkRank=x=>1+roster(S,lid()).filter(r=>wkScore(S,lid(),r.pid,x).net>wkScore(S,lid(),pid,x).net).length;
  const lock=next?`${esc(next.away)} at ${esc(next.home)} kicks off in <b>${until(kt(next)-Date.now())}</b>.`:'';
  let t,d,b;
  if(!games.length){t='No games up yet';d='Your commissioner is putting the first week together.';b=''}
  else if(!pid){t=`${esc(wkUp(w))}`;d=lock||'Jump in and make your picks.';b='<button class="btn" data-act="joinCur">Join this league</button>'}
  else if(need.length&&!live.length){t=need.length===games.length?`${esc(wkUp(w))}. Make your picks.`:`You have ${pz(need.length,'pick')} left`;d=lock||'Kickoff times are coming soon.';b=`<a class="btn" href="#picks">${need.length===games.length?'Make my picks':'Finish my picks'}</a>`}
  else if(live.length){t=live.length===1?`${esc(live[0].away)} at ${esc(live[0].home)} is on`:`${live.length} games are on right now`;d=(s.dec?`You’re ${s.cor} for ${s.dec} with ${pz(s.net,'point')}, ${nth(wkRank(w))} so far this week.`:'Nothing’s final yet. It’s anybody’s week.')+(need.length?` You still have ${pz(need.length,'pick')} to make.`:'');b=need.length?'<a class="btn" href="#picks">Finish my picks</a>':'<a class="btn" href="#scores">Watch the scores</a>'}
  else if(open.length){t=`You’re all set for ${esc(wkIn(w))}`;d=lock+' You can change a pick until its game starts.';b='<a class="btn ghost" href="#picks">Look over my picks</a>'}
  else if(over){t=`You finished ${nth(wkRank(w))} in ${esc(wkIn(w))}`;d=`${s.cor} of ${s.n} right for ${pz(s.net,'point')}. ${w.kind==='cfp'&&w.round!=='nc'?'Next round’s picks open as soon as the matchups are set.':w.round==='nc'?'That’s the season.':'Next week’s games go up soon.'}`;b=`<button class="btn" data-act="review" data-week="${esc(w.id)}">See how it went</button>`}
  else{t='Waiting on final scores';d=s&&s.dec?`You’re ${s.cor} for ${s.dec} so far.`:'Everything’s locked in.';b='<a class="btn" href="#scores">See the scores</a>'}
  const up=me&&st.filter(r=>r.total>me.total).slice(-1)[0];const run=pid?inStreak(pid):0;
  let h=`<section class="hmx"><div class="hm-l">${L.pic&&/^[\w.-]+$/.test(L.pic)?`<img class="lpicL" src="/_blob/${esc(L.pic)}" alt="">`:''}<div><h1>${t}</h1><p class="sub">${d}</p>${b?`<div class="acts">${b}</div>`:''}</div></div>
    ${me?`<div class="hmx-s"><a href="#standings"><b>${nth(me.rank)}</b><span>out of ${st.length} players</span></a><a href="#player-${esc(pid)}"><b data-cu="${me.total}">${me.total}</b><span>${up?`points, ${up.total-me.total} behind ${esc(up.p.name)}`:'points, and nobody’s ahead of you'}</span></a>${run>1?`<a href="#player-${esc(pid)}"><b>${run}</b><span>weeks in a row with every pick in</span></a>`:''}</div>`:''}</section>`;
  if(L.note&&L.note.t)h+=`<div class="note"><b>From your commissioner</b><p>${esc(L.note.t)}</p></div>`;
  h+=alertCard(pid);
  h+=`<div class="grid"><div>`+raceCard(w,live)+revealCard(w,pid)+dailyCard(pid)+talkCard()+`</div><div>`;
  if(lg&&wkDone(lg)&&!over)h+=lastWeekCard(pid,lg);
  if(lg)h+=recapCard(lg);
  h+=winnersCard()+leadersCard(st);
  return h+`</div></div>`;
}
function inStreak(pid){let n=0;for(const w of weekList(S).filter(w=>(w.games||[]).length&&w.games.every(locked)).reverse()){const p=pickFor(S,lid(),pid,w.id);if(w.games.every(g=>hasPick(w,p[g.id])))n++;else break}return n}
function alertCard(pid){if(!pid||Site.alerts.state!=='off')return '';try{if(localStorage.getItem('pk_noalert'))return ''}catch(_){}
  return `<div class="note act"><div><b>Never miss a kickoff</b><p>Get a heads-up on this device before your picks lock, and when the week is final.</p></div><div class="row"><button class="btn" data-site="aon">Turn on reminders</button><button class="lnk" data-act="noalert">No thanks</button></div></div>`}
/* who is around you, and what happens if the live scores hold */
function raceCard(w,live){
  const pid=myPid(),now=standings(S,lid());if(!now.length)return '';const hold=live.some(g=>hasScore(g)&&+g.as!==+g.hs);const st=hold?standings(projected(w),lid()):now;const lg=lastGraded();
  const was={};(hold?now:lg?standings(S,lid(),prevN(lg)):[]).forEach(r=>was[r.pid]=r.rank);
  const i=st.findIndex(r=>r.pid===pid),keep=new Set(i<0||i<6?[0,1,2,3,4,5,6]:[0,1,2,i-1,i,i+1]);let last=-1;const me=i<0?null:st[i];
  const line=me&&i>0?(()=>{const a=st[i-1],b=st[i+1];const g=a.total-me.total;return `${g?`You’re ${pz(g,'point')} behind ${esc(a.p.name)}`:`You’re tied with ${esc(a.p.name)}`}${b?b.total===me.total?`, and level with ${esc(b.p.name)}`:`. ${esc(b.p.name)} is ${me.total-b.total} back of you`:''}.`})():me?`You’re out front${st[1]?` by ${me.total-st[1].total}`:''}. Don’t blow it.`:'';
  return `<div class="card"><div class="ch"><div><h2>${hold?'If these scores hold':'The race'}</h2>${line?`<div class="sub">${line}</div>`:''}</div><a href="#standings">Full standings</a></div><table class="race"><tbody>${st.map((r,k)=>{if(!keep.has(k))return '';const skip=k-last>1;last=k;return (skip?'<tr class="skip"><td colspan="3">···</td></tr>':'')+`<tr class="${r.pid===pid?'mine':''}"><td class="n rkcol">${r.rank} ${mv(was[r.pid],r.rank)}</td><td>${playerLink(r.pid)}</td><td class="n"><b>${r.total}</b></td></tr>`}).join('')}</tbody></table></div>`}
/* the newest game to kick off: whose side is everyone on? */
function revealCard(w,pid){if(!w)return '';const live=(w.games||[]).filter(onNow);const g=(live.length?live:(w.games||[]).filter(g=>locked(g)&&g.kick)).sort((a,b)=>(b.kick||'').localeCompare(a.kick||''))[0];
  const nx=(w.games||[]).filter(g=>!locked(g)&&g.kick).sort((a,b)=>a.kick.localeCompare(b.kick))[0];
  if(!g||wkDone(w)){if(!nx)return '';const c=consensus(w,nx);return `<div class="card"><div class="ch"><h2>Next reveal</h2></div><div class="cb"><p style="margin:0">${c.tot?`${pz(c.tot,'pick')} in for`:'Nobody has picked yet for'} <b>${esc(nx.away)} at ${esc(nx.home)}</b>. You’ll see everyone’s side the second it kicks off, ${esc(fmtK(nx,1))}.</p></div></div>`}
  const c=consensus(w,g);if(!c.tot)return '';const mine=pid&&pickFor(S,lid(),pid,w.id)[g.id];const sd=mine&&mine.t&&sideOf(g,mine.t);const same=sd==='a'?c.a:c.h,opp=sd==='a'?g.home:g.away;
  const say=sd?(same===1?`You’re all alone on ${esc(mine.t)}. If it hits, the group chat is yours.`:same===c.tot?`Everybody has ${esc(mine.t)}. No drama here.`:`You and ${pz(same-1,'other')} have ${esc(mine.t)}. ${c.tot-same} took ${esc(opp)}.`):`${c.a} took ${esc(g.away)}, ${c.h} took ${esc(g.home)}.`;
  return `<div class="card"><div class="ch"><div><h2>The picks are out</h2><div class="sub">${esc(g.away)} at ${esc(g.home)}${hasScore(g)?`, ${esc(g.as)} to ${esc(g.hs)}, ${esc(clockTxt(g))}`:''}</div></div><a href="#scores">All games</a></div><div class="cb"><p class="big">${say}</p>${splitBar(g,c)}${revealList(w,g,'h')}</div></div>`}
function lastWeekCard(pid,w){if(!pid)return '';const s=wkScore(S,lid(),pid,w);const wr=1+roster(S,lid()).filter(r=>wkScore(S,lid(),r.pid,w).net>s.net).length;
  return `<div class="card"><div class="cb"><b>You finished ${nth(wr)} in ${esc(wkIn(w))}</b><p class="sub" style="margin:2px 0 12px">${s.cor} of ${s.n} right for ${pz(s.net,'point')}.</p><button class="btn ghost" data-act="review" data-week="${esc(w.id)}">See how it went</button></div></div>`}
function recapCard(lg){const R=roster(S,lid());const done=wkDone(lg);const sc=R.map(r=>({pid:r.pid,s:wkScore(S,lid(),r.pid,lg)})).sort((a,b)=>b.s.net-a.s.net);
  return `<div class="card"><div class="ch"><h3>${done?'Best of '+esc(wkIn(lg)):'This week so far'}</h3><a href="#scores" data-week="${esc(lg.id)}" class="wklink">See it all</a></div>${weekStory(lg)}${lg.games.length>1?sc.slice(0,3).map(x=>`<div class="li"><div class="x">${playerLink(x.pid,x.s.perfect?'Perfect week':`${x.s.cor} of ${x.s.dec} right`)}</div><span class="v">${x.s.net}</span></div>`).join(''):''}</div>`}
/* Pick of the Week needs confidence numbers. When every right pick pays the same, credit everyone who nailed the hardest game instead. */
function toughest(w){let b=null;for(const g of w.games||[]){if(!g.winner)continue;const R=roster(S,lid()).map(r=>({r,p:pickFor(S,lid(),r.pid,w.id)[g.id]})).filter(x=>x.p&&x.p.t&&x.p.t!=='hidden');const who=R.filter(x=>norm(x.p.t)===norm(g.winner)).map(x=>x.r);if(R.length&&who.length&&(!b||who.length<b.who.length))b={g,who,n:R.length}}return b}
function weekStory(w){
  const pw=potwOf(S,lid(),w);
  if(pw){const p=pl(pw.pid);return `<div class="potw">${logo(pw.team,'l')}<div><b>${esc(p.name)} ${pw.final?'has the Pick of the Week':'is leading for Pick of the Week'}</b><p>${pw.conf} points on ${esc(pw.team)}, and ${pw.k===1?'nobody else had them':`only ${pw.k} of ${pw.n} did`}.</p></div></div>`}
  if(!noConf(w))return '';const t=toughest(w);if(!t)return '';const pts=fixedPts(S,w),lost=norm(t.g.winner)===norm(t.g.away)?t.g.home:t.g.away;
  if(w.games.length===1)return `<div class="potw">${logo(t.g.winner,'l')}<div><b>${t.who.length} of ${t.n} had ${esc(t.g.winner)}</b><p>They each got ${pts} points. One game, same points for everyone, so there’s no Pick of the Week.</p></div></div>`;
  return `<div class="potw">${logo(t.g.winner,'l')}<div><b>Toughest call: ${esc(t.g.winner)} over ${esc(lost)}</b><p>${t.who.length===t.n?'And everybody got it.':`Only ${t.who.length} of ${t.n} had it: ${names(t.who.map(r=>r.name),6)}.`}</p></div></div>`}
function leadersCard(st){if(!st.length||!st.some(r=>r.dec))return '';const by=f=>st.slice().sort((a,b)=>f(b)-f(a))[0];const a=by(r=>r.acc),b=by(r=>r.best),c=by(r=>r.perf),d=by(r=>r.potw);
  const by2={};const put=(r,t)=>(by2[r.pid]=by2[r.pid]||[]).push(t);put(a,`Most accurate, right ${pct(a.acc)} of the time`);put(b,`Biggest week, ${b.best} points`);if(c.perf)put(c,`Most perfect weeks, with ${c.perf}`);if(d.potw)put(d,`Most Picks of the Week, with ${d.potw}`);
  return `<div class="card"><div class="ch"><h3>Season bests</h3></div>${Object.entries(by2).map(([p,t])=>`<div class="li"><div class="x">${playerLink(p)}${t.map(x=>`<div class="sub sm">${esc(x)}</div>`).join('')}</div></div>`).join('')}</div>`}
/* one new fact about this league every day */
function dailyCard(pid){const led={};const R=roster(S,lid());if(gradedWeeks().length<2)return '';for(const r of R)led[r.pid]=pickLedger(r.pid);const out=[];const add=(team,t)=>out.push({team,t});
  const hot=R.map(r=>({r,n:curStreak(r.pid)})).sort((a,b)=>b.n-a.n)[0];if(hot&&hot.n>=3)add(hot.r.team,`<b>${esc(hot.r.name)}</b> has hit ${hot.n} straight picks. Nobody in the league is hotter.`);
  const T={};for(const r of R)for(const x of led[r.pid]){const k=x.p.t;const o=T[norm(k)]=T[norm(k)]||{t:k,n:0,ok:0,c:0};o.n++;if(x.ok)o.ok++;else o.c+=x.c}
  const tv=Object.values(T);const loved=tv.slice().sort((a,b)=>b.n-a.n)[0];if(loved)add(loved.t,`This league has picked <b>${esc(loved.t)}</b> ${loved.n} times, more than anyone, and been right ${pct(loved.ok/loved.n)} of the time.`);
  const burn=tv.slice().sort((a,b)=>b.c-a.c)[0];if(burn&&burn.c)add(burn.t,`<b>${esc(burn.t)}</b> has cost this league ${burn.c.toLocaleString()} points in wrong picks. No team has hurt more.`);
  const good=tv.filter(x=>x.n>=R.length).sort((a,b)=>b.ok/b.n-a.ok/a.n)[0];if(good)add(good.t,`Picking <b>${esc(good.t)}</b> has worked out ${pct(good.ok/good.n)} of the time, the best return in the league.`);
  const up=gradedWeeks().map(w=>({w,t:toughest(w)})).filter(x=>x.t&&x.t.who.length<x.t.n*.2).sort((a,b)=>a.t.who.length-b.t.who.length);for(const x of up.slice(0,4))add(x.t.g.winner,`Remember ${esc(wkIn(x.w))}? Only ${names(x.t.who.map(r=>r.name),4)} had <b>${esc(x.t.g.winner)}</b> over ${esc(sideOf(x.t.g,x.t.g.winner)==='a'?x.t.g.home:x.t.g.away)}.`);
  const lone=R.map(r=>({r,n:led[r.pid].filter(x=>x.ok&&x.same===1&&x.n>=4).length})).sort((a,b)=>b.n-a.n)[0];if(lone&&lone.n>1)add(lone.r.team,`<b>${esc(lone.r.name)}</b> has been the only one right on ${lone.n} games this season.`);
  const top=R.map(r=>{const a=led[r.pid].filter(x=>!noConf(x.w)&&x.c===x.w.games.length);return {r,n:a.length,k:a.filter(x=>x.ok).length}}).filter(x=>x.n>5).sort((a,b)=>b.k/b.n-a.k/a.n);if(top[0]){add(top[0].r.team,`When <b>${esc(top[0].r.name)}</b> puts max points on a game, listen. It has hit ${top[0].k} of ${top[0].n} times.`);const z=top[top.length-1];if(top.length>1)add(z.r.team,`If <b>${esc(z.r.name)}</b> puts max points on a game, run. It has hit ${z.k} of ${z.n}.`)}
  if(pid){const me={};for(const x of led[pid]||[]){const o=me[norm(x.p.t)]=me[norm(x.p.t)]||{t:x.p.t,n:0,ok:0};o.n++;if(x.ok)o.ok++}const m=Object.values(me).filter(x=>x.n>=3).sort((a,b)=>b.ok/b.n-a.ok/a.n||b.n-a.n);if(m[0])add(m[0].t,`<b>${esc(m[0].t)}</b> has been good to you: ${m[0].ok} for ${m[0].n} when you pick them.`);const q=m[m.length-1];if(q&&q.ok/q.n<.5)add(q.t,`Maybe stop picking <b>${esc(q.t)}</b>. You’re ${q.ok} for ${q.n} with them.`);
    const v=versus(pid)[0];const n=versus(pid).slice(-1)[0];if(n&&n.L>n.W)add(n.o.team,`<b>${esc(n.o.name)}</b> has your number, outscoring you in ${n.L} of ${n.L+n.W+n.T} weeks.`);if(v&&v.W>v.L)add(v.o.team,`You own <b>${esc(v.o.name)}</b>. You’ve had the better week ${v.W} of ${v.L+v.W+v.T} times.`)}
  if(!out.length)return '';const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);const x=out[(day*5)%out.length];
  return `<div class="card"><div class="ch"><h3>Today’s stat</h3><span class="sub">New one tomorrow</span></div><div class="daily">${x.team?logo(x.team,'l'):''}<p>${x.t}</p></div></div>`}
function mv(prev,now){if(prev==null||prev===now)return '';const d=prev-now;return d>0?`<span class="mv up" title="Up ${d}">▲${d}</span>`:`<span class="mv dn" title="Down ${-d}">▼${-d}</span>`}
function consensus(w,g){let a=0,h=0,as=0,hs=0,hid=0;for(const r of roster(S,lid())){const p=pickFor(S,lid(),r.pid,w.id)[g.id];if(!p||!p.t)continue;if(p.t==='hidden'){hid++;continue}const s=sideOf(g,p.t);if(s==='a'){a++;as+=+p.c||0}else if(s==='h'){h++;hs+=+p.c||0}}
  return {a,h,tot:a+h+hid,ac:a&&as?(as/a).toFixed(1):'',hc:h&&hs?(hs/h).toFixed(1):''}}
function splitBar(g,c){const A=ti(g.away),H=ti(g.home);const n=c.a+c.h;if(!n)return '';const side=(k,T,team)=>k?`<i style="width:${k/n*100}%;background:${T.c};color:${T.t}">${k/n>.12?`${k/n>.3?esc(team):esc(T.a)} ${k}`:''}</i>`:'';
  return `<div class="split" role="img" aria-label="${c.a} picked ${esc(g.away)}, ${c.h} picked ${esc(g.home)}">${side(c.a,A,g.away)}${side(c.h,H,g.home)}</div>${c.ac||c.hc?`<div class="sub sm">Average points on it: ${[c.ac?`${esc(g.away)} ${c.ac}`:'',c.hc?`${esc(g.home)} ${c.hc}`:''].filter(Boolean).join(', ')}</div>`:''}`}

/* ---------- standings ---------- */
function vStandings(){
  const wl=gradedWeeks();const thr=S.ui.stThrough;const thrW=thr?wl.find(w=>w.n===thr):wl.slice(-1)[0];const all=S.ui.stAll;
  const st=standings(S,lid(),thr);const pr={};(thrW?standings(S,lid(),prevN(thrW)):[]).forEach(r=>pr[r.pid]=r.rank);const L=league();const n=(L.payouts||[]).length;
  return `<div class="card"><div class="ch"><div><h2>Standings</h2><div class="sub">${thrW?(thr?'After ':'Through ')+esc(wkIn(thrW))+'.':'The season hasn’t started yet.'}${n&&+L.buyIn&&!thr?` The top ${n} get paid.`:''}</div></div>
    <div class="row"><select id="stThr" aria-label="Show standings after"><option value="">Right now</option>${wl.slice(0,-1).reverse().map(w=>`<option value="${w.n}" ${thr===w.n?'selected':''}>After ${esc(wkShort(w))}</option>`).join('')}</select><button class="btn ghost" data-act="stall" aria-pressed="${!!all}">${all?'Show less':'Show every stat'}</button></div></div>
  <div class="scroll"><table class="stt"><thead><tr><th>Place</th><th>Player</th><th class="n">Points</th><th class="n">Behind</th><th class="n">${thrW?esc(wkShort(thrW)):'This week'}</th><th class="n">% right</th>${all?'<th class="n">Regular season</th><th class="n">Playoff</th><th class="n">Heisman & title</th><th class="n">Penalties</th><th class="n">Best week</th><th class="n">Perfect weeks</th><th class="n">Picks of the Week</th>':''}</tr></thead><tbody>`+
  st.map((r,i)=>`<tr class="${r.pid===myPid()?'mine':''} ${n&&i===n-1&&!thr?'cut':''}"><td class="n rkcol">${r.rank} ${mv(pr[r.pid],r.rank)}</td><td>${playerLink(r.pid)}</td><td class="n"><b class="tot">${r.total}</b></td><td class="n">${r.total===st[0].total?'':st[0].total-r.total}</td><td class="n">${thrW?wkScore(S,lid(),r.pid,thrW).net:''}</td><td class="n">${r.dec?pct(r.acc):''}</td>${all?`<td class="n">${r.reg}</td><td class="n">${r.cfp}</td><td class="n">${r.fut}</td><td class="n ${r.pen?'neg':''}">${r.pen?'-'+r.pen:0}</td><td class="n">${r.best}</td><td class="n">${r.perf}</td><td class="n">${r.potw}</td>`:''}</tr>`).join('')+`</tbody></table></div></div>`;
}

/* ---------- picks ---------- */
function ensureDraft(w){const pid=pickTarget();const key=lid()+'|'+pid+'|'+w.id;const D=S.ui.draft;
  if(!D||D.key!==key||(!D.dirty&&!D.saving)){const cur=pickFor(S,lid(),pid,w.id);const d={};for(const g in cur)d[g]={t:cur[g].t,c:cur[g].c??null};S.ui.draft={key,wid:w.id,pid,lid:lid(),proxy:isCommish()&&pid!==myPid(),picks:d,dirty:false,rev:0,err:D&&D.key===key?D.err:''};if(!D||D.key!==key)S.ui.undo=null}
  return S.ui.draft}
function touch(){const d=S.ui.draft;d.dirty=true;d.rev++;d.err='';S.ui.keepScroll=true;render();clearTimeout(S.ui.saveT);S.ui.saveT=setTimeout(savePicks,900)}
function vPicks(){
  const wl=weekList(S).filter(w=>(w.games||[]).length);const cur=curWeek()||{};if(!S.ui.pw||!S.weeks[S.ui.pw]||(!S.ui.pwPin&&!(S.ui.draft&&S.ui.draft.dirty)))S.ui.pw=cur.id;
  const w=S.ui.pw&&Object.assign({id:S.ui.pw},S.weeks[S.ui.pw]);const R=roster(S,lid());let h='';const memb=myMemb();
  if(isCommish()){const other=S.ui.as&&S.ui.as!==myPid();if(!S.ui.as&&!myPid())S.ui.as=(R.slice().sort((a,b)=>a.name.localeCompare(b.name))[0]||{}).pid;
    h+=dk('as','Commissioner: enter picks for someone else',`<div class="fg cb"><div class="f"><label for="asSel">Whose picks?</label><select id="asSel">${R.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(r=>`<option value="${esc(r.pid)}" ${r.pid===pickTarget()?'selected':''}>${esc(r.name)}${r.pid===myPid()?' (you)':''}</option>`).join('')}</select></div><div class="f"><label for="pwSel">Which week?</label><select id="pwSel">${wl.map(x=>`<option value="${esc(x.id)}" ${x.id===S.ui.pw?'selected':''}>${esc(x.label)}</option>`).join('')}</select></div></div>`,other,'card')}
  else if(!memb)return `<div class="card"><div class="empty"><p>Join ${esc(league().name)} to make picks.</p><button class="btn" data-act="joinCur">Join this league</button></div></div>`;
  else if(!memb.agreedAt)return `<div class="card"><div class="empty"><p>One quick yes to this season’s buy-in and rules, then you can pick.</p><button class="btn" data-act="joinCur">Take a look</button></div></div>`;
  if(!pickTarget())return h+`<div class="card"><div class="empty"><p>${R.length?'Join as a player to make your own picks.':'Nobody has joined yet. Join first, then send your friends the invite from the League page.'}</p><button class="btn" data-act="joinCur">Join as a player</button></div></div>`;
  const futLock=seasonLockAt();const futOpen=!futLock||Date.now()<futLock;if(futOpen)h+=futuresCard();
  if(!w||!(w.games||[]).length)return h+'<div class="card"><div class="empty">No games up yet. Check back soon.</div></div>'+(futOpen?'':futuresCard());
  const d=ensureDraft(w),games=w.games,N=games.length,flat=noConf(w),proxy=d.proxy,who=proxy?pl(d.pid).name:'';
  const used={};for(const gid in d.picks){const c=d.picks[gid].c;if(c)used[c]=gid}
  const canEdit=games.some(g=>proxy||!locked(g)),s=wkScore(S,lid(),d.pid,w);const per=fixedPts(S,w);
  h+=`<div class="card picks"><div class="ch"><div><h2>${proxy?`${esc(who)}’s picks for ${esc(wkIn(w))}`:esc(w.label)}</h2><div class="sub">${!canEdit?(s.dec?`${proxy?esc(who)+' went':'You’re'} ${s.cor} for ${s.dec} with ${pz(s.net,'point')}.`:'Everything’s locked in. Good luck.'):flat?(N===1?`One game. Get it right for ${per} points.`:`Pick the winners. Each one you get right is worth ${per} points.`):`Pick every winner, then rank them. ${N} points goes on the one you’re surest about, 1 on the coin flip.`}</div></div></div>`;
  h+=games.map(g=>{const p=d.picks[g.id]||{};const lk=locked(g)&&!proxy;const won=t=>g.winner&&norm(g.winner)===norm(t);const sc=hasScore(g),st=gStatus(g);
    const half=(t,r,side,n)=>{const on=p.t&&norm(p.t)===norm(t);const T=ti(t);const res=g.winner?(won(t)?'w':'l'):'';const rec=side==='a'?g.arec:g.hrec;
      return `<button class="gdh ${side} ${on?'on':''} ${p.t&&!on&&!g.winner?'dim':''} ${res}" style="--tc:${T.c}" data-g="${esc(g.id)}" data-t="${esc(t)}" ${lk?'disabled':''} aria-pressed="${!!on}" aria-label="Pick ${esc(t)}">${sc?`<span class="gsc">${esc(n)}</span>`:res==='w'?'<span class="gsc wtag">Won</span>':''}${on?`<span class="yp">${proxy?esc(who.split(' ')[0])+'’s pick':'Your pick'}${!flat&&p.c?' for '+p.c:''}</span>`:''}<span class="hm">${helmet(t,g.id,side==='h')}</span><b>${r?`<span class="rkn">${esc(r)}</span> `:''}${esc(t)}</b><small>${esc([rec,neutral(w)?'':side==='h'?'at home':rec?'':'on the road'].filter(Boolean).join(', '))||'&nbsp;'}</small></button>`};
    const c=locked(g)?consensus(w,g):null;const sd=p.t&&sideOf(g,p.t),same=c&&sd?(sd==='a'?c.a:c.h):0;
    const got=(flat?per:+p.c||0)+(g.star?+S.cfg.starBonus||0:0);
    const res=st==='final'?(p.t?(won(p.t)?`<span class="pill win">+${got} ${got===1?'point':'points'}</span>`:'<span class="pill loss">Missed it</span>'):'<span class="pill">No pick</span>'):st==='off'?`<span class="pill">${esc(g.clock)}</span>`:'';
    const meta=[st==='pre'?g.kick?fmtK(g,1):'Kickoff time coming soon':'',g.tv&&st!=='final'?'on '+g.tv:'',st==='pre'?favTxt(g):''].filter(Boolean);
    return `<div class="h2h" id="g-${esc(g.id)}"><div class="h2h-h">${g.star?`<span class="pill gold">College GameDay, +${+S.cfg.starBonus||0} if you’re right</span>`:''}${g.tag?`<b>${esc(g.tag)}</b>`:''}${meta.length?`<span>${esc(meta.join(', '))}</span>`:''}${same===1&&c.tot>3?'<span class="pill vs1">Only you</span>':''}${res}</div>
      <div class="gd">${half(g.away,g.ar,'a',g.as)}${half(g.home,g.hr,'h',g.hs)}<div class="gdc ${gameConf(g)?'':'solo'}">${confBadge(gameConf(g))}<span class="gvs ${st==='live'?'live':''}">${st==='live'?esc(clockTxt(g)):st==='final'?'Final':neutral(w)?'vs':'at'}</span></div></div>
      ${flat||lk?'':`<div class="conf"><span class="lb">Points on it</span><div class="cfg" style="--cols:${N>6?Math.ceil(N/2):N}">${Array.from({length:N},(_,i)=>i+1).map(k=>`<button class="cf ${p.c===k?'on':used[k]?'used':''}" data-cg="${esc(g.id)}" data-c="${k}" aria-label="${k} points${used[k]&&used[k]!==g.id?', already used, will swap':''}" aria-pressed="${p.c===k}">${k}</button>`).join('')}</div></div>`}
      ${c&&c.tot?splitBar(g,c):''}${locked(g)?revealList(w,g,'p'):''}</div>`}).join('');
  if(!flat)h+=confBoard(w,d,proxy);
  if(canEdit){const open=games.filter(g=>proxy||!locked(g));const left=open.filter(g=>!(d.picks[g.id]&&d.picks[g.id].t)).length,nc=flat?0:open.filter(g=>d.picks[g.id]&&d.picks[g.id].t&&!d.picks[g.id].c).length;const busy=d.dirty||d.saving;
    h+=`<div class="savebar pk"><div class="sv-st ${!left&&!nc&&!d.err?'ok':''}" role="status">${d.err?`<b class="er">Not saved</b><span>${esc(d.err)}</span>`:`<b>${left?pz(left,'pick')+' to go':nc?`${pz(nc,'game')} need${nc===1?'s':''} points`:'All your picks are in'}</b><span>${busy?'Saving…':Object.keys(d.picks).length?'Saved':'Picks save as you go'}</span>`}</div>
     <div class="sv-b">${S.ui.undo?'<button class="lnk" data-act="undo">Undo</button>':''}${d.err?'<button class="btn" data-act="save">Try again</button>':'<button class="btn sec" data-act="autofill">Fill in with favorites</button>'}</div></div>`}
  h+='</div>';if(!futOpen)h+=futuresCard();
  return h;
}
function revealList(w,g,k){const by={a:[],h:[]};for(const r of roster(S,lid())){const p=pickFor(S,lid(),r.pid,w.id)[g.id];if(!p||!p.t)continue;const s=sideOf(g,p.t);if(s)by[s].push({n:r.name,c:p.c,me:r.pid===myPid()})}
  if(!by.a.length&&!by.h.length)return '';const fx=noConf(w);
  const col=(t,L)=>`<div><div class="rvt">${logo(t,'s')}<b>${esc(t)}</b></div><div class="rvl">${L.sort((a,b)=>(+b.c||0)-(+a.c||0)||a.n.localeCompare(b.n)).map(x=>`<span class="${x.me?'mine':''}">${esc(x.n)}${fx||x.c==null?'':` <b>${esc(x.c)}</b>`}</span>`).join('')||'<span class="sub">Nobody</span>'}</div></div>`;
  return dk(`rv${k}.${w.id}.${g.id}`,'Who picked what',`<div class="rvg">${col(g.away,by.a)}${col(g.home,by.h)}</div>`,false,'rv')}
function confBoard(w,d,proxy){const rows=w.games.map(g=>({g,p:d.picks[g.id]})).filter(x=>x.p&&x.p.t&&x.p.c).sort((a,b)=>b.p.c-a.p.c);if(rows.length<2)return '';const done=wkDone(w);
  const mark=g=>g.winner?(norm(d.picks[g.id].t)===norm(g.winner)?'<span class="pill win">Right</span>':'<span class="pill loss">Wrong</span>'):'';
  return dk(`cb.${w.id}.${done?1:0}`,done?'Your confidence board':'Your confidence board, most sure at the top',rows.map((x,i)=>{const lk=locked(x.g)&&!proxy;return `<div class="cbr ${lk&&!x.g.winner?'lk':''}"><b class="num">${x.p.c}</b>${logo(x.p.t,'s')}<span>${esc(x.p.t)} <span class="sub">over ${esc(sideOf(x.g,x.p.t)==='a'?x.g.home:x.g.away)}</span></span>${lk?mark(x.g):`<button data-mv="up" data-cg="${esc(x.g.id)}" ${i===0?'disabled':''} aria-label="Move ${esc(x.p.t)} up">▲</button><button data-mv="dn" data-cg="${esc(x.g.id)}" ${i===rows.length-1?'disabled':''} aria-label="Move ${esc(x.p.t)} down">▼</button>`}</div>`}).join(''),!done,'cboard')}
async function savePicks(){
  clearTimeout(S.ui.saveT);const d=S.ui.draft;if(!d||!d.pid||!d.dirty||d.saving)return;const w=Object.assign({id:d.wid},S.weeks[d.wid]);const proxy=d.proxy,l=d.lid;
  const old=pickFor(S,l,d.pid,w.id),now=new Date().toISOString(),rev=d.rev;const wk={};
  for(const g of w.games){let p=d.picks[g.id];if(locked(g)&&!proxy){const o=old[g.id];if(o&&o.t)wk[g.id]=o;continue}if(!(p&&p.t))continue;const o=old[g.id];const same=o&&o.t===p.t&&(o.c??null)===(p.c??null);
    const x={t:p.t,c:p.c??null};if(same){if(o.ts)x.ts=o.ts;if(o.cm)x.cm=1}else x.ts=now;if(proxy)x.cm=1;wk[g.id]=x}
  const prev=proxy?(LD(S,l).proxy[d.pid]||{}):{};
  const body={w:{...prev.w,[w.id]:wk},at:{...prev.at,[w.id]:now}};const path=proxy?lpath(l,'proxy')+'/'+d.pid:'picks/'+S.me.uid;
  const was=w.games.every(g=>hasPick(w,old[g.id])),full=w.games.every(g=>hasPick(w,wk[g.id]));d.saving=true;
  try{const res=await S.db.doc(path).set(body);d.saving=false;d.err='';if(res&&res.kept){toast(`${res.kept===1?'One game':res.kept+' games'} had already kicked off, so ${res.kept===1?'that pick':'those picks'} didn’t change.`);d.dirty=false}
    if(d.rev===rev)d.dirty=false;else S.ui.saveT=setTimeout(savePicks,300);
    if(full&&!was&&!proxy&&!d.dirty){toast('That’s all of them. Good luck.');party()}}
  catch(e){d.saving=false;d.err=e&&e.message||'Check your connection.'}
  if(view()==='picks'){S.ui.keepScroll=true;render()}
}

/* ---------- scores ---------- */
function vScores(){
  const wl=weekList(S).filter(w=>(w.games||[]).length);if(!wl.length)return '<div class="card"><div class="empty">No games yet.</div></div>';
  if(!S.ui.week||!S.weeks[S.ui.week])S.ui.week=(curWeek()||lastGraded()).id;
  const w=Object.assign({id:S.ui.week},S.weeks[S.ui.week]);const games=w.games||[],pid=myPid(),mine=pid?pickFor(S,lid(),pid,w.id):{},flat=noConf(w);
  const rows=roster(S,lid()).map(r=>({pid:r.pid,name:r.name,s:wkScore(S,lid(),r.pid,w),pk:pickFor(S,lid(),r.pid,w.id)})).sort((a,b)=>b.s.net-a.s.net||b.s.cor-a.s.cor||a.name.localeCompare(b.name));const pw=potwOf(S,lid(),w);
  const foot=g=>{const p=mine[g.id];if(!p||!p.t)return pid?`<div class="ft2">${locked(g)?'You didn’t pick this one':'You haven’t picked this yet'}</div>`:'';const ok=g.winner&&norm(g.winner)===norm(p.t);const pts=(flat?fixedPts(S,w):+p.c||0)+(g.star?+S.cfg.starBonus||0:0);
    return `<div class="ft2 ${g.winner?ok?'ok':'no':''}">You had ${esc(p.t)}${g.winner?ok?`, +${pts}`:'':flat||!p.c?'':` for ${p.c}`}</div>`};
  let h=`<div class="card"><div class="wkchips">${wl.map(x=>`<button data-wk="${esc(x.id)}" class="${x.id===w.id?'on':''}">${esc(wkShort(x))}</button>`).join('')}</div>
   <div class="ch"><div><h2>${esc(w.label)}</h2><div class="sub">${wkDone(w)?`All ${games.length>1?games.length+' games are':''} final.`.replace('All  final','Final'):`${games.filter(g=>g.winner).length} of ${games.length} final.`}</div></div>${wkDone(w)?`<div class="row">${pid?`<button class="btn ghost" data-act="review" data-week="${esc(w.id)}">My week</button>`:''}<button class="btn ghost" data-act="recap">Share the recap</button></div>`:''}</div>
   <div class="bugs">${games.slice().sort(byLive).map(g=>tkCard(g)+foot(g)+'</div>').join('')}</div>${weekStory(w)}</div>
   <div class="card"><div class="ch"><div><h2>Everyone’s picks</h2><div class="sub">${games.every(locked)?(flat?'':'The small number is how many points they put on it.'):'A blue dot means they’ve picked. You’ll see who at kickoff.'}</div></div></div>
   <div class="scroll" data-sx="mx"><table class="mx"><thead><tr><th>Player</th><th class="n">Points</th>${games.map(g=>`<th><span class="gh">${esc(abbr(g.away))} at ${esc(abbr(g.home))}<small>${g.winner?esc(abbr(g.winner))+' won':esc(gStatus(g)==='live'?clockTxt(g):fmtK(g))}</small></span></th>`).join('')}<th class="n">Right</th></tr></thead><tbody>`;
  h+=rows.map(r=>`<tr class="${r.pid===pid?'mine':''}"><td>${playerLink(r.pid)}</td><td class="n"><b>${r.s.net}</b>${r.s.bonus?` <span class="pill gold">Perfect +${r.s.bonus}</span>`:''}</td>`+games.map(g=>{const p=r.pk[g.id];
     const vis=locked(g)||r.pid===pid;if(!p||!p.t)return '<td class="sub" title="No pick">–</td>';
     if(!vis||p.t==='hidden')return `<td title="Picked, hidden until kickoff"><span class="dot"></span></td>`;
     const cls=(g.winner?(norm(g.winner)===norm(p.t)?'w':'l'):'')+(pw&&pw.pid===r.pid&&pw.gid===g.id?' pwk':'');
     return `<td class="${cls}"><span class="cell"><b>${esc(abbr(p.t))}</b>${flat||!p.c?'':`<span class="num">${esc(p.c)}</span>`}</span></td>`}).join('')+`<td class="n">${r.s.dec?`${r.s.cor} of ${r.s.dec}`:''}</td></tr>`).join('');
  return h+`</tbody></table></div></div>`;
}

/* ---------- player ---------- */
const versus=pid=>{const wl=gradedWeeks().filter(wkDone);return roster(S,lid()).filter(o=>o.pid!==pid).map(o=>{let W=0,L=0,T=0;for(const w of wl){const a=wkScore(S,lid(),pid,w).net,b=wkScore(S,lid(),o.pid,w).net;if(a>b)W++;else if(a<b)L++;else T++}return {o,W,L,T}}).sort((a,b)=>(b.W-b.L)-(a.W-a.L)||a.o.name.localeCompare(b.o.name))};
function vPlayer(pid){
  const p=roster(S,lid()).find(r=>r.pid===pid);if(!p)return '<div class="card"><div class="empty">We couldn’t find that player.</div></div>';
  const st=standings(S,lid()),r=st.find(x=>x.pid===pid),wl=gradedWeeks(),mine=pid===myPid();const max=Math.max(10,...wl.map(w=>wkScore(S,lid(),pid,w).net));
  const avg=w=>{const a=roster(S,lid()).map(x=>wkScore(S,lid(),x.pid,w).net);return a.reduce((s,x)=>s+x,0)/a.length};
  const futHide=(()=>{const k=seasonLockAt();return !mine&&k&&Date.now()<k})();const vs=!mine&&myPid()?versus(myPid()).find(x=>x.o.pid===pid):null;const LV=sickoLevel(pid),run=curStreak(pid),ins=inStreak(pid);
  let h=`<section class="hero"><div class="who">${logo(p.team,'xl')}<div><h1>${esc(p.name)}</h1><dl><div><dt>Favorite Team:</dt><dd>${esc(p.team||'Hasn’t picked one')}</dd></div><div><dt>Heisman pick:</dt><dd>${futHide?'Hidden until the first kickoff':esc(p.heisman||'None')}</dd></div><div><dt>National title pick:</dt><dd>${futHide?'Hidden until the first kickoff':esc(p.natty||'None')}</dd></div></dl></div></div><div class="stat"><b>${nth(r.rank)}</b><span>out of ${st.length}, with ${r.total} points</span></div></section>`;
  const you=mine?'You':esc(p.name.split(' ')[0]);
  const lines=[LV?`${mine?'You’re':you+' is'} ${/^[AEIOU]/.test(LV.name)?'an':'a'} <b>${LV.name}</b>${LV.next?`, ${LV.need} points and badges away from ${LV.next}`:', as high as it goes'}.`:'',run>=3?`Hot right now with <b>${run} straight</b> correct picks.`:'',ins>1?`${mine?'You’ve':you+' has'} had every pick in for <b>${ins} straight weeks</b>.`:'',vs&&(vs.W+vs.L)?`Week by week against you: you’ve won <b>${vs.W}</b>, ${you} has won <b>${vs.L}</b>.`:''].filter(Boolean);
  h+=`<div class="card"><div class="kv"><div><b>${r.dec?pct(r.acc):'0%'}</b><span>of picks right</span></div><div><b>${r.best}</b><span>points in the best week</span></div><div><b>${r.perf}</b><span>${r.perf===1?'perfect week':'perfect weeks'}</span></div><div><b>${r.potw}</b><span>${r.potw===1?'Pick of the Week':'Picks of the Week'}</span></div>${r.pen?`<div><b class="neg">-${r.pen}</b><span>in penalties</span></div>`:''}</div>${lines.length?`<ul class="facts">${lines.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`;
  if(wl.length)h+=`<div class="card"><div class="ch"><div><h3>Points each week</h3>${wl.some(w=>wkScore(S,lid(),pid,w).perfect)?'<div class="sub">Blue bars are perfect weeks.</div>':''}</div></div><div class="bars">${wl.map(w=>{const s=wkScore(S,lid(),pid,w);return `<div title="${esc(w.label)}: ${s.net} points. League average ${avg(w).toFixed(1)}."><em>${s.net}</em><i class="${s.perfect?'pf':''}" style="height:${s.net/max*100}%"></i><small>${esc(w.kind==='reg'?w.n:w.kind==='conf'?'Conf':w.kind==='cfp'?({r1:'R1',qf:'QF',sf:'SF',nc:'Title'})[w.round]:'A–N')}</small></div>`}).join('')}</div>
  ${dk('ww','See it week by week',`<div class="scroll"><table><thead><tr><th>Week</th><th class="n">Points</th><th class="n">Right</th><th class="n">Finished</th><th class="n">League average</th></tr></thead><tbody>`+wl.slice().reverse().map(w=>{const s=wkScore(S,lid(),pid,w);const wr=1+roster(S,lid()).filter(x=>wkScore(S,lid(),x.pid,w).net>s.net).length;const pw=potwOf(S,lid(),w);
    return `<tr><td><button class="lnk wklink" data-week="${esc(w.id)}">${esc(w.label)}</button>${pw&&pw.final&&pw.pid===pid?' <span class="pill gold">Pick of the Week</span>':''}${s.perfect?' <span class="pill cy">Perfect</span>':''}</td><td class="n"><b>${s.net}</b></td><td class="n">${s.cor} of ${s.dec}</td><td class="n">${nth(wr)}</td><td class="n">${avg(w).toFixed(1)}</td></tr>`}).join('')+`</tbody></table></div>`,false)}</div>`;
  h+=statsCards(pid,mine);
  if((p.penalties||[]).length)h+=`<div class="card"><div class="ch"><h3>Penalties</h3></div>${p.penalties.map(x=>`<div class="li"><div class="x">${esc(x.note||'Penalty')}</div><span class="v neg">-${esc(x.pts)}</span></div>`).join('')}</div>`;
  return h+(mine?Site.card():'');
}
function statsCards(pid,mine){
  const led=pickLedger(pid);let h=rankChart(pid);const B=sickoBadges(pid),got=B.filter(b=>b.n);
  h+=`<div class="card"><div class="ch"><div><h3>Badges</h3><div class="sub">${got.length?`${got.length} of ${BADGES.length} earned`:'None yet. Here’s what’s out there.'}</div></div></div><div class="bdg">${got.concat(B.filter(b=>!b.n)).map(b=>`<div class="${b.n?'got':''}">${badgeSvg(b)}${b.n>1?`<span class="ct">${b.n} times</span>`:''}<b>${b.t}</b><small>${b.d}</small></div>`).join('')}</div></div>`;
  if(!led.length)return h;
  const best=led.filter(x=>x.ok).sort((a,b)=>b.c*(b.n-b.same+1)-a.c*(a.n-a.same+1)).slice(0,3),worst=led.filter(x=>!x.ok).sort((a,b)=>b.c-a.c||a.same-b.same).slice(0,3);
  const li=(x,ok)=>`<div class="li">${logo(x.p.t,'s')}<div class="x"><b>${esc(x.p.t)}</b> over ${esc(sideOf(x.g,x.p.t)==='a'?x.g.home:x.g.away)}<div class="sub sm">${esc(wkShort(x.w))}. ${x.same===1?'Nobody else had it.':`${x.same} of ${x.n} had it.`}</div></div><span class="v ${ok?'pos':'neg'}">${ok?'+'+x.c:x.c+' lost'}</span></div>`;
  h+=`<div class="grid2"><div class="card"><div class="ch"><h3>Best calls</h3></div>${best.map(x=>li(x,1)).join('')}</div><div class="card"><div class="ch"><h3>Ones that hurt</h3></div>${worst.map(x=>li(x,0)).join('')}</div></div>`;
  const vs=versus(pid);if(vs.length&&gradedWeeks().length)h+=`<div class="card">${dk('h2h',`${mine?'Your record':'Record'} against everyone`,`<p class="sub cb" style="margin:0;padding-bottom:4px">Who had the better score, week by week.</p><div class="h2r">${vs.map(x=>`<a href="#player-${esc(x.o.pid)}" class="${x.W>x.L?'w':x.W<x.L?'l':''}">${logo(x.o.team,'s')}<span>${esc(x.o.name)}</span><b class="num">${x.W}-${x.L}${x.T?'-'+x.T:''}</b></a>`).join('')}</div>`,false)}</div>`;
  return h;
}
function winnersCard(){const wl=gradedWeeks().filter(w=>wkDone(w)&&w.games.length>1).slice(-5).reverse();if(!wl.length)return '';
  return `<div class="card"><div class="ch"><h3>Who won each week</h3></div>${wl.map(w=>{const x=weekWinners(w);const one=x.who.length===1;
    return `<div class="li"><div class="x">${one?playerLink(x.who[0],`${wkShort(w)}, ${x.best} points`):`<b>${names(x.who.map(i=>pl(i).name),3)}</b><div class="sub sm">Tied in ${esc(wkShort(w))} with ${x.best} points</div>`}</div></div>`}).join('')}</div>`}
const howCard=()=>`<div class="card"><div class="ch"><h3>How it works</h3></div><ol class="hw"><li><b>Pick the winners.</b> The biggest games go up every week. Pick each one before it kicks off.</li><li><b>Put points on them.</b> With 10 games, give each a different number from 1 to 10. Get it right and you score that number, so save 10 for the one you’re surest about.</li><li><b>Talk your talk.</b> Everyone’s picks come out at kickoff. Climb the standings, earn badges, and let them hear about it.</li></ol></div>`;
const pointsCard=()=>{const c=S.cfg,p=c.cfpPoints||{};return `<div class="card"><div class="ch"><h3>How you score</h3></div><ul class="facts"><li>A right pick scores the points you put on it.</li><li>The College GameDay game is worth <b>${+c.starBonus||0} extra</b>.</li><li>Get every game right and that’s <b>${+c.perfectBonus||0} more</b>.</li><li>Army–Navy is one game for a flat <b>5</b>.</li><li>In the playoff, each right pick is worth <b>${p.r1||0}</b> in the first round, <b>${p.qf||0}</b> in the quarterfinals, <b>${p.sf||0}</b> in the semifinals and <b>${p.nc||0}</b> for the title game.${+c.cfpBracketBonus?` Hit every one for ${+c.cfpBracketBonus} more.`:''}</li><li>Your Heisman and national title picks are worth <b>${+league().futuresPts||0} each</b>.</li></ul></div>`};

/* ---------- your week, one card at a time ---------- */
function reviewModal(){const z=S.ui.rv,w=Object.assign({id:z.w},S.weeks[z.w]),pid=myPid();const s=wkScore(S,lid(),pid,w),R=roster(S,lid());const wr=1+R.filter(r=>wkScore(S,lid(),r.pid,w).net>s.net).length;const led=pickLedger(pid).filter(x=>x.w.id===w.id);
  const now=standings(S,lid(),w.n),i=now.findIndex(x=>x.pid===pid),me=now[i],was=standings(S,lid(),prevN(w)).find(x=>x.pid===pid),d=was?was.rank-me.rank:0;const X=[];const ww=weekWinners(w);
  X.push([logo(pl(pid).team,'xl'),`<b class="huge" data-cu="${s.net}">${s.net}</b>`,`points. You got ${s.cor} of ${s.n} right and finished <b>${nth(wr)} of ${R.length}</b>.${s.perfect?' A perfect week!':''}`]);
  const b=led.filter(x=>x.ok).sort((a,b)=>b.c*(b.n-b.same+1)-a.c*(a.n-a.same+1))[0];if(b&&w.games.length>1)X.push([logo(b.p.t,'xl'),'<h3>Your best call</h3>',`<b>${esc(b.p.t)}</b> over ${esc(sideOf(b.g,b.p.t)==='a'?b.g.home:b.g.away)}${hasScore(b.g)?`, ${Math.max(b.g.as,b.g.hs)} to ${Math.min(b.g.as,b.g.hs)}`:''}. ${b.same===1?'You were the only one who had it.':`${b.same} of ${b.n} had it.`}`]);
  const q=led.filter(x=>!x.ok).sort((a,b)=>b.c-a.c||b.same-a.same)[0];if(q&&w.games.length>1)X.push([logo(q.p.t,'xl'),'<h3>The one that hurt</h3>',`<b>${esc(q.p.t)}</b> let you down against ${esc(q.g.winner)}. ${q.same===1?'Nobody else fell for it.':`At least ${pz(q.same-1,'other person','other people')} fell for it too.`}`]);
  const up=now.slice(0,i).reverse().find(x=>x.total>me.total);X.push([`<b class="huge">${nth(me.rank)}</b>`,`<h3>${d>0?`Up ${pz(d,'spot')}`:d<0?`Down ${pz(-d,'spot')}`:'Holding steady'}</h3>`,up?`${esc(up.p.name)} is next, ${pz(up.total-me.total,'point')} ahead of you.`:'You’re leading the whole thing.']);
  if(w.games.length>1)X.push([logo(pl(ww.who[0]).team,'xl'),`<h3>${ww.who.includes(pid)?ww.who.length>1?'You tied for the win':'You won the week':ww.who.length>1?'A tie at the top':esc(pl(ww.who[0]).name)+' won the week'}</h3>`,`${ww.who.length>1?names(ww.who.map(x=>pl(x).name),5)+' finished':ww.who.includes(pid)?'You finished':'Finished'} with ${ww.best} points.`]);
  const k=Math.min(z.i,X.length-1),x=X[k],last=k===X.length-1;
  return `<div class="modal"><div class="card rvw" role="dialog" aria-label="Your week"><div class="ch"><h2>${esc(cap1(wkIn(w)))}</h2>${xbtn}</div><div class="rvb"><div class="in">${x[0]}${x[1]}<p>${x[2]}</p></div></div><div class="dots" aria-hidden="true">${X.map((_,j)=>`<i class="${j===k?'on':''}"></i>`).join('')}</div><div class="savebar">${k?'<button class="btn ghost" data-act="rvback">Back</button>':''}<span class="msg"></span>${last?`<button class="btn" data-act="recap" data-week="${esc(w.id)}">Share the recap</button>`:'<button class="btn" data-act="rvnext">Next</button>'}</div></div></div>`}

/* ---------- commish ---------- */
const CT=()=>[['week','This week',1],['games','Games',S.me.owner],['players','Players',1],['league','League',1],['site','Site',S.me.owner]].filter(t=>t[2]);
function vCommish(){
  if(!isCommish())return '<div class="card"><div class="empty">This page is for the commissioner.</div></div>';
  const sub={logos:'site',sheet:'site'},c=S.ui.ct;const top=sub[c]||c;if(!CT().find(t=>t[0]===top))S.ui.ct='week';
  return `<div class="ctabs">${CT().map(([k,t])=>`<button data-ct="${k}" class="${(sub[S.ui.ct]||S.ui.ct)===k?'on':''}" aria-pressed="${(sub[S.ui.ct]||S.ui.ct)===k}">${t}</button>`).join('')}</div>`+({week:cWeek,games:cGames,players:cPlayers,league:cLeague,site:cSite,logos:cLogos,sheet:cSheet}[S.ui.ct])();
}
/* only what a person has to do, with the button right there */
function commTodo(){
  const L=league(),c=S.cfg,own=S.me.owner,out=[],w=curWeek(),R=roster(S,lid()),now=Date.now(),yr=seasonYear();const add=(t,d,b)=>out.push({t,d,b});
  if(own){
    const sl=Object.entries(S.slate).find(([i,s])=>!((S.weeks[i]||{}).games||[]).length&&now-Date.parse(s.at)<6*864e5);if(sl)add(`Choose the games for ${esc(sl[1].label)}`,'The 10 biggest are already checked. If you don’t get to it, they go up on their own Tuesday at 6pm Central.',`<button class="btn" data-ct="games" data-sw="${esc(sl[0])}">Choose games</button>`);
    if(w&&w.kind==='reg'&&(w.games||[]).length>1&&!w.games.some(g=>g.star)&&w.games.some(g=>!locked(g)))add('Where’s College GameDay this week?',`Tap the game. It’s worth ${+c.starBonus||0} extra.`,`<div class="chips">${w.games.filter(g=>!locked(g)).map(g=>`<button data-act="star" data-w2="${esc(w.id)}" data-gid="${esc(g.id)}">${esc(g.away)} at ${esc(g.home)}</button>`).join('')}</div>`);
    for(const x of weekList(S))for(const g of x.games||[]){if(g.winner)continue;const k=g.kick?Date.parse(g.kick):0;
      if(k&&now-k>6*36e5||g.status==='off')add(g.status==='off'?`${esc(g.away)} at ${esc(g.home)} was ${esc((g.clock||'postponed').toLowerCase())}`:`Who won ${esc(g.away)} at ${esc(g.home)}?`,g.status==='off'?'The week can still finish without it. If it gets played, tap the winner.':'ESPN hasn’t sent a final. Tap the winner and everyone’s scores update.',`<div class="chips"><button data-act="setwin" data-w2="${esc(x.id)}" data-gid="${esc(g.id)}" data-s="a">${esc(g.away)}</button><button data-act="setwin" data-w2="${esc(x.id)}" data-gid="${esc(g.id)}" data-s="h">${esc(g.home)}</button></div>`);
      else if(!g.kick&&g.away&&x.kind!=='cfp')add(`When does ${esc(g.away)} at ${esc(g.home)} start?`,'Picks can’t lock without a kickoff time.',`<button class="btn" data-ct="games" data-ed="${esc(x.id)}">Set the time</button>`)}
    const seeds=(c.cfpSeeds||[]).filter(Boolean).length,conf=weekList(S).find(x=>x.kind==='conf');if(seeds<12&&conf&&wkDone(conf))add('Enter the 12 playoff teams','Pickem builds every round from there, with kickoff times and scores.',`<button class="btn" data-ct="games" data-open="seeds">Enter seeds</button>`);
    if(!c.heismanWinner&&now>Date.UTC(yr,11,13)){const o={};R.forEach(r=>{if(r.heisman)o[norm(r.heisman)]=r.heisman});add('Who won the Heisman?',`Everyone who called it gets ${+L.futuresPts||0} points.`,`<div class="row"><select id="hzSel" aria-label="Heisman winner"><option value="">Choose</option>${Object.values(o).sort().map(v=>`<option>${esc(v)}</option>`).join('')}<option value="Nobody had him">Someone nobody picked</option></select><button class="btn" data-act="sethz">Save</button></div>`)}
  }
  if(c.nattyWinner&&c.heismanWinner&&L.status!=='complete')add('The season’s over. Make it official?','This locks in the prize list on the League page so you can pay people out.','<button class="btn" data-act="endlg">Finalize prizes</button>');
  const owe=R.filter(r=>!r.paid).length;if(+L.buyIn&&owe&&R.length)add(`${pz(owe,'player')} still ${owe===1?'owes':'owe'} the buy-in`,`That’s ${money(owe*L.buyIn)}.`,'<button class="btn ghost" data-ct="players">See who</button>');
  return out}
function cWeek(){
  const w=curWeek(),L=league(),R=roster(S,lid()),T=commTodo();
  let h=`<div class="card"><div class="ch"><div><h2>${T.length?'Needs you':'You’re all caught up'}</h2>${T.length?'':'<div class="sub">Games, scores, grading and playoff rounds run on their own. Anything that needs you will show up here.</div>'}</div></div>${T.map(x=>`<div class="todo"><div><b>${x.t}</b><p>${x.d}</p></div>${x.b}</div>`).join('')}</div>`;
  if(w&&(w.games||[]).length){const open=w.games.filter(g=>!locked(g));if(open.length){const out=R.filter(r=>{const p=pickFor(S,lid(),r.pid,w.id);return open.some(g=>!hasPick(w,p[g.id]))}).sort((a,b)=>a.name.localeCompare(b.name));
      h+=`<div class="card"><div class="ch"><div><h2>${out.length?`${R.length-out.length} of ${R.length} have their picks in`:'Everybody’s picks are in'}</h2>${out.length?'<div class="sub">Tap a name to enter picks for them.</div>':''}</div>${out.length?'<button class="btn" data-act="remind">Copy a reminder</button>':''}</div>${out.length?`<div class="chips cb">${out.map(r=>`<button data-act="pickas" data-pid="${esc(r.pid)}">${esc(r.name)}</button>`).join('')}</div>`:''}</div>`}}
  h+=`<div class="card"><div class="ch"><div><h2>Message the league</h2><div class="sub">It sits at the top of everyone’s Home page until you take it down.</div></div></div><div class="cb"><textarea id="lgNote" maxlength="400" aria-label="Message" placeholder="Pay me or your picks don’t count.">${esc(L.note&&L.note.t||'')}</textarea><div class="row mt"><button class="btn" data-act="note">${L.note&&L.note.t?'Update':'Post it'}</button>${L.note&&L.note.t?'<button class="btn ghost" data-act="unnote">Take it down</button>':''}</div></div></div>`;
  const late=lateList();if(late.length)h+=`<div class="card">${dk('late',`${pz(late.length,'pick')} came in after kickoff earlier this season`,`<p class="sub cb" style="margin:0">Picks can’t be saved late anymore, so this list won’t grow. ${S.cfg.voidLate!==false?'These score 0.':'These still count.'} ${S.me.owner?`<button class="lnk" data-act="togvoid">${S.cfg.voidLate!==false?'Count them':'Score them 0'}</button>`:''}</p>${late.map(x=>`<div class="li"><div class="x">${playerLink(x.r.pid,`${x.w.label}, ${x.p.t}${x.p.c?' for '+x.p.c:''}`)}</div><button class="btn ghost" data-act="addpen" data-pid="${esc(x.r.pid)}" data-note="${esc('Late pick, '+x.w.label)}">Penalize</button></div>`).join('')}`,false)}</div>`;
  return h}
const gameLine=g=>{const st=gStatus(g);if(st==='final'){const a=norm(g.winner)===norm(g.away);return hasScore(g)?`${g.winner} won ${a?g.as:g.hs} to ${a?g.hs:g.as}`:`${g.winner} won`}return st==='live'?`${clockTxt(g)}${hasScore(g)?`, ${g.as} to ${g.hs}`:''}`:st==='off'?g.clock:fmtK(g,1)};
function cGames(){
  const wl=weekList(S);if(!S.ui.edWeek||!S.weeks[S.ui.edWeek])S.ui.edWeek=(curWeek()||{}).id;const w=S.ui.edWeek&&Object.assign({id:S.ui.edWeek},S.weeks[S.ui.edWeek]);const seeds=S.cfg.cfpSeeds||[],ns=seeds.filter(Boolean).length;
  let h=cSlate();
  if(w){h+=`<div class="card"><div class="ch"><div><h2>Fix a game</h2><div class="sub">Scores and winners come in from ESPN. Open a game only if something’s wrong.</div></div><select id="edSel" aria-label="Week">${wl.map(x=>`<option value="${esc(x.id)}" ${x.id===w.id?'selected':''}>${esc(x.label)}</option>`).join('')}</select></div><div id="edGames">`;
    h+=(w.games||[]).map((g,i)=>{const f=g.fav||favSide(g)||'';const win=g.winner?(norm(g.winner)===norm(g.away)?'a':'h'):'';const F=(l,x)=>`<label class="f"><span class="lab">${l}</span>${x}</label>`;const I=(k,v,t='text',x='')=>`<input type="${t}" data-k="${k}" value="${esc(v??'')}" ${x}>`;
      return dk(`g.${w.id}.${g.id}`,`<span class="x"><b>${g.away||g.home?`${esc(g.away||'?')} at ${esc(g.home||'?')}`:'New game'}</b><span class="sub">${g.away?esc(gameLine(g)):'Fill in the teams'}${g.star?'. College GameDay':''}</span></span>`,`<div class="gb">
      <div class="f"><span class="lab">Who won?</span><div class="wbtn" data-win="${win}"><button type="button" data-w="a" class="${win==='a'?'on':''}">${esc(g.away||'Away')}</button><button type="button" data-w="h" class="${win==='h'?'on':''}">${esc(g.home||'Home')}</button><button type="button" data-w="" class="${!win?'on':''}">Not final yet</button></div></div>
      <div class="fg">${F(esc(g.away||'Away')+' score',I('as',g.as,'number'))}${F(esc(g.home||'Home')+' score',I('hs',g.hs,'number'))}${F('Kickoff, your time',I('kick',toLocal(g.kick),'datetime-local'))}</div>
      <label class="tog"><input type="checkbox" data-k="star" ${g.star?'checked':''}> College GameDay is here</label>
      ${dk(`gx.${w.id}.${g.id}`,'Teams, ranks and the line',`<div class="fg mt">${F('Away team',I('away',g.away,'text','list="teamList"'))}${F('Rank',I('ar',g.ar,'number'))}${F('Home team',I('home',g.home,'text','list="teamList"'))}${F('Rank',I('hr',g.hr,'number'))}${F('Favorite',`<select data-k="fav"><option value="" ${!f&&g.fav!=='pk'?'selected':''}>Not set</option><option value="a" ${f==='a'?'selected':''}>Away</option><option value="h" ${f==='h'?'selected':''}>Home</option><option value="pk" ${g.fav==='pk'?'selected':''}>Toss-up</option></select>`)}${F('By how many',I('spread',spreadOf(g)||'','number','step="0.5"'))}${F('Label, like Rivalry',I('tag',g.tag))}</div>`,!g.away)}
      <div class="row"><button class="btn" data-act="saveweek">Save</button><button class="btn ghost" data-act="delgame" data-i="${i}">Remove this game</button></div></div>`,!g.away,'gc" data-i="'+i)}).join('');
    h+=`</div><div class="cb row"><button class="btn ghost" data-act="addgame">Add a game</button><button class="btn ghost" data-act="newweek">Add a week</button></div>
    ${dk('wk2','Rename the week'+(noConf(w)?'':' or choose its Pick of the Week'),`<div class="cb"><div class="fg"><div class="f"><label for="wLabel">Week name</label><input id="wLabel" type="text" value="${esc(w.label)}"></div>${noConf(w)?'':`<div class="f"><label for="wPotw">Pick of the Week</label><select id="wPotw"><option value="">Let Pickem choose</option>${roster(S,lid()).slice().sort((a,b)=>a.name.localeCompare(b.name)).map(r=>`<option value="${esc(r.pid)}" ${(league().potw||{})[w.id]===r.pid?'selected':''}>${esc(r.name)}</option>`).join('')}</select></div>`}</div><button class="btn mt" data-act="saveweek">Save</button></div>`,false)}</div>`}
  h+=`<div class="card">${dk('seeds',ns===12?'Playoff seeds':'Enter the playoff seeds',`<div class="cb"><p class="sub" style="margin-top:0">Once all 12 are in, Pickem sets up each round as the last one finishes.</p><div class="fg">${Array.from({length:12},(_,i)=>`<div class="f"><label for="sd${i}">No. ${i+1}</label><input id="sd${i}" type="text" list="teamList" value="${esc(seeds[i]||'')}"></div>`).join('')}</div><div class="row mt"><button class="btn" data-act="saveseeds">Save seeds</button><button class="btn ghost" data-act="buildround">Set up the next round now</button></div></div>`,false)}</div>`;
  return h}
function cSlate(){
  const ids=Object.keys(S.slate).filter(i=>!CFP.some(c=>c.id===i)).sort();const reg=weekList(S).filter(w=>w.kind==='reg'||w.kind==='conf');const over=reg.some(w=>w.kind==='conf'&&w.games.length);if(!S.ui.sw||!S.slate[S.ui.sw])S.ui.sw=ids.slice(-1)[0];
  const sl=S.slate[S.ui.sw],wk=S.weeks[S.ui.sw];const fresh=sl&&!(wk&&(wk.games||[]).length)&&Date.now()-Date.parse(sl.at)<8*864e5;const started=wk&&(wk.games||[]).some(locked);
  const nx=nextWeekGuess();const pull=`<div class="cb"><p class="sub" style="margin-top:0">Pickem does this on its own every Monday. Use this if you want a week early.</p><div class="fg"><div class="f"><label for="esN">Week number</label><input id="esN" type="number" min="1" max="15" value="${nx.n}"></div><div class="f"><label for="esD">First day of that week</label><input id="esD" type="date" value="${nx.d}"></div></div><button class="btn mt" data-act="espnpull">Get the games</button></div>`;
  if(!sl||over&&!fresh)return over?'':`<div class="card">${dk('pull','Get next week’s games from ESPN',pull,!reg.length)}</div>`;
  if(!S.ui.ssel||S.ui.ssel.w!==S.ui.sw){const have=new Set(((wk&&wk.games)||[]).map(g=>norm(g.away)+'@'+norm(g.home)));S.ui.ssel={w:S.ui.sw,on:{}};(sl.cands||[]).forEach(c=>{if(have.has(norm(c.away)+'@'+norm(c.home))||(!have.size&&c.pre))S.ui.ssel.on[c.id]=1})}
  const on=S.ui.ssel.on,n=Object.keys(on).length;const cands=(sl.cands||[]).slice().sort((a,b)=>Math.min(+a.ar||99,+a.hr||99)-Math.min(+b.ar||99,+b.hr||99));
  return `<div class="card">${dk('slate',fresh?`Choose the games for ${esc(sl.label)}`:`Swap games in ${esc(sl.label)}`,`<p class="sub cb" style="margin:0">${esc(sl.note||'')}</p>${cands.map(c=>`<label class="slc ${on[c.id]?'on':''}"><input type="checkbox" data-sc="${esc(c.id)}" ${on[c.id]?'checked':''}><span class="tms">${logo(c.away,'s')}<b>${c.ar?`<span class="rk">${esc(c.ar)}</span>`:''}${esc(c.away)}</b> at ${logo(c.home,'s')}<b>${c.hr?`<span class="rk">${esc(c.hr)}</span>`:''}${esc(c.home)}</b></span><span class="sub">${esc([c.kick?new Date(c.kick).toLocaleString([], {weekday:'short',hour:'numeric',minute:'2-digit'}):'Time not set',c.tv?'on '+c.tv:'',favTxt(c)].filter(Boolean).join(', '))}</span></label>`).join('')}<div class="savebar"><span class="msg">${pz(n,'game')} chosen${n===10?'':', most weeks have 10'}</span><button class="btn" data-act="buildslate">${fresh?'Post the week':'Save changes'}</button></div>`,fresh&&!started)}
   ${over?'':dk('pull','Get a different week from ESPN',pull,false)}</div>`;
}
function cPlayers(){
  const D=LD(S,lid()).players,rs=roster(S,lid()).slice().sort((a,b)=>a.name.localeCompare(b.name)),L=league();const paid=rs.filter(r=>r.paid).length,inn=rs.filter(r=>r.uid).length;
  return `<div class="card"><div class="ch"><div><h2>${pz(rs.length,'player')}</h2><div class="sub">${inn===rs.length?'Everyone has signed in.':`${inn} signed in so far.`}${+L.buyIn?` ${paid} of ${rs.length} have paid.`:''}</div></div><div class="row"><button class="btn" data-act="copycode">Copy the invite</button><button class="btn ghost" data-act="addplayer">Add a player</button></div></div>
  ${rs.map(r=>{const p=D[r.pid];const pens=(r.penalties||[]);const own=((p||{}).penalties||[]).length;
    return `<div class="plr">${dk('pl.'+r.pid,`${logo(r.team)}<span class="x"><b>${esc(r.name)}</b><span class="sub">${r.uid?'Signed in':'Hasn’t signed in yet'}${pens.length?`, ${pens.reduce((a,x)=>a+(+x.pts||0),0)} points in penalties`:''}</span></span>`,`<div class="gb">${p?`<div class="fg" data-pid="${esc(r.pid)}"><div class="f"><label>Name<input type="text" data-k="name" value="${esc(p.name)}"></label></div><div class="f"><label>Favorite team<input type="text" data-k="team" list="teamList" value="${esc(p.team||'')}"></label></div><div class="f"><label>Heisman pick<input type="text" data-k="heisman" value="${esc(p.heisman||'')}"></label></div><div class="f"><label>National title pick<input type="text" data-k="natty" list="teamList" value="${esc(p.natty||'')}"></label></div></div>`:'<p class="sub" style="margin:0">They joined on their own, so they keep their own details.</p>'}
      ${pens.length?`<div class="chips">${pens.map((x,j)=>`<span class="pen">-${esc(x.pts)}, ${esc(x.note||'Penalty')} <button class="lnk" data-act="delpen" data-pid="${esc(r.pid)}" data-j="${j}" data-own="${own}">Remove</button></span>`).join('')}</div>`:''}
      <div class="row">${p?`<button class="btn" data-act="saveplayer" data-pid="${esc(r.pid)}">Save</button>`:''}<button class="btn ghost" data-act="pickas" data-pid="${esc(r.pid)}">Enter their picks</button><button class="btn ghost" data-act="addpen" data-pid="${esc(r.pid)}">Add a penalty</button>${r.uid&&S.me.owner&&r.uid!==S.me.uid?`<button class="btn ghost" data-site="reset" data-uid="${esc(r.uid)}">Reset password</button><button class="btn ghost" data-act="unlink" data-uid="${esc(r.uid)}" data-nm="${esc(r.name)}">${p?'Disconnect their sign-in':'Remove from league'}</button>`:''}</div></div>`,false)}${+L.buyIn?`<label class="paid"><input type="checkbox" data-paid="${esc(r.pid)}" ${r.paid?'checked':''}> Paid</label>`:''}</div>`}).join('')||'<div class="empty">Nobody yet. Copy the invite and drop it in the group chat.</div>'}</div>`;
}
function cLeague(){const L=league(),c=S.cfg;const num=(id,l,v)=>`<div class="f"><label for="${id}">${l}</label><input id="${id}" type="number" value="${esc(v)}"></div>`;const p=c.cfpPoints||{};
  return `<div class="card"><div class="ch"><h2>Your league</h2></div><div class="cb"><div class="lpbox">${L.pic?`<img class="lpicL" src="/_blob/${esc(L.pic)}" alt="">`:`<span class="ph">${esc(initials(L.name))}</span>`}<label class="btn ghost">${L.pic?'Change the photo':'Add a photo'}<input type="file" accept="image/*" class="hide" data-lpic="1"></label>${L.pic?'<button class="lnk" data-act="rmlpic">Remove</button>':''}</div>
   <div class="fg mt"><div class="f"><label for="lgN">League name</label><input id="lgN" type="text" value="${esc(L.name)}"></div>
   <div class="f"><label for="lgC">Invite code</label><input id="lgC" type="text" value="${esc(L.code||'')}" class="up"></div>
   <div class="f"><label for="lgB">Buy-in ($)</label><input id="lgB" type="number" min="0" value="${esc(L.buyIn??'')}"></div>
   <div class="f"><label for="lgP">Prizes, as a % of the pot</label><input id="lgP" type="text" value="${esc((L.payouts||[]).join(', '))}"></div></div>
   <div class="f mt"><span class="lab">Heisman and national title picks</span><div class="seg">${[5,10].map(v=>`<button type="button" data-lfp="${v}" class="${(+L.futuresPts||10)===v?'on':''}">${v} points each</button>`).join('')}</div></div>
   <div class="f mt"><label for="lgR">House rules</label><textarea id="lgR" placeholder="Last place buys wings.">${esc(L.rules||'')}</textarea></div>
   <button class="btn mt" data-act="saveleague">Save</button>${L.status==='complete'?'<button class="btn ghost mt" data-act="reoplg" style="margin-left:10px">Reopen the season</button>':''}</div></div>
  ${S.me.owner?`<div class="card">${dk('score','Change how scoring works',`<div class="cb"><p class="sub" style="margin-top:0">This applies to every league on the site, and it rescores the whole season.</p><div class="fg">${num('cStar','College GameDay bonus',c.starBonus??3)}${num('cPerf','Perfect week bonus',c.perfectBonus??10)}${num('cR1','Playoff first round',p.r1??5)}${num('cQF','Quarterfinals',p.qf??5)}${num('cSF','Semifinals',p.sf??10)}${num('cNC','Title game',p.nc??15)}${num('cBB','Perfect bracket bonus',+c.cfpBracketBonus||0)}<div class="f"><label for="cHW">Heisman winner</label><input id="cHW" type="text" value="${esc(c.heismanWinner||'')}"></div><div class="f"><label for="cNW">National champion</label><input id="cNW" type="text" list="teamList" value="${esc(c.nattyWinner||'')}"></div></div><button class="btn mt" data-act="savecfg">Save scoring</button></div>`,false)}</div>`:''}`}
function cSite(){const y=+(S.cfg.season||seasonYear()),done=((S.weeks.w19||{}).games||[])[0]?.winner;const row=(t,d,b)=>`<div class="li"><div class="x"><b>${t}</b><div class="sub">${d}</div></div>${b}</div>`;const nl=Object.keys(S.logos||{}).length;
  return `<div class="card"><div class="ch"><h2>Site</h2></div>${row('Logos and helmets',`${nl} logos uploaded.`,'<button class="btn ghost" data-ct="logos">Open</button>')}${row('Google Sheet',SHEET.on?'On. Picks and winners stay matched both ways.':'Off. Pickem works fine without it.','<button class="btn ghost" data-ct="sheet">Open</button>')}${row('Backup','One file with every pick, player and photo. Keep it private.','<button class="btn ghost" data-site="backup">Download</button>')}${row(`Start the ${y+1} season`,done?`Saves the ${y} standings, then clears picks, games and payments. Players and logos stay.`:'You can do this once the title game is final.',`<button class="btn ghost" data-act="newseason" ${done?'':'disabled'}>Start</button>`)}</div>`}
const seasonModal=()=>{const y=+(S.cfg.season||seasonYear());return `<div class="modal"><div class="card" role="alertdialog" aria-label="Start a new season"><div class="ch"><h2>Start the ${y+1} season?</h2>${xbtn}</div><div class="cb"><p style="margin-top:0">Every league’s ${y} standings are saved under Past seasons. Then all picks, games, penalties and payments are cleared for ${y+1}. Everyone keeps their sign-in and says yes to the new season.</p><p><b>Download a backup first.</b> This can’t be undone from here.</p><button class="btn ghost" data-site="backup">Download a backup</button><div class="f mt"><label for="nsY">Type ${y+1} to confirm</label><input id="nsY" type="text" inputmode="numeric" autocomplete="off"></div></div><div class="savebar"><span class="msg"></span><button class="btn danger" data-act="newseason2">Clear and start ${y+1}</button></div></div></div>`};
/* ---------- league ---------- */
function vLeague(){
  const L=league(),R=roster(S,lid()),st=standings(S,lid()),buy=+L.buyIn||0,paid=R.filter(r=>r.paid).length,pays=L.payouts||[],done=L.status==='complete',cm=isCommish();const pot=buy*(done?paid:R.length);
  let h=`<section class="hero"><div class="who">${L.pic&&/^[\w.-]+$/.test(L.pic)?`<img class="lpicL" src="/_blob/${esc(L.pic)}" alt="">`:''}<div><h1>${esc(L.name)}</h1><p class="sub">${pz(R.length,'player')}. The invite code is <b class="code">${esc(L.code||'not set')}</b></p><div class="row"><button class="btn" data-act="copycode">Copy the invite</button>${myMemb()?'':'<button class="btn ghost" data-act="joinCur">Join this league</button>'}</div></div></div>${buy?`<div class="stat"><b>${money(buy*paid)}</b><span>collected from ${paid} of ${R.length} players</span></div>`:''}</section><div class="grid"><div>`;
  if(buy&&pays.length)h+=`<div class="card"><div class="ch"><div><h2>${done?'Final prizes':'If the season ended today'}</h2><div class="sub">${money(buy)} each${done?'':`, ${money(pot)} if everyone pays`}.</div></div></div>${pays.map((p,i)=>{const r=st[i],sent=r&&L.paidOut&&L.paidOut[r.pid];return `<div class="li"><b class="plc">${nth(i+1)}</b><div class="x">${r?playerLink(r.pid,r.total+' points'):''}</div><span class="v">${money(pot*p/100)}</span>${done&&r?(sent?'<span class="pill win">Paid</span>':cm?`<button class="btn ghost" data-act="markout" data-pid="${esc(r.pid)}">Mark paid</button>`:''):''}</div>`}).join('')}</div>`;
  h+=futuresBoard()+pastSeasons()+`</div><div>`;if(L.rules)h+=`<div class="card"><div class="ch"><h3>House rules</h3></div><div class="cb rules">${esc(L.rules)}</div></div>`;
  return h+pointsCard()+`</div></div>`}
function futuresCard(){
  const m=myMemb(),pid=myPid();if(!m||!pid)return '';const L=league(),p=pl(pid),lockAt=seasonLockAt(),lk=lockAt&&Date.now()>=lockAt,fp=+L.futuresPts||0;
  const out=(v,w)=>w?(v&&norm(v)===norm(w)?`<span class="pill win">Called it, +${fp}</span>`:'<span class="pill">Missed</span>'):'';
  if(lk)return `<div class="card futc"><div class="ch"><div><h3>Your season picks</h3><div class="sub">Worth ${fp} points each.</div></div></div><div class="fgrid"><div class="ft">${logoId('Heisman')?heismanMark():''}<div class="x"><small>To win the Heisman</small><b>${esc(p.heisman||'You didn’t pick one')}</b></div>${out(p.heisman,S.cfg.heismanWinner)}</div><div class="ft">${p.natty?logo(p.natty,'l'):''}<div class="x"><small>To win it all</small><b>${esc(p.natty||'You didn’t pick one')}</b></div>${out(p.natty,S.cfg.nattyWinner)}</div></div></div>`;
  return `<div class="card futc"><div class="ch"><div><h3>Two picks for the whole season</h3><div class="sub">Worth ${fp} points each. ${lockAt?`They lock at the first kickoff, in ${until(lockAt-Date.now())}.`:'They lock at the first kickoff.'}</div></div></div><div class="cb"><div class="fg"><div class="f"><label for="fuH">Who wins the Heisman?</label><input id="fuH" type="text" value="${esc(p.heisman||'')}"></div><div class="f"><label for="fuN">Who wins the national title?</label><input id="fuN" type="text" list="teamList" value="${esc(p.natty||'')}"></div></div><button class="btn mt" data-act="savefut">Save</button></div></div>`}
function futuresBoard(){
  const lockAt=seasonLockAt();if(!lockAt||Date.now()<lockAt)return `<div class="card"><div class="ch"><h3>Season picks</h3></div><div class="cb sub">Everyone’s Heisman and title picks come out at the first kickoff.</div></div>`;
  const R=roster(S,lid());const tally=k=>{const o={};R.forEach(r=>{const v=(r[k]||'').trim();if(v){const n=norm(v);o[n]=o[n]||{v,c:0};o[n].c++}});return Object.values(o).sort((a,b)=>b.c-a.c)};
  const col=(t,k,win)=>`<div><b>${t}</b>${tally(k).slice(0,6).map(x=>`<div class="fb">${k==='natty'?logo(x.v,'s'):''}<span>${esc(x.v)}</span>${win&&norm(win)===norm(x.v)?'<span class="pill win">Won</span>':''}<span class="sub">${pz(x.c,'pick')}</span></div>`).join('')||'<p class="sub">No picks</p>'}</div>`;
  return `<div class="card"><div class="ch"><h3>Who the league is riding with</h3></div><div class="cb two">${col('For the Heisman','heisman',S.cfg.heismanWinner)}${col('To win it all','natty',S.cfg.nattyWinner)}</div></div>`}
function pastSeasons(){const ys=Object.values(S.seasons||{}).filter(s=>s.leagues&&s.leagues[lid()]).sort((a,b)=>b.year-a.year);if(!ys.length)return '';
  return `<div class="card"><div class="ch"><h3>Past seasons</h3></div>${ys.map(s=>{const st=s.leagues[lid()].standings||[];return dk('ps.'+s.year,`<span class="x"><b>${s.year}</b><span class="sub">${st[0]?`Won by ${esc(st[0].name)} with ${st[0].total} points`:''}</span></span>`,`<table><tbody>${st.map(r=>`<tr><td class="n rkcol">${r.rank}</td><td>${esc(r.name)}</td><td class="n">${r.total}</td><td class="n">${r.acc}%</td></tr>`).join('')}</tbody></table>`,false)}).join('')}</div>`}
/* trash talk */
function talkCard(){
  const all=feed(),msgs=all.slice(0,S.ui.chatAll?60:6);const can=!!myPid();const pidOf=uid=>{const m=S.members[uid];return m&&m.leagues&&m.leagues[lid()]&&m.leagues[lid()].pid};
  return `<div class="card talk"><div class="ch"><h2>Trash talk</h2></div>${can?`<div class="cb tin"><input id="chatIn" type="text" maxlength="280" placeholder="Say something you’ll regret by Saturday" aria-label="Your message"><button class="btn" data-act="post">Post</button></div>`:''}
   ${msgs.map(m=>{const pid=pidOf(m.uid);const p=pid?pl(pid):{name:S.names[m.uid]||'Player',team:''};const rc=rxCount(m.key);
     return `<div class="msg"><span class="av">${logoId(p.team)?logo(p.team):esc(initials(p.name))}</span><div class="x"><div><b>${esc(p.name)}</b> <span class="sub sm">${esc(ago(m.at))}</span>${m.uid===S.me.uid?` <button class="lnk" data-act="delmsg" data-id="${esc(m.id)}">Delete</button>`:''}</div><div class="tx">${esc(m.t)}</div>
     <div class="rx">${RX.map(e=>`<button class="${rc.mine===e?'on':''} ${rc.o[e]?'':'z'}" data-rx="${esc(m.key)}" data-e="${e}" aria-label="React ${e}">${e}${rc.o[e]?` <span>${rc.o[e]}</span>`:''}</button>`).join('')}</div></div></div>`}).join('')||'<div class="empty">It’s quiet. Somebody say something.</div>'}${all.length>msgs.length?'<div class="cb"><button class="lnk" data-act="chatall">Show older messages</button></div>':''}</div>`}
function recapModal(){const w=Object.assign({id:S.ui.week},S.weeks[S.ui.week]);const d=recapData(w),L=league();
  return `<div class="modal"><div class="card" role="dialog" aria-label="Weekly recap"><div class="ch"><h2>Share the recap</h2>${xbtn}</div><div class="body"><div class="cb">
   <div class="rcp" id="rcp"><div class="rt">${esc(cap1(wkIn(w)))}</div><div class="rh">${esc(L.name)}</div>
    <div class="rp">${d.sc.slice(0,3).map((x,i)=>`<div class="r${i+1}">${logo(x.r.team,i?'':'l')}<b>${esc(x.r.name)}</b><span>${x.s.net}</span></div>`).join('')}</div>
    <ul>${recapLines(w,d).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><p class="sub sm" style="margin:0">Screenshot it for the group chat, or copy it as text.</p></div></div><div class="savebar"><span class="msg"></span><button class="btn" data-act="copyrecap">Copy as text</button></div></div></div>`}
function recapLines(w,d){const t=noConf(w)&&w.games.length>1?toughest(w):null;return [
  d.pw?`Pick of the Week: ${pl(d.pw.pid).name}, with ${d.pw.conf} on ${d.pw.team}${d.pw.k===1?' when nobody else had them':` when only ${d.pw.k} of ${d.pw.n} did`}.`:'',
  t&&t.who.length<t.n?`Toughest call: ${t.g.winner}. Only ${t.who.length} of ${t.n} had it.`:'',
  d.perf.length&&w.games.length>1?`Perfect: ${d.perf.map(x=>x.r.name).join(', ')}.`:'',
  d.mv&&d.mv.d>0?`${d.mv.x.p.name} climbed ${pz(d.mv.d,'spot')} to ${nth(d.mv.x.rank)}.`:'',
  d.bad&&d.bad.c?`${d.bad.r.name} put ${d.bad.c} on ${d.bad.t}. Ouch.`:'',
  d.leader?`${d.leader.p.name} leads the season with ${d.leader.total}.`:''].filter(Boolean)}
function recapText(){const w=Object.assign({id:S.ui.week},S.weeks[S.ui.week]);const d=recapData(w);
  return [`${league().name}: ${cap1(wkIn(w))}`,...d.sc.slice(0,3).map((x,i)=>`${['🥇','🥈','🥉'][i]} ${x.r.name}, ${x.s.net}`),'',...recapLines(w,d),APP_URL].join('\n')}
function render(){
  S._m={};let v=view();
  if(!['start','home','picks','scores','standings','bracket','league','commish','player'].includes(v))v='home';
  if(S.loaded&&!league()&&v!=='start')v='start';
  document.querySelectorAll('#tabs a,#bnav a').forEach(a=>{const on=a.dataset.v===v;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#tabs').classList.toggle('hide',v==='start');renderTicker();renderTop();
  const app=$('#app');if(!S.loaded){app._h='';app.innerHTML=`<div class="empty">${esc(S.ui.loadNote||'Loading your league…')}</div>`;return}
  if(S.ui.joinHash&&Object.keys(S.leagues).length){const c=S.ui.joinHash;S.ui.joinHash=null;const e2=Object.entries(S.leagues).find(([,l])=>(l.code||'').toUpperCase()===c);if(e2){const mine=S.members[S.me.uid]?.leagues?.[e2[0]];S.ui.lid=e2[0];history.replaceState(null,'',mine&&mine.agreedAt?'#home':'#start');v=mine&&mine.agreedAt?'home':'start';if(!(mine&&mine.agreedAt))setTimeout(()=>openJoin(e2[0]),0)}else toast('That invite link doesn’t work anymore. Ask for a new one.')}
  const html=(S.ui.loadNote?`<div class="note">${esc(S.ui.loadNote)}</div>`:'')+(['scores','standings'].includes(v)?lastChance():'')+
    ({start:vStart,home:vHome,picks:vPicks,scores:vScores,standings:vStandings,bracket:vBracket,league:vLeague,commish:vCommish}[v]||(()=>vPlayer((location.hash||'').slice(8))))()+TEAMLIST;
  if(app._h!==html){const y=scrollY,keep={},sx=[...app.querySelectorAll('.wkchips,.scroll,.ctabs,.bk')].map(e=>e.scrollLeft);
    for(const i of ['chatIn','fuH','fuN','joinCode','lgNote'])if(document.getElementById(i))keep[i]=document.getElementById(i).value;const fid=document.activeElement&&document.activeElement.id;
    app._h=html;app.innerHTML=html;
    if(S.ui.keepScroll){scrollTo(0,y);[...app.querySelectorAll('.wkchips,.scroll,.ctabs,.bk')].forEach((e,i)=>{if(sx[i])e.scrollLeft=sx[i]});
      for(const i in keep){const el=document.getElementById(i);if(el&&keep[i])el.value=keep[i]}if(fid&&fid!=='app'){const el=document.getElementById(fid);if(el&&app.contains(el)){el.focus({preventScroll:true});try{el.setSelectionRange(el.value.length,el.value.length)}catch(_){}}}}
    if(!S.ui.keepScroll){const c=app.querySelector('.wkchips .on');if(c)c.parentNode.scrollLeft=c.offsetLeft-c.parentNode.clientWidth/2}}
  S.ui.keepScroll=false;if(S.ui.lastV!==location.hash){S.ui.lastV=location.hash;countUp()}
  $('#modal').innerHTML=S.ui.modal?S.ui.modal():'';
}

Site.redraw=()=>{S.ui.keepScroll=true;render()};
boot();
