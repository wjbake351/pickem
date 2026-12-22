import {norm,LD,linkedUid,roster,pickFor,noConf,standings} from '../public/scoring.js';
let S;
export const useState=s=>{S=s};
/* ---------- Google Sheet link ---------- */
const SHEET={lid:'trinity-baseball',
  tabs:{w01:'Week 0',w02:'Week 1',w03:'Week 2',w04:'Week 3',w05:'Week 4',w06:'Week 5',w07:'Week 6',w08:'Week 7',w09:'Week 8',w10:'Week 9',w11:'Week 10',w12:'Week 11',w13:'Week 12',w14:'Rivalry Week',w15:'Conference Championship Week',wan:'Army vs Navy'},
  cfp:'CFP_Data',cfpRows:{w16:[3,4,5,6],w17:[7,8,9,10],w18:[11,12],w19:[13]}};
const CARRY='Carried over from the sheet';
const pslug=n=>String(n||'').replace(/^#\d+\s*/,'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const A1=i=>{let s='';i++;while(i){const r=(i-1)%26;s=String.fromCharCode(65+r)+s;i=Math.floor((i-1)/26)}return s};
const qt=t=>"'"+String(t).replace(/'/g,"''")+"'";
const cellv=(V,r,c)=>{const row=V[r-1]||[];const v=row[c];return v==null?'':String(v).trim()};
function tokOf(g,t,c,fixed){t=String(t||'').trim();if(!t)return '';const n=norm(t);const side=n===norm(g.away)?'a':n===norm(g.home)?'h':null;const cc=fixed||c==null||c===''?'':String(+c);return side?side+cc:t+':'+cc}
function nyParts(ms){const o={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(ms)).forEach(x=>o[x.type]=x.value);return o}
function etStr(iso){const p=nyParts(Date.parse(iso));return `${p.month}/${p.day}/${p.year} ${p.hour}:${p.minute}:00`}
function etIso(s){const m=String(s).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?/i);if(!m)return null;let h=+m[4];if(m[6]){h%=12;if(/pm/i.test(m[6]))h+=12}
  const guess=Date.UTC(+m[3],+m[1]-1,+m[2],h,+m[5]);const p=nyParts(guess);const off=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute)-guess;return new Date(guess-off).toISOString()}
function applyPull(pid,wid,chg,fixed,ch){const L=SHEET.lid;const d=LD(S,L);const uid=linkedUid(S,L,pid);const w=S.weeks[wid];
  const live=(uid&&S.picks[uid]&&S.picks[uid].w&&S.picks[uid].w[wid])||(d.proxy[pid]&&d.proxy[pid].w&&d.proxy[pid].w[wid]);
  if(live){const cur=pickFor(S,L,pid,wid);const wk={};for(const g in cur)wk[g]={t:cur[g].t,c:cur[g].c??null,cm:1};for(const g in chg)wk[g]={t:chg[g].t,c:chg[g].c,cm:1};
    const px=ch.proxy[pid]||(ch.proxy[pid]=JSON.parse(JSON.stringify(d.proxy[pid]||{w:{},at:{}})));px.w=px.w||{};px.at=px.at||{};px.w[wid]=wk;px.at[wid]=new Date().toISOString()}
  else{const games=w.games||[];const ar=ch.arch[wid]||(ch.arch[wid]=Object.assign({},(d.archive[wid]&&d.archive[wid].picks)||{}));
    const toks=String(ar[pid]||'').split('|');while(toks.length<games.length)toks.push('');
    for(const g in chg){const i=games.findIndex(x=>x.id===g);if(i>=0)toks[i]=tokOf(games[i],chg[g].t,chg[g].c,fixed)}ar[pid]=toks.join('|')}
  ch.log.push(`${(d.players[pid]||{}).name||pid}: ${w.label} pick${Object.keys(chg).length>1?'s':''} updated from the sheet`)}
function syncRows(wid,tab,V,rows,cfp,snap,ch){
  const w=S.weeks[wid];const L=SHEET.lid;const games=w.games||[];const fixed=noConf(w);
  const gmap=rows.map((r,i)=>{const sa=norm(cellv(V,r,1)),sh=norm(cellv(V,r,2));return (sa&&games.find(g=>norm(g.away)===sa&&norm(g.home)===sh))||games[i]||null});
  const sr=snap.res[wid]=snap.res[wid]||{};let ng=null;const W=()=>ng||(ng=games.map(g=>Object.assign({},g)));
  rows.forEach((r,i)=>{const g=gmap[i];if(!g)return;const gi=games.indexOf(g);
    if(cfp){if(!cellv(V,r,1)&&g.away&&g.home)ch.cells.push([`${qt(tab)}!B${r}:C${r}`,[[g.away,g.home]]]);
      if(!cellv(V,r,3)&&g.kick)ch.cells.push([`${qt(tab)}!D${r}`,[[etStr(g.kick)]]]);else if(cellv(V,r,3)&&!g.kick){const k=etIso(cellv(V,r,3));if(k)W()[gi].kick=k}}
    const sw=cellv(V,r,5),aw=g.winner||'';
    if(norm(sw)===norm(aw)){sr[g.id]=norm(aw);return}
    const sChg=norm(sw)!==(sr[g.id]||'');
    if(sw&&(!aw||sChg)){const t=norm(sw)===norm(g.away)?g.away:norm(sw)===norm(g.home)?g.home:null;if(!t)return;const x=W()[gi];x.winner=t;x.status='final';sr[g.id]=norm(t);ch.log.push(`${w.label}: ${t} marked the winner (from the sheet)`)}
    else if(aw){ch.cells.push([`${qt(tab)}!F${r}`,[[aw]]]);sr[g.id]=norm(aw);ch.log.push(`${w.label}: ${aw} marked the winner (sent to the sheet)`)}});
  if(ng)ch.weeks[wid]=Object.assign({},w,{games:ng});
  const hdr=V[0]||[];const known=new Set(roster(S,L).map(r=>r.pid));const sp0=snap.picks[wid]=snap.picks[wid]||{};
  for(let c=6;c<hdr.length;c+=2){const pid=pslug(hdr[c]);if(!known.has(pid))continue;const app=pickFor(S,L,pid,wid);const sp=sp0[pid]=sp0[pid]||{};let pull=null;
    rows.forEach((r,i)=>{const g=gmap[i];if(!g)return;const sv=cellv(V,r,c),sc=cellv(V,r,c+1);const sT=tokOf(g,sv,sc,fixed);const ap=app[g.id];const aT=ap&&ap.t?tokOf(g,ap.t,ap.c,fixed):'';
      if(sT===aT){sp[g.id]=aT;return}
      const sChg=sT!==(sp[g.id]||'');
      if(sT&&(!aT||sChg)){const t=norm(sv)===norm(g.away)?g.away:norm(sv)===norm(g.home)?g.home:sv;(pull=pull||{})[g.id]={t,c:fixed||sc===''?null:+sc};sp[g.id]=sT}
      else if(aT){ch.cells.push([`${qt(tab)}!${A1(c)}${r}:${A1(c+1)}${r}`,[[ap.t,fixed?null:(ap.c??'')]]]);sp[g.id]=aT;ch.log.push(`${(LD(S,L).players[pid]||{}).name||pid}: ${w.label} pick sent to the sheet`)}});
    if(pull)applyPull(pid,wid,pull,fixed,ch)}}
function syncPen(V,snap,ch){const hdr=V[0]||[];const ci=hdr.findIndex(h=>/penalt/i.test(String(h)));if(ci<0)return;const L=SHEET.lid;const d=LD(S,L);const R=roster(S,L);
  for(let r=2;r<=V.length;r++){const pid=pslug(cellv(V,r,1));const p=d.players[pid];if(!p)continue;const sv=+cellv(V,r,ci)||0;
    const rr=R.find(x=>x.pid===pid);const av=((rr&&rr.penalties)||[]).reduce((a,x)=>a+(+x.pts||0),0);
    if(sv===av){snap.pen[pid]=av;continue}
    const sChg=snap.pen[pid]===undefined||sv!==snap.pen[pid];
    if(sChg){const own=p.penalties||[];const keep=own.filter(x=>x.note!==CARRY);const carried=own.filter(x=>x.note===CARRY).reduce((a,x)=>a+(+x.pts||0),0);const carry=sv-(av-carried);
      ch.players[pid]=Object.assign({},p,{penalties:carry?keep.concat([{note:CARRY,pts:carry}]):keep});snap.pen[pid]=sv;ch.log.push(`${p.name}: penalties set to ${sv} (from the sheet)`)}
    else{ch.cells.push([`${qt('Leaderboard')}!${A1(ci)}${r}`,[[av]]]);snap.pen[pid]=av;ch.log.push(`${p.name}: penalties ${av} sent to the sheet`)}}}
function syncPotw(V,ch){const L=SHEET.lid;const pv={};standings(S,L).forEach(r=>pv[r.pid]=r.potw);const r2=V[0]||[],r10=V[8]||[];
  for(let c=0;c<r10.length;c++){if(!/pick of the week/i.test(String(r10[c]||'')))continue;const nm=String(r2[c]||'').replace(/^#\S*\s*/,'').replace(/\s*\(.*\)\s*$/,'');const pid=pslug(nm);if(!(pid in pv))continue;
    const sv=String(r10[c+3]==null?'':r10[c+3]).trim();if(sv!==String(pv[pid])){ch.cells.push([`${qt('Player_Profiles')}!${A1(c+3)}10`,[[pv[pid]]]]);ch.log.push(`${(LD(S,L).players[pid]||{}).name||pid}: Pick of the Week count ${pv[pid]} sent to the sheet`)}}}

export {SHEET,qt,syncRows,syncPen,syncPotw,cellv};
