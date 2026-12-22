// Phone and desktop alerts. The alert itself carries no text: the phone wakes up and asks Pickem what to say.
const b64=b=>btoa(typeof b==='string'?b:String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const HOSTS=/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9.-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
export const allowed=u=>{try{const x=new URL(u);return x.protocol==='https:'&&HOSTS.test(x.hostname)&&!x.port&&u.length<1000}catch{return false}};
export async function newKeys(){const k=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
  return {jwk:await crypto.subtle.exportKey('jwk',k.privateKey),pub:b64(await crypto.subtle.exportKey('raw',k.publicKey))}}
export async function ping(keys,endpoint,origin){
  const key=await crypto.subtle.importKey('jwk',keys.jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const body=b64('{"typ":"JWT","alg":"ES256"}')+'.'+b64(JSON.stringify({aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1e3)+12*3600,sub:origin}));
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(body));
  const r=await fetch(endpoint,{method:'POST',headers:{authorization:`vapid t=${body}.${b64(sig)}, k=${keys.pub}`,ttl:'21600',urgency:'high'}});
  return r.status}
