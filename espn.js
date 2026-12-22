// Scores and weekly games from ESPN's public scoreboard.
import {norm} from './scoring.js';
const URL_='https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=80&limit=300&dates=';
export async function scoreboard(d){const r=await fetch(URL_+d,{headers:{accept:'application/json'}});if(!r.ok)throw new Error('ESPN '+r.status);return (await r.json()).events||[]}
const NM={'North Texas':'UNT','Pittsburgh':'Pitt','California':'Cal','Miami (FL)':'Miami',"Hawai'i":'Hawaii','Mississippi':'Ole Miss','North Dakota State':'NDSU','San José State':'San Jose State','App State':'Appalachian State','Connecticut':'UConn','Massachusetts':'UMass'};
export const tname=t=>{const s=t.location||t.shortDisplayName||'';return NM[s]||s};
const key=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f']/g,'');
export const etDay=ms=>{const p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)).forEach(x=>p[x.type]=x.value);return p.year+p.month+p.day};
// Updates one game from its ESPN event. Returns the new game, or null when nothing changed.
export function applyScore(g,events){
  if(g.winner)return null;
  const A=key(g.away),H=key(g.home);
  for(const e of events){const c=(e.competitions||[])[0];if(!c||(c.competitors||[]).length!==2)continue;
    const names=x=>[tname(x.team),x.team.location,x.team.shortDisplayName].filter(Boolean).map(key);
    const a=c.competitors.find(x=>names(x).includes(A)),h=c.competitors.find(x=>names(x).includes(H));
    if(!a||!h||a===h)continue;
    if(g.kick&&Math.abs(Date.parse(e.date)-Date.parse(g.kick))>36*3600e3)continue;
    const st=(e.status&&e.status.type)||(c.status&&c.status.type)||{};const s=e.status||c.status||{};if(st.state==='pre')return null;
    const n=Object.assign({},g,{as:+a.score,hs:+h.score});
    if(st.state==='in'){n.status='live';n.clock=st.name==='STATUS_HALFTIME'?'Half':s.period>4?'OT':`Q${s.period} ${s.displayClock||''}`.trim()}
    else if(st.completed&&n.as!==n.hs){n.status='final';n.clock='Final';n.winner=n.as>n.hs?g.away:g.home}
    else return null;
    return JSON.stringify(n)===JSON.stringify(g)?null:n}
  return null;
}
export function candidates(ev){
  const rk=c=>{const r=c.curatedRank&&c.curatedRank.current;return r&&r<=25?String(r):''};
  const all=ev.map((e,i)=>{const c=e.competitions[0];const A=c.competitors.find(x=>x.homeAway==='away'),H=c.competitors.find(x=>x.homeAway==='home');
    const o=(c.odds||[])[0]||{};let fav='',spread='';const m=/^([A-Z&]+)\s+-?([\d.]+)/.exec(o.details||'');if(m){fav=m[1]===H.team.abbreviation?'h':m[1]===A.team.abbreviation?'a':'';spread=m[2]}else if(/even|pk/i.test(o.details||''))fav='pk';
    const rec=x=>((x.records||[])[0]||{}).summary||'';const tv=((c.broadcasts||[])[0]||{}).names;
    return {id:'c'+(i+1),away:tname(A.team),home:tname(H.team),ar:rk(A),hr:rk(H),kick:e.date,tv:tv?tv[0]:'',arec:rec(A),hrec:rec(H),fav,spread,tag:(c.notes||[])[0]?c.notes[0].headline||'':'',espn:e.id}});
  const best=c=>Math.min(+c.ar||99,+c.hr||99);
  const ranked=all.filter(c=>c.ar||c.hr).sort((a,b)=>best(a)-best(b)),rest=all.filter(c=>!c.ar&&!c.hr).sort((a,b)=>(+a.spread||99)-(+b.spread||99));
  const list=ranked.concat(rest).slice(0,Math.max(25,Math.min(40,ranked.length)));list.slice(0,10).forEach(c=>c.pre=true);return {list,ranked:ranked.length}}
