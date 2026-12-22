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
function LD(S,lid){return S.L[lid]||(S.L[lid]={players:{},archive:{},proxy:{}})}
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
  const wl=weekList(S).filter(w=>throughN==null||w.n<=throughN);
  const awards={};for(const w of wl){if(w.n<auto)continue;const p=potwOf(S,lid,w);if(p&&p.final)awards[p.pid]=(awards[p.pid]||0)+1}
  const rows=roster(S,lid).map(p=>{
    let reg=0,cfp=0,cor=0,dec=0,perf=0,best=0;const weeks=[];
    for(const w of wl){const s=wkScore(S,lid,p.pid,w);weeks.push(s);if(w.kind==='cfp')cfp+=s.net;else{reg+=s.net;cor+=s.cor;dec+=s.dec}if(s.perfect)perf++;if(s.net>best)best=s.net}
    const cw=wl.filter(w=>w.kind==='cfp');let bracket=false;
    if(cw.length===4&&cw.every(w=>(w.games||[]).length&&(w.games||[]).every(g=>g.winner))){bracket=cw.every(w=>wkScore(S,lid,p.pid,w).perfect);if(bracket)cfp+=(+cfg.cfpBracketBonus||0)}
    let fut=0;if(cfg.heismanWinner&&p.heisman&&norm(p.heisman)===norm(cfg.heismanWinner))fut+=fp;if(cfg.nattyWinner&&p.natty&&norm(p.natty)===norm(cfg.nattyWinner))fut+=fp;
    const pen=(p.penalties||[]).reduce((a,x)=>a+(+x.pts||0),0);
    return {pid:p.pid,p,reg,cfp,fut,pen,total:reg+cfp+fut-pen,pickPts:reg+cfp,cor,dec,acc:dec?cor/dec:0,perf,best,bracket,potw:(+p.potwBase||0)+(awards[p.pid]||0),weeks};
  });
  rows.sort((a,b)=>b.total-a.total||b.acc-a.acc||a.p.name.localeCompare(b.p.name));
  rows.forEach((r,i)=>{r.rank=i&&rows[i-1].total===r.total?rows[i-1].rank:i+1});
  return rows;
}
/* playoff bracket: who plays whom once winners are in */
const CFP=[{id:'w16',round:'r1',label:'CFP First Round',tag:'First Round',n:16},{id:'w17',round:'qf',label:'CFP Quarterfinals',tag:'Quarterfinal',n:17},{id:'w18',round:'sf',label:'CFP Semifinals',tag:'Semifinal',n:18},{id:'w19',round:'nc',label:'National Championship',tag:'National Championship',n:19}];
function bracketGames(S){
  const seeds=S.cfg.cfpSeeds||[];const sd=i=>seeds[i-1]||'';
  const G=(id,a,b,i)=>{const gs=(S.weeks[id]&&S.weeks[id].games)||[];const has=(g,t)=>norm(g.away)===norm(t)||norm(g.home)===norm(t);return (a&&b&&gs.find(g=>has(g,a)&&has(g,b)))||gs[i]||{}};
  const mk=(id,a,b,i)=>({away:a,home:b,g:G(id,a,b,i)});
  const r1=[[9,8],[12,5],[10,7],[11,6]].map(([a,b],i)=>mk('w16',sd(a),sd(b),i));
  const qf=[[0,1],[1,4],[2,2],[3,3]].map(([i,x],k)=>mk('w17',r1[i].g.winner||'',sd(x),k));
  const sf=[[0,1],[2,3]].map(([a,b],i)=>mk('w18',qf[a].g.winner||'',qf[b].g.winner||'',i));
  return {r1,qf,sf,nc:[mk('w19',sf[0].g.winner||'',sf[1].g.winner||'',0)]};
}
const wkDone=w=>!!w&&(w.games||[]).length>0&&w.games.every(g=>g.winner||g.status==='off')&&w.games.some(g=>g.winner);
/* the week people should be looking at: moves on by itself once every game has a winner */
function currentWeek(S){const wl=weekList(S);let i=wl.findIndex(w=>w.id===S.cfg.currentWeek);if(i<0)i=wl.findIndex(w=>(w.games||[]).length&&!wkDone(w));if(i<0)return wl[wl.length-1];
  while(wkDone(wl[i])||!(wl[i].games||[]).length){const j=wl.findIndex((w,k)=>k>i&&(w.games||[]).length);if(j<0)break;i=j}return wl[i]}
const prevN=(S,w)=>{const p=weekList(S).filter(x=>x.n<w.n).slice(-1)[0];return p?p.n:-1};
export {favSide,spreadOf,norm,weekList,LD,linkedUid,roster,pickFor,fixedPts,noConf,isLate,wkScore,potwOf,standings,CFP,bracketGames,wkDone,currentWeek,prevN};
