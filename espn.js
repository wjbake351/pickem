// Scores, game details and weekly matchups from ESPN's public scoreboard.
import {norm} from '../public/scoring.js';
const URL_='https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=80&limit=300&dates=';
export async function scoreboard(d){const r=await fetch(URL_+d,{headers:{accept:'application/json'}});if(!r.ok)throw new Error('ESPN '+r.status);return (await r.json()).events||[]}
const NM={'North Texas':'UNT','Pittsburgh':'Pitt','California':'Cal','Miami (FL)':'Miami',"Hawai'i":'Hawaii','Mississippi':'Ole Miss','North Dakota State':'NDSU','San José State':'San Jose State','App State':'Appalachian State','Connecticut':'UConn','Massachusetts':'UMass'};
const tname=t=>{const s=t.location||t.shortDisplayName||'';return NM[s]||s};
const key=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f']/g,'');
export const etDay=ms=>{const p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)).forEach(x=>p[x.type]=x.value);return p.year+p.month+p.day};
/* a finished game that still has no proper final score */
export const needsFill=g=>!!g.winner&&!(g.as!=null&&g.hs!=null&&/^Final/.test(g.clock||''));
function find(g,events){
  const A=key(g.away),H=key(g.home);if(!A||!H)return null;
  for(const e of events){const c=(e.competitions||[])[0];if(!c||(c.competitors||[]).length!==2)continue;
    const names=x=>[tname(x.team),x.team.location,x.team.shortDisplayName].filter(Boolean).map(key);
    const a=c.competitors.find(x=>names(x).includes(A)),h=c.competitors.find(x=>names(x).includes(H));
    if(!a||!h||a===h)continue;
    if(g.kick&&Math.abs(Date.parse(e.date)-Date.parse(g.kick))>36*3600e3)continue;
    return {e,c,a,h,st:(e.status&&e.status.type)||(c.status&&c.status.type)||{},s:e.status||c.status||{}}}
  return null}
const ot=p=>p>5?(p-4)+'OT':'OT';
// Updates one game from its ESPN event. Returns the new game, or null when nothing changed.
export function applyScore(g,events){
  if(g.winner&&!needsFill(g))return null;
  const m=find(g,events);if(!m)return null;const {c,a,h,st,s}=m;if(st.state==='pre')return null;
  const n={...g,as:+a.score,hs:+h.score};for(const k of ['poss','dd','rz'])delete n[k];
  if(g.winner){ // winner already known: only fill in the score, and only when ESPN agrees
    if(!st.completed||n.as===n.hs||norm(n.as>n.hs?g.away:g.home)!==norm(g.winner))return null;
    n.status='final';n.clock=s.period>4?'Final/'+ot(s.period):'Final'}
  else if(/POSTPONED|CANCELED|CANCELLED/.test(st.name||'')){n.as=g.as??null;n.hs=g.hs??null;n.status='off';n.clock=/POSTPONED/.test(st.name)?'Postponed':'Canceled'}
  else if(st.state==='in'){n.status='live';
    n.clock=st.name==='STATUS_HALFTIME'?'Halftime':/DELAY/.test(st.name||'')?'Delayed':st.name==='STATUS_END_PERIOD'?`End of ${s.period>4?ot(s.period):'Q'+s.period}`:s.period>4?ot(s.period):`Q${s.period} ${s.displayClock||''}`.trim();
    const x=c.situation;if(x&&st.name==='STATUS_IN_PROGRESS'){const id=String(x.possession||'');const is=t=>id&&(String(t.id)===id||String(t.team.id)===id);if(is(a))n.poss='a';else if(is(h))n.poss='h';
      const d=x.downDistanceText||x.shortDownDistanceText;if(d)n.dd=String(d).slice(0,40);if(x.isRedZone)n.rz=1}}
  else if(st.completed&&n.as!==n.hs){n.status='final';n.clock=s.period>4?'Final/'+ot(s.period):'Final';n.winner=n.as>n.hs?g.away:g.home}
  else return null;
  return JSON.stringify(n)===JSON.stringify(g)?null:n}
function info(e,c,A,H){
  const rk=x=>{const r=x.curatedRank&&x.curatedRank.current;return r&&r<=25?String(r):''};
  const o=(c.odds||[])[0]||{};let fav='',spread='';const m=/^([A-Z&]+)\s+-?([\d.]+)/.exec(o.details||'');if(m){fav=m[1]===H.team.abbreviation?'h':m[1]===A.team.abbreviation?'a':'';spread=m[2]}else if(/even|pk/i.test(o.details||''))fav='pk';
  const rec=x=>((x.records||[])[0]||{}).summary||'';const tv=((c.broadcasts||[])[0]||{}).names;
  return {ar:rk(A),hr:rk(H),kick:c.timeValid===false?null:e.date,tv:tv?tv[0]:'',arec:rec(A),hrec:rec(H),fav,spread,ou:+o.overUnder||''}}
// Keeps kickoff, TV, records and the line right on a game that has not started.
export function details(g,events){
  const m=find(g,events);if(!m||m.st.state!=='pre')return null;const i=info(m.e,m.c,m.a,m.h),n={...g};
  if(i.kick)n.kick=i.kick;for(const k of ['tv','arec','hrec','ou'])if(i[k])n[k]=i[k];for(const k of ['ar','hr'])if(i[k]&&!n[k])n[k]=i[k];
  if(i.fav){n.fav=i.fav;n.spread=i.spread;delete n.line}
  return JSON.stringify(n)===JSON.stringify(g)?null:n}
export function candidates(ev,every){
  const all=ev.filter(e=>((e.competitions||[])[0]?.competitors||[]).length===2).map((e,i)=>{const c=e.competitions[0];const A=c.competitors.find(x=>x.homeAway==='away')||c.competitors[0],H=c.competitors.find(x=>x!==A);
    return {id:'c'+(i+1),away:tname(A.team),home:tname(H.team),...info(e,c,A,H),tag:(c.notes||[])[0]?c.notes[0].headline||'':'',espn:e.id}});
  const best=c=>Math.min(+c.ar||99,+c.hr||99);
  const ranked=all.filter(c=>c.ar||c.hr).sort((a,b)=>best(a)-best(b)),rest=all.filter(c=>!c.ar&&!c.hr).sort((a,b)=>(+a.spread||99)-(+b.spread||99));
  if(every)return {list:all,ranked:ranked.length};
  const list=ranked.concat(rest).slice(0,Math.max(25,Math.min(40,ranked.length)));list.slice(0,10).forEach(c=>c.pre=true);return {list,ranked:ranked.length}}
