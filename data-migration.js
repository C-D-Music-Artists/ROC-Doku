'use strict';
// Run before the game loads. Only ROC-Doku data is eligible; no automatic overwrite.
(()=> {
 const VERSION='1.0.23', APP='/ROC-Doku/', PENDING='roc-doku-update-pending-v2',
  OLD_PENDING='roc-doku-update-pending-v1', PRE='roc-doku-preflight-v1', BACK='roc-update-backup-v1';
 const allowed=k=>typeof k==='string'&&/^(roc-profiles|roc-active-profile|roc-doku-v01(?::[\w-]+)?|roc-doku-stats(?::[\w-]+)?|roc-display-(keyboardEnabled|showNumbers|autoHeight))$/.test(k);
 const valid=(k,v)=>{
  if(!allowed(k)||typeof v!=='string')return false;
  if(k==='roc-active-profile')return v===''||/^[\w-]+$/.test(v);
  try{const x=JSON.parse(v);
   if(k.startsWith('roc-display-'))return typeof x==='boolean';
   if(!x||typeof x!=='object'||Array.isArray(x))return false;
   if(k.startsWith('roc-doku-v01'))return ['cells','sol','given'].every(p=>Array.isArray(x[p])&&x[p].length===81);
   return true;
  }catch{return false;}
 };
 function collect(){const data=Object.create(null);for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(allowed(k)){const v=localStorage.getItem(k);if(!valid(k,v))throw Error('invalid player data');data[k]=v;}}return data;}
 function validate(b){if(!b||!b.data||typeof b.data!=='object'||Array.isArray(b.data))throw Error('backup format');const entries=Object.entries(b.data);if(entries.length>100||!entries.every(([k,v])=>valid(k,v)))throw Error('backup entries');return entries;}
 function write(k,v){const json=JSON.stringify(v);localStorage.setItem(k,json);if(localStorage.getItem(k)!==json)throw Error('backup write');}
 function snapshot(){return {format:'ROC-Doku-player-backup',app:APP,schema:1,version:VERSION,date:new Date().toISOString(),data:collect()};}
 function restoreMissing(b){const entries=validate(b);let restored=0;for(const [k,v] of entries){if(localStorage.getItem(k)===null){localStorage.setItem(k,v);if(localStorage.getItem(k)!==v)throw Error('restore write');restored++;}}return restored;}
 function startup(){
  const initial=snapshot();
  // A separate retained safety copy on the first start of this release.
  const prior=localStorage.getItem(PRE);
  let existing=null;try{existing=JSON.parse(prior);}catch{}
  if(Object.keys(initial.data).length&&existing?.version!==VERSION)write(PRE,initial);
  const old=localStorage.getItem(OLD_PENDING),next=localStorage.getItem(PENDING);
  const target=sessionStorage.getItem('roc-update-target');
  let upgraded=false;
  if(old){const b=JSON.parse(old);if(b.app!==APP||b.schema!==1)throw Error('legacy backup');restoreMissing(b);localStorage.removeItem(OLD_PENDING);upgraded=true;}
  if(next){const b=JSON.parse(next);if(b.app!==APP||b.schema!==1)throw Error('update backup');if(b.target===VERSION){restoreMissing(b);localStorage.removeItem(PENDING);upgraded=true;}}
  if(target===VERSION&&!upgraded){const raw=localStorage.getItem(BACK);if(raw){restoreMissing(JSON.parse(raw));upgraded=true;}}
  if(upgraded)sessionStorage.setItem('roc-update-target',VERSION);
  return upgraded;
 }
 function prepare(target){const b=snapshot();write(BACK,b);write(PENDING,{...b,target});return b;}
 const api={version:VERSION,allowed,validate,snapshot,restoreMissing,prepare,error:null};
 window.ROCDataMigration=api;
 try{startup();}catch(e){api.error=e;}
})();
