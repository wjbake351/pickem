// Signs in to Google as the "robot" account whose key you saved as GOOGLE_KEY.
const b64=u=>btoa(typeof u==='string'?u:String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let tok=null,exp=0;
export function keyOf(env){if(!env.GOOGLE_KEY)return null;try{const k=JSON.parse(env.GOOGLE_KEY);return k.client_email&&k.private_key?k:null}catch{return null}}
async function token(env){
  if(tok&&Date.now()<exp)return tok;
  const k=keyOf(env);if(!k)throw new Error('The Google key is missing or was not pasted in full.');
  const now=Math.floor(Date.now()/1000);
  const body=b64(JSON.stringify({alg:'RS256',typ:'JWT'}))+'.'+b64(JSON.stringify({iss:k.client_email,scope:'https://www.googleapis.com/auth/spreadsheets',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600}));
  const der=Uint8Array.from(atob(k.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0));
  const key=await crypto.subtle.importKey('pkcs8',der,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
  const sig=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,new TextEncoder().encode(body));
  const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:body+'.'+b64(sig)})});
  const j=await r.json();if(!j.access_token)throw new Error('Google did not accept the key. Make a new one and paste it again.');
  tok=j.access_token;exp=Date.now()+(j.expires_in-120)*1000;return tok;
}
async function call(env,id,path,init){
  const r=await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/${path}`,Object.assign({},init,{headers:{authorization:'Bearer '+await token(env),'content-type':'application/json'}}));
  if(r.ok)return r.json();
  const m=await r.json().catch(()=>({}));
  if(r.status===403)throw new Error(/disabled|has not been used/i.test(m.error?.message||'')?'Turn on the Google Sheets API for your Google project.':'Share the sheet with '+keyOf(env).client_email+' as an Editor.');
  if(r.status===404)throw new Error('That sheet was not found. Check the link.');
  throw new Error('Google Sheets: '+(m.error?.message||r.status));
}
export const readRanges=async(env,id,ranges)=>((await call(env,id,'values:batchGet?'+ranges.map(r=>'ranges='+encodeURIComponent(r)).join('&'))).valueRanges||[]).map(v=>v.values||[]);
export const writeCells=(env,id,cells)=>call(env,id,'values:batchUpdate',{method:'POST',body:JSON.stringify({valueInputOption:'USER_ENTERED',data:cells.map(([range,values])=>({range,values}))})});
