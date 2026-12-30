(()=>{
 'use strict';
 const {url,publishableKey}=window.bgSupabase||{};
 const ready=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&/^sb_publishable_[\w-]+$/.test(publishableKey);
 const key='bg-2027-browser-v1';
 let memory='';
 function device(create){
   let value;
   try{value=localStorage.getItem(key)}catch{}
   if(/^[a-f0-9]{64}$/.test(value||''))return value;
   if(!memory&&create){
    const bytes=crypto.getRandomValues(new Uint8Array(32));
    memory=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
    try{localStorage.setItem(key,memory)}catch{}
   }
   return memory||null
 }
 async function rpc(name,create){
   if(!ready)throw Error('Missing event settings');
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),9000);
   try{
    const r=await fetch(url+'/rest/v1/rpc/'+name,{
     method:'POST',credentials:'omit',cache:'no-store',signal:abort.signal,
     headers:{'Content-Type':'application/json',apikey:publishableKey},
     body:JSON.stringify({p_device:device(create)})
    });
    if(!r.ok)throw Error('Event request failed');
    return await r.json();
   }finally{clearTimeout(timer)}
 }
 const light=()=>rpc('bg2027_light',true);
 window.bgLights={ready,status:()=>rpc('bg2027_status',false),light:()=>navigator.locks?.request?navigator.locks.request('bg2027-register',light):light()};
})();
