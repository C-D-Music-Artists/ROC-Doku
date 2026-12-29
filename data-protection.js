'use strict';
(() => {
 const VERSION='0.3.9', ID='/ROC-Doku/', BACK='roc-doku-backup-v1', PENDING='roc-doku-update-pending-v1';
 const own=k=>typeof k==='string' && /^(roc-active-profile|roc-profiles|roc-doku-v01(?::[^:]+)?|roc-doku-stats(?::[^:]+)?)$/.test(k);
 function snapshot(){const data={}; for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(own(k))data[k]=localStorage.getItem(k);}return {app:ID,schema:1,version:VERSION,created:new Date().toISOString(),data};}
 function validate(b){if(!b||b.app!==ID||b.schema!==1||!b.data||typeof b.data!=='object'||Array.isArray(b.data))throw Error('Invalid ROC-Doku backup');for(const [k,v] of Object.entries(b.data)){if(!own(k)||typeof v!=='string')throw Error('Invalid key');if(k!=='roc-active-profile'){const x=JSON.parse(v);if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Invalid data');if(k.startsWith('roc-doku-v01')&&(!Array.isArray(x.cells)||x.cells.length!==81||!Array.isArray(x.sol)||x.sol.length!==81||!Array.isArray(x.given)||x.given.length!==81||!['de','en'].includes(x.lang)))throw Error('Invalid game');}}return b;}
 function backup(){const b=validate(snapshot());if(Object.keys(b.data).length){localStorage.setItem(BACK,JSON.stringify(b));validate(JSON.parse(localStorage.getItem(BACK)));}return b;}
 function restoreMissing(b){validate(b);for(const [k,v] of Object.entries(b.data))if(localStorage.getItem(k)===null)localStorage.setItem(k,v);for(const k of Object.keys(b.data))if(localStorage.getItem(k)===null)throw Error('Restore incomplete');}
 function startup(){const pending=localStorage.getItem(PENDING);if(pending){restoreMissing(JSON.parse(pending));localStorage.removeItem(PENDING);}backup();}
 try{startup();}catch(e){window.rocDokuProtectionError=e;}
 window.rocDokuData={VERSION,ID,snapshot,validate,backup,restoreMissing,prepare(){const b=backup();localStorage.setItem(PENDING,JSON.stringify(b));},importData(b){validate(b);backup();restoreMissing(b);}};
})();
