// The scoring rules. The page and the server both use this one file.
const ALIAS={'tennesse':'tennessee','virgina':'virginia','nebraksa':'nebraska','north dakota state':'ndsu'};
const norm=t=>{t=String(t||'').replace(/^#\d+\s*/,'').trim().toLowerCase();return ALIAS[t]||t};
const LINE_ALIAS={'ta&m':'texas a&m','tamu':'texas a&m','ndst':'ndsu','bois':'boise state','boise':'boise state','bsu':'boise state','eastern':'eastern michigan','bama':'alabama','ala':'alabama','wake':'wake forest','uk':'kentucky','nu':'northwestern','afa':'air force','ind':'indiana','iu':'indiana','gas':'georgia southern','tol':'toledo','unm':'new mexico','mia':'miami','uga':'georgia','okst':'oklahoma state','fla':'florida','ou':'oklahoma','tenn':'tennessee','mich':'michigan','miz':'missouri','psu':'penn state','ore':'oregon','ill':'illinois','msst':'mississippi state','tex':'texas','sc':'south carolina','clem':'clemson','lou':'louisville','asu':'arizona state','ttu':'texas tech','uva':'virginia','vt':'virginia tech','nd':'notre dame','osu':'ohio state','ksu':'kansas state','mem':'memphis','miss':'ole miss','stanford':'stanford','liberty':'liberty','fsu':'florida state','aub':'auburn','hou':'houston','unlv':'unlv','mich st':'michigan state'};
function favSide(g){
  if(g.fav==='a'||g.fav==='h')return g.fav;if(g.fav==='pk')return null;
  const m=String(g.line||'').match(/^\s*(.+?)\s*-\s*[\d.]+\s*$/);if(!m)return null;
  const k=m[1].toLowerCase(),t=LINE_ALIAS[k]||k;
  for(const s of ['a','h']){const n=norm(s==='a'?g.away:g.home);if(n===t||n.startsWith(t+' ')||n.replace(/[^a-z]/g,'')===t.replace(/[^a-z]/g,''))return s}
  return null;
}
function spreadOf(g){if(g.spread!=null&&g.spread!=='')return Math.abs(+g.spread);const m=String(g.line||'').match(/-?\s*([\d.]+)\s*$/);return m?+m[1]:0}
function weekList(S){return Object.entries(S.weeks).map(([id,w])=>Object.assign({id},w)).sort((a,b)=>a.n-b.n)}
function LD(S,lid){return S.L[lid]||(S.L[lid]={players:{},archive:{},proxy:{},side:{}})}
/* A league only counts the weeks since it started, so one made in October doesn't inherit September. */
function leagueWeeks(S,lid){const L=S.leagues[lid]||{},st=S.weeks[L.startWeek],n=st?st.n:-1;return weekList(S).filter(w=>w.n>=n)}
const gLocked=g=>!!(g.kick&&Date.now()>=Date.parse(g.kick))||!!g.winner||g.status==='live';
function linkedUid(S,lid,pid){let best=null,bt='';for(const [uid,m] of Object.entries(S.members)){const x=m&&m.leagues&&m.leagues[lid];if(x&&x.pid===pid){const t=x.joinedAt||'';if(!best||t<bt){best=uid;bt=t}}}return best}
function roster(S,lid){
  const M=S._m,key='ro|'+lid;if(M&&M[key])return M[key];
  const out=[];const d=LD(S,lid);
  const fut=(o,x)=>{if(x&&x.fut){if(x.fut.h)o.heisman=x.fut.h;if(x.fut.n)o.natty=x.fut.n;o.futAt=x.fut.at||''}return o};
  for(const [pid,p] of Object.entries(d.players)){const uid=linkedUid(S,lid,pid);const x=uid&&S.members[uid]&&S.members[uid].leagues&&S.members[uid].leagues[lid];out.push(fut(Object.assign({pid},p,{uid}),x))}
  for(const [uid,m] of Object.entries(S.members)){const x=m&&m.leagues&&m.leagues[lid];if(x&&x.self&&x.pid)out.push(fut({pid:x.pid,name:x.name||'Player',team:x.team||'',heisman:x.heisman||'',natty:x.natty||'',potwBase:0,penalties:[],uid,self:true,paid:!!x.paid},x))}
  const L=S.leagues[lid]||{},pm=L.paidMap||{},pn=L.pen||{};
  for(const o of out){if(pm[o.pid])o.paid=true;if(pn[o.pid])o.penalties=(o.penalties||[]).concat(pn[o.pid])}
  if(M)M[key]=out;return out;
}
function pickFor(S,lid,pid,wid){
  const M=S._m,key='pk|'+lid+'|'+pid+'|'+wid;if(M&&M[key])return M[key];const r=pickFor0(S,lid,pid,wid);if(M)M[key]=r;return r}
function pickFor0(S,lid,pid,wid){
  const uid=linkedUid(S,lid,pid);const cands=[];
  if(uid&&S.picks[uid])cands.push(S.picks[uid]);
  const px=LD(S,lid).proxy[pid];if(px)cands.push(px);
  let best=null,bt='';
  for(const d of cands){const w=d.w&&d.w[wid];if(!w)continue;const t=(d.at&&d.at[wid])||'';if(!best||t>bt){best=w;bt=t}}
  if(best)return best;
  const ap=LD(S,lid).archive[wid]&&LD(S,lid).archive[wid].picks&&LD(S,lid).archive[wid].picks[pid];
  if(ap){const o={},gs=(S.weeks[wid]&&S.weeks[wid].games)||[];String(ap).split('|').forEach((e,i)=>{const g=gs[i];if(!e||!g)return;
    const m=e.match(/^([ah])(\d*)$/);if(m)o[g.id]={t:m[1]==='a'?g.away:g.home,c:m[2]?+m[2]:null};else{const k=e.lastIndexOf(':');o[g.id]={t:k<0?e:e.slice(0,k),c:k<0||e.slice(k+1)===''?null:+e.slice(k+1)}}});return o}
  return {};
}
function fixedPts(S,w){return w.kind==='cfp'?((S.cfg.cfpPoints||{})[w.round]||0):(w.pts!=null&&w.pts!==''?+w.pts:null)}
function noConf(w){return w.kind==='cfp'||(w.pts!=null&&w.pts!=='')}
function isLate(p,g){return !!(p&&p.ts&&!p.cm&&g&&g.kick&&Date.parse(p.ts)>Date.parse(g.kick)+120000)}
function wkScore(S,lid,pid,w){
  const cfg=S.cfg,pk=pickFor(S,lid,pid,w.id),games=w.games||[];
  const per=fixedPts(S,w);
  const M=S._m,key='ws|'+lid+'|'+pid+'|'+w.id;if(M&&M[key])return M[key];
  let pts=0,cor=0,dec=0,made=0,late=0;
  for(const g of games){const p=pk[g.id];if(p&&p.t)made++;const lt=isLate(p,g);if(lt)late++;if(!g.winner)continue;dec++;
    if(p&&p.t&&norm(p.t)===norm(g.winner)&&!(lt&&cfg.voidLate!==false)){cor++;pts+=(per!=null?per:(+p.c||0))+(g.star?(+cfg.starBonus||0):0)}}
  const n=games.length,perfect=n>0&&dec===n&&cor===n&&!w.noPerfect;
  const bonus=perfect?(w.kind==='cfp'?(+cfg.cfpPerfectBonus||0):(+cfg.perfectBonus||0)):0;
  const res={pts,cor,dec,made,n,perfect,bonus,net:pts+bonus,late};if(M)M[key]=res;return res;
}
function potwOf(S,lid,w){const M=S._m,key='pw|'+lid+'|'+w.id;if(M&&key in M)return M[key];const r=potwOf0(S,lid,w);if(M)M[key]=r;return r}
function potwOf0(S,lid,w){
  if(noConf(w))return null; // every right pick is worth the same, so nobody can out-pick the field
  const L=S.leagues[lid]||{};const rs=roster(S,lid);const n=rs.length;const games=w.games||[];
  if(!games.length||!games.some(g=>g.winner))return null;
  const per=fixedPts(S,w);
  const pk={};rs.forEach(r=>pk[r.pid]=pickFor(S,lid,r.pid,w.id));
  let best=null;const forced=L.potw&&L.potw[w.id];
  for(const g of games){if(!g.winner)continue;const right=rs.filter(r=>pk[r.pid][g.id]&&norm(pk[r.pid][g.id].t)===norm(g.winner));const k=right.length;
    for(const r of right){if(forced&&r.pid!==forced)continue;const conf=per!=null?per:(+pk[r.pid][g.id].c||0);const swing=conf*(n-k);
      const c={pid:r.pid,gid:g.id,team:g.winner,conf,k,n,swing,forced:!!forced};
      if(!best||swing>best.swing||(swing===best.swing&&(k<best.k||(k===best.k&&conf>best.conf))))best=c}}
  if(best)best.final=games.every(g=>g.winner);
  return best;
}
function standings(S,lid,throughN){const M=S._m,key='st|'+lid+'|'+throughN;if(M&&M[key])return M[key];const r=standings0(S,lid,throughN);if(M)M[key]=r;return r}
function standings0(S,lid,throughN){
  const L=S.leagues[lid]||{};const fp=+L.futuresPts||0;const cfg=S.cfg;const auto=+L.potwAutoFrom||1;
  const wl=leagueWeeks(S,lid).filter(w=>throughN==null||w.n<=throughN);const bcOn=!!(L.bc&&L.bc.on),bcT=bcOn&&L.bc.mode!=='pot';
  const awards={};for(const w of wl){if(w.n<auto)continue;const p=potwOf(S,lid,w);if(p&&p.final)awards[p.pid]=(awards[p.pid]||0)+1}
  const rows=roster(S,lid).map(p=>{
    let reg=0,cfp=0,cor=0,dec=0,perf=0,best=0;const weeks=[];
    for(const w of wl){const s=wkScore(S,lid,p.pid,w);weeks.push(s);if(w.kind==='cfp')cfp+=s.net;else{reg+=s.net;cor+=s.cor;dec+=s.dec}if(s.perfect)perf++;if(s.net>best)best=s.net}
    const cw=wl.filter(w=>w.kind==='cfp');let bracket=false;
    if(cw.length===cfpRounds(S).length&&cw.every(w=>(w.games||[]).length&&(w.games||[]).every(g=>g.winner))){bracket=cw.every(w=>wkScore(S,lid,p.pid,w).perfect);if(bracket)cfp+=(+cfg.cfpBracketBonus||0)}
    let fut=0;if(cfg.heismanWinner&&p.heisman&&norm(p.heisman)===norm(cfg.heismanWinner))fut+=fp;if(cfg.nattyWinner&&p.natty&&norm(p.natty)===norm(cfg.nattyWinner))fut+=fp;
    const pen=(p.penalties||[]).reduce((a,x)=>a+(+x.pts||0),0);
    const bc=bcOn?bracketScore(S,lid,p.pid,throughN).pts:0;
    return {pid:p.pid,p,reg,cfp,fut,pen,bc,total:reg+cfp+fut+(bcT?bc:0)-pen,pickPts:reg+cfp,cor,dec,acc:dec?cor/dec:0,perf,best,bracket,potw:(+p.potwBase||0)+(awards[p.pid]||0),weeks};
  });
  rows.sort((a,b)=>b.total-a.total||b.acc-a.acc||a.p.name.localeCompare(b.p.name));
  rows.forEach((r,i)=>{r.rank=i&&rows[i-1].total===r.total?rows[i-1].rank:i+1});
  return rows;
}
/* ---- playoff bracket ----
   12 teams through 2026, 24 teams from 2027. Each slot is fed by a seed number or by the winner of an earlier slot. */
const RD=(id,round,label,tag,n)=>({id,round,label,tag,n});
const FMT={
 12:{rounds:[RD('w16','r1','CFP First Round','First Round',16),RD('w17','qf','CFP Quarterfinals','Quarterfinal',17),RD('w18','sf','CFP Semifinals','Semifinal',18),RD('w19','nc','National Championship','National Championship',19)],
  slots:{r1:[[9,8],[12,5],[10,7],[11,6]],qf:[['r1.0',1],['r1.1',4],['r1.2',2],['r1.3',3]],sf:[['qf.0','qf.1'],['qf.2','qf.3']],nc:[['sf.0','sf.1']]},
  bc:{r1:2,qf:4,sf:8,nc:15},pts:{r1:5,qf:5,sf:10,nc:15}},
 24:{rounds:[RD('w16','r1','CFP First Round','First Round',16),RD('w17','r2','CFP Second Round','Second Round',17),RD('w18','qf','CFP Quarterfinals','Quarterfinal',18),RD('w19','sf','CFP Semifinals','Semifinal',19),RD('w20','nc','National Championship','National Championship',20)],
  slots:{r1:[[17,16],[24,9],[20,13],[21,12],[18,15],[23,10],[19,14],[22,11]],r2:[['r1.0',1],['r1.1',8],['r1.2',4],['r1.3',5],['r1.4',2],['r1.5',7],['r1.6',3],['r1.7',6]],qf:[['r2.0','r2.1'],['r2.2','r2.3'],['r2.4','r2.5'],['r2.6','r2.7']],sf:[['qf.0','qf.1'],['qf.2','qf.3']],nc:[['sf.0','sf.1']]},
  bc:{r1:1,r2:2,qf:3,sf:5,nc:9},pts:{r1:2,r2:2,qf:4,sf:8,nc:16}}};
const cfpSize=S=>+S.cfg.cfpSize||((+S.cfg.season||2026)>=2027?24:12);
const fmt=S=>FMT[cfpSize(S)]||FMT[12];
const cfpRounds=S=>fmt(S).rounds;
const cfpSlots=S=>cfpRounds(S).flatMap(r=>fmt(S).slots[r.round].map((f,i)=>({id:r.round+'.'+i,round:r.round,i,from:f})));
const seedsIn=S=>(S.cfg.cfpSeeds||[]).slice(0,cfpSize(S)).filter(Boolean).length===cfpSize(S);
const titleGame=S=>{const r=cfpRounds(S).slice(-1)[0];return ((S.weeks[r.id]||{}).games||[])[0]||null};
/* who plays whom once winners are in */
function bracketGames(S){
  const seeds=S.cfg.cfpSeeds||[],has=(g,t)=>norm(g.away)===norm(t)||norm(g.home)===norm(t),win={},out={};
  for(const r of cfpRounds(S)){const gs=(S.weeks[r.id]&&S.weeks[r.id].games)||[];
    out[r.round]=fmt(S).slots[r.round].map((f,i)=>{const [away,home]=f.map(x=>typeof x==='number'?seeds[x-1]||'':win[x]||'');
      const g=(away&&home&&gs.find(g=>has(g,away)&&has(g,home)))||gs[i]||{};win[r.round+'.'+i]=g.winner||'';return {away,home,g}})}
  return out;
}
/* ---- bracket challenge ----
   One bracket per person. A perfect one is worth 55, the same as the points on offer in one normal 10-game week. */
const bcPts=S=>fmt(S).bc;
const bracketOpts=(S,b,sl)=>sl.from.map(x=>typeof x==='number'?(S.cfg.cfpSeeds||[])[x-1]||'':(b||{})[x]||'');
function cleanBracket(S,b){const o={};for(const sl of cfpSlots(S)){const t=b&&b[sl.id];const m=t&&bracketOpts(S,o,sl).find(x=>x&&norm(x)===norm(t));if(m)o[sl.id]=m}return o}
const bracketLocked=S=>((S.weeks[cfpRounds(S)[0].id]||{}).games||[]).some(gLocked);
function bracketOf(S,lid,pid){const uid=linkedUid(S,lid,pid),a=uid&&S.picks[uid],b=LD(S,lid).proxy[pid];const c=[a,b].filter(x=>x&&(x.b||x.bn));c.sort((x,y)=>(y.bat||'').localeCompare(x.bat||''));return c[0]||null}
function bracketScore(S,lid,pid,throughN){
  const d=bracketOf(S,lid,pid),b=(d&&d.b)||{},P=bcPts(S),n=cfpSlots(S).length,won={},out=new Set();let pts=0,left=0,cor=0,dec=0;const by={};
  for(const r of cfpRounds(S)){won[r.round]=new Set();if(throughN!=null&&r.n>throughN)continue;for(const g of (S.weeks[r.id]||{}).games||[])if(g.winner){won[r.round].add(norm(g.winner));out.add(norm(norm(g.winner)===norm(g.away)?g.home:g.away))}}
  for(const sl of cfpSlots(S)){const t=b[sl.id];if(!t)continue;const k=norm(t);by[sl.round]=by[sl.round]||0;if(won[sl.round].has(k)){pts+=P[sl.round];by[sl.round]++;cor++;dec++}else if(out.has(k))dec++;else left+=P[sl.round]}
  const champ=b['nc.0']||'';return {pts,left,max:pts+left,cor,dec,made:Object.keys(b).length||(d&&d.bn)||0,n,champ,alive:!!champ&&!out.has(norm(champ)),tb:d&&d.tb!=null?d.tb:null,by}
}
/* Ties go to whoever came closest on the title game's total points. */
function bracketBoard(S,lid){const t=titleGame(S),tot=t&&t.winner&&t.as!=null&&t.hs!=null?+t.as+ +t.hs:null;
  const rows=roster(S,lid).map(p=>({pid:p.pid,p,...bracketScore(S,lid,p.pid)})).filter(r=>r.made);const off=r=>tot==null?0:r.tb==null?999:Math.abs(r.tb-tot);
  rows.sort((a,b)=>b.pts-a.pts||off(a)-off(b)||b.max-a.max||a.p.name.localeCompare(b.p.name));rows.forEach((r,i)=>{const q=rows[i-1];r.rank=i&&q.pts===r.pts&&off(q)===off(r)?q.rank:i+1});return rows}

/* ---- side games ----
   A separate pool. Nothing here ever touches the season standings. */
const SIDE={ou:{t:'Over or under',pts:3},near:{t:'Closest without going over',pts:5},dog:{t:'Upset special',pts:10},surv:{t:'Survivor',pts:1}};
const STRIKES=2;
const sideOn=(S,lid,k)=>{const s=(S.leagues[lid]||{}).side;return !!(s&&s.on&&(!k||!s.games||s.games[k]!==false))};
const underdog=g=>{const f=favSide(g),sp=spreadOf(g);return f&&sp?{t:f==='a'?g.home:g.away,over:f==='a'?g.away:g.home,sp,pts:Math.min(SIDE.dog.pts,Math.max(1,Math.round(sp)))}:null};
const survWeek=w=>!noConf(w)&&(w.games||[]).length>1;
/* the newest answer wins, whether the player or the commissioner entered it */
function sideFor(S,lid,pid,wid){const uid=linkedUid(S,lid,pid),o={};for(const d of [uid&&S.picks[uid],LD(S,lid).proxy[pid]]){const x=d&&d.s&&d.s[lid]&&d.s[lid][wid];for(const k in x||{})if(!o[k]||(x[k].at||'')>(o[k].at||''))o[k]=x[k]}for(const k in o)if(o[k].v==='')delete o[k];return o}
const tot=g=>g&&g.winner&&g.as!=null&&g.hs!=null?+g.as+ +g.hs:null;
function sideWeek(S,lid,wid){
  const M=S._m,key='sw|'+lid+'|'+wid;if(M&&M[key])return M[key];const w={id:wid,...S.weeks[wid]},q=(LD(S,lid).side||{})[wid]||{},gm=id=>(w.games||[]).find(g=>g.id===id),R={};
  const near=gm((q.near||{}).gid),nt=tot(near);let best=-1;
  for(const r of roster(S,lid)){const a=sideFor(S,lid,r.pid,wid),x=R[r.pid]={a,res:{},pts:0};
    if(a.ou&&q.ou&&a.ou.g===q.ou.gid&&q.ou.line!=null){const t=tot(gm(q.ou.gid));if(t!=null)x.res.ou=(t>q.ou.line?'o':'u')===a.ou.v?SIDE.ou.pts:0}
    if(a.near&&q.near&&a.near.g===q.near.gid&&nt!=null&&a.near.v!=='hidden'){x.res.near=0;if(+a.near.v<=nt&&+a.near.v>best)best=+a.near.v}
    if(a.dog){const g=gm(a.dog.g),u=g&&underdog(g);if(g&&g.winner)x.res.dog=norm(g.winner)===norm(a.dog.v)?(u?u.pts:1):0}
    if(a.surv){const g=gm(a.surv.g);if(g&&g.winner)x.res.surv=norm(g.winner)===norm(a.surv.v)?1:0}}
  for(const k in R){const x=R[k];if(x.res.near!=null&&best>=0&&+x.a.near.v===best)x.res.near=SIDE.near.pts}
  const out={q,R,w,near:nt,best};if(M)M[key]=out;return out}
function sideBoard(S,lid){
  const M=S._m,key='sb|'+lid;if(M&&M[key])return M[key];const wl=leagueWeeks(S,lid).filter(w=>(LD(S,lid).side||{})[w.id]);
  const rows=roster(S,lid).map(p=>{const by={ou:0,near:0,dog:0,surv:0},hit={ou:0,near:0,dog:0};let strikes=0,run=0,started=false,made=0,out=null;const used=[],used2=new Set();
    for(const w of wl){const x=sideWeek(S,lid,w.id).R[p.pid];made+=Object.keys(x.a).length;for(const k of ['ou','near','dog'])if(sideOn(S,lid,k)&&x.res[k]){by[k]+=x.res[k];hit[k]++}
      if(sideOn(S,lid,'surv')&&survWeek(w)&&!out){const a=x.a.surv;if(a){started=true;const again=used2.has(norm(a.v));if(a.v!=='hidden'){used.push({w:w.id,t:a.v,ok:again?0:x.res.surv});used2.add(norm(a.v))}if(x.res.surv===1&&!again){by.surv++;run++}else if(x.res.surv===0||again)strikes++}else if(started&&wkDone(w))strikes++;if(strikes>=STRIKES)out=w}}
    return {pid:p.pid,p,by,hit,pts:by.ou+by.near+by.dog+by.surv,made,used,strikes,run,started,out}}).filter(r=>r.made);
  rows.sort((a,b)=>b.pts-a.pts||a.p.name.localeCompare(b.p.name));rows.forEach((r,i)=>{r.rank=i&&rows[i-1].pts===r.pts?rows[i-1].rank:i+1});if(M)M[key]=rows;return rows}

/* ---- season stats ---- */
const gradedWeeks=(S,lid)=>leagueWeeks(S,lid).filter(w=>(w.games||[]).some(g=>g.winner));
function pickLedger(S,lid,pid){const M=S._m,key='pl|'+lid+'|'+pid;if(M&&M[key])return M[key];const out=[],R=roster(S,lid);
  for(const w of gradedWeeks(S,lid)){const pk=pickFor(S,lid,pid,w.id);
    for(const g of (w.games||[]).slice().sort((a,b)=>(a.kick||'').localeCompare(b.kick||''))){if(!g.winner)continue;const p=pk[g.id];if(!p||!p.t)continue;
      let k=0,n=0;for(const r of R){const q=pickFor(S,lid,r.pid,w.id)[g.id];if(q&&q.t){n++;if(norm(q.t)===norm(p.t))k++}}
      out.push({w,g,p,ok:norm(p.t)===norm(g.winner),same:k,n,c:noConf(w)?fixedPts(S,w):(+p.c||0)})}}
  if(M)M[key]=out;return out}
function weekWinners(S,lid,w){let best=-1,who=[];for(const r of roster(S,lid)){const s=wkScore(S,lid,r.pid,w).net;if(s>best){best=s;who=[r.pid]}else if(s===best)who.push(r.pid)}return {best,who}}
function badgeCounts(S,lid,pid){const M=S._m,key='bd|'+lid+'|'+pid;if(M&&M[key])return M[key];
  const led=pickLedger(S,lid,pid),wl=gradedWeeks(S,lid);let run=0,long=0;for(const x of led){if(x.ok){run++;long=Math.max(long,run)}else run=0}
  const r=standings(S,lid).find(x=>x.pid===pid)||{p:{}};
  let locks=0;for(const w of wl){if(noConf(w))continue;const g=(w.games||[]).length,pk=pickFor(S,lid,pid,w.id),top=Object.entries(pk).find(([,p])=>+p.c===g),gm=top&&w.games.find(x=>x.id===top[0]);if(gm&&gm.winner&&norm(gm.winner)===norm(top[1].t))locks++}
  let champ=0;for(const sz of Object.values(S.seasons||{})){const st=sz.leagues&&sz.leagues[lid]&&sz.leagues[lid].standings;if(st&&st[0]&&st[0].rank===1&&st[0].name===r.p.name)champ++}
  let brk=0;if((S.leagues[lid].bc||{}).on){const t=titleGame(S);if(t&&t.winner){const b=bracketBoard(S,lid);if(b.some(x=>x.pid===pid&&x.rank===1&&x.pts))brk=1}}
  const n={win:wl.filter(w=>wkDone(w)&&w.games.length>1&&weekWinners(S,lid,w).who.includes(pid)).length,perf:r.perf||0,potw:r.potw||0,upset:led.filter(x=>x.ok&&x.n>=4&&x.same/x.n<=.25).length,lone:led.filter(x=>x.ok&&x.n>=4&&x.same===1).length,heat:long>=7?Math.floor(long/7):0,lock:locks>=5?Math.floor(locks/5):0,brk,champ};
  if(M)M[key]=n;return n}
/* everything worth remembering about a season, small enough to keep forever */
function seasonReview(S,lid){
  const st=standings(S,lid),wl=gradedWeeks(S,lid).filter(wkDone);if(!st.length||!wl.length)return null;const nm=p=>({name:p.name,team:p.team||''}),top=st[0],reg=wl.filter(w=>w.games.length>1);
  const all=reg.filter(w=>!noConf(w)).flatMap(w=>st.map(r=>({r,w,s:wkScore(S,lid,r.pid,w)}))).filter(x=>x.s.made>=x.s.n);all.sort((a,b)=>b.s.net-a.s.net);const wk=x=>({...nm(x.r.p),wk:x.w.label,pts:x.s.net,cor:x.s.cor,n:x.s.n});
  const led=st.flatMap(r=>pickLedger(S,lid,r.pid).map(x=>({r,...x}))),other=x=>norm(x.p.t)===norm(x.g.away)?x.g.home:x.g.away,call=x=>x&&({...nm(x.r.p),pick:x.p.t,over:other(x),wk:x.w.label,c:x.c,same:x.same,n:x.n});
  const wins=st.map(r=>({r,n:reg.filter(w=>weekWinners(S,lid,w).who.includes(r.pid)).length})).sort((a,b)=>b.n-a.n)[0];
  const late=wl.filter((w,i)=>i>=3);let climb=null;for(const r of st)for(const w of late){const k=standings(S,lid,w.n).find(x=>x.pid===r.pid).rank;if(!climb||k-r.rank>climb.d)climb={...nm(r.p),d:k-r.rank,from:k,to:r.rank,wk:w.label}}
  const T={};for(const x of led){const k=norm(x.p.t),o=T[k]=T[k]||{t:x.p.t,n:0,ok:0,lost:0};o.n++;if(x.ok)o.ok++;else o.lost+=x.c}const tv=Object.values(T);const acc=st.slice().sort((a,b)=>b.acc-a.acc)[0];
  const who=(k,win)=>win?st.filter(r=>r.p[k]&&norm(r.p[k])===norm(win)).map(r=>r.p.name):[];const L=S.leagues[lid];
  const bb=(L.bc||{}).on?bracketBoard(S,lid):[],sb=(L.side||{}).on?sideBoard(S,lid):[];
  return {year:+S.cfg.season||2026,name:L.name,players:st.length,champ:{...nm(top.p),total:top.total,by:st[1]?top.total-st[1].total:0},best:all.slice(0,3).map(wk),worst:all.slice(-3).reverse().map(wk),
    acc:{...nm(acc.p),v:Math.round(acc.acc*1000)/10},wins:wins&&wins.n?{...nm(wins.r.p),n:wins.n}:null,climb:climb&&climb.d>1?climb:null,
    call:call(led.filter(x=>x.ok&&x.n>=4).sort((a,b)=>b.c*(b.n-b.same)-a.c*(a.n-a.same))[0])||null,hurt:call(led.filter(x=>!x.ok).sort((a,b)=>b.c-a.c||a.same-b.same)[0])||null,
    loved:tv.slice().sort((a,b)=>b.n-a.n)[0]||null,burned:tv.slice().sort((a,b)=>b.lost-a.lost)[0]||null,perf:st.filter(r=>r.perf).map(r=>({...nm(r.p),n:r.perf})),
    heis:{w:S.cfg.heismanWinner||'',who:who('heisman',S.cfg.heismanWinner)},natty:{w:S.cfg.nattyWinner||'',who:who('natty',S.cfg.nattyWinner)},
    bracket:bb[0]&&bb[0].pts?{...nm(bb[0].p),pts:bb[0].pts,champ:bb[0].champ}:null,side:sb[0]&&sb[0].pts?{...nm(sb[0].p),pts:sb[0].pts}:null,
    badges:st.map(r=>({...nm(r.p),b:Object.fromEntries(Object.entries(badgeCounts(S,lid,r.pid)).filter(([k,n])=>n&&k!=='champ'))}))}}
const reviewRows=(S,lid)=>standings(S,lid).map(r=>({rank:r.rank,name:r.p.name,team:r.p.team||'',total:r.total,acc:Math.round(r.acc*1000)/10,perf:r.perf,potw:r.potw}));
/* everyone on the site on one board. Only pick points count, since every league picks the same games. Penalties, futures and side pools stay home. */
function national(S){
  const wl=weekList(S).filter(w=>(w.games||[]).some(g=>g.winner)),last=wl[wl.length-1],by={},leagues=[];
  for(const [lid,L] of Object.entries(S.leagues)){if(L.nat===false)continue;const rows=[];
    for(const p of roster(S,lid)){let pts=0,cor=0,dec=0,wk=0;for(const w of wl){const s=wkScore(S,lid,p.pid,w);if(!s.made)continue;pts+=s.net;cor+=s.cor;dec+=s.dec;if(w===last)wk=s.net}if(!dec)continue;
      const key=p.uid||'n:'+norm(p.name).replace(/\s+/g,' '),x={key,pid:p.pid,name:p.name,team:p.team||'',pts,cor,dec,wk,lids:[lid]};rows.push(x);const o=by[key];if(!o)by[key]=x;else{const lids=[...o.lids,lid];if(pts>o.pts)by[key]={...x,lids};else o.lids=lids}}
    if(rows.length)leagues.push({lid,name:L.name,n:rows.length,avg:rows.reduce((a,x)=>a+x.pts,0)/rows.length,wk:rows.reduce((a,x)=>a+x.wk,0)/rows.length,acc:rows.reduce((a,x)=>a+x.cor,0)/rows.reduce((a,x)=>a+x.dec,0)})}
  const rk=(a,f)=>{a.sort((x,y)=>f(y)-f(x)||x.name.localeCompare(y.name));a.forEach((x,i)=>{x.rank=i&&f(a[i-1])===f(x)?a[i-1].rank:i+1});return a};
  return {players:rk(Object.values(by),x=>x.pts),leagues:rk(leagues,x=>x.avg),week:last?last.label:''}}
const wkDone=w=>!!w&&(w.games||[]).length>0&&w.games.every(g=>g.winner||g.status==='off')&&w.games.some(g=>g.winner);
/* the week people should be looking at: moves on by itself once every game has a winner */
function currentWeek(S){const wl=weekList(S);let i=wl.findIndex(w=>w.id===S.cfg.currentWeek);if(i<0)i=wl.findIndex(w=>(w.games||[]).length&&!wkDone(w));if(i<0)return wl[wl.length-1];
  while(wkDone(wl[i])||!(wl[i].games||[]).length){const j=wl.findIndex((w,k)=>k>i&&(w.games||[]).length);if(j<0)break;i=j}return wl[i]}
const prevN=(S,w)=>{const p=weekList(S).filter(x=>x.n<w.n).slice(-1)[0];return p?p.n:-1};
export {favSide,spreadOf,norm,weekList,leagueWeeks,gLocked,LD,linkedUid,roster,pickFor,fixedPts,noConf,isLate,wkScore,potwOf,standings,FMT,cfpSize,cfpRounds,cfpSlots,seedsIn,titleGame,bracketGames,bcPts,bracketOpts,cleanBracket,bracketLocked,bracketOf,bracketScore,bracketBoard,SIDE,STRIKES,sideOn,underdog,survWeek,sideFor,sideWeek,sideBoard,gradedWeeks,pickLedger,weekWinners,badgeCounts,seasonReview,reviewRows,national,wkDone,currentWeek,prevN};
