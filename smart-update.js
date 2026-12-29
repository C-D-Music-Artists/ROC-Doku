'use strict';
(() => {
 const data=window.rocDokuData, status=document.getElementById('updateStatus'), check=document.getElementById('checkUpdate'), apply=document.getElementById('applyUpdate'), exp=document.getElementById('exportData'), imp=document.getElementById('importData'), file=document.getElementById('importFile');
 const de=()=>document.documentElement.lang==='de', msg=(a,b)=>status.textContent=de()?a:b;
 let reg, busy=false, applying=false;
 function labels(){check.textContent=de()?'Nach Updates suchen':'Check for updates';apply.textContent=de()?'Jetzt aktualisieren':'Update now';exp.textContent=de()?'Spielstände exportieren':'Export saved games';imp.textContent=de()?'Fehlende Spielstände importieren':'Import missing saved games';}
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});labels();
 function offer(){if(reg?.waiting){apply.hidden=false;msg('Neue Version verfügbar.','New version available.');}}
 async function probe(manual=false){if(busy||!reg)return;busy=true;try{await reg.update();offer();if(manual&&!reg.waiting)msg('Update-Prüfung abgeschlossen.','Update check complete.');}catch(e){if(manual)msg('Update-Prüfung nicht möglich.','Unable to check for updates.');}finally{busy=false;}}
 check.onclick=()=>probe(true);
 apply.onclick=()=>{try{if(!reg?.waiting)return;data.prepare();applying=true;reg.waiting.postMessage({type:'ROC_DOKU_ACTIVATE',app:data.ID});msg('Aktualisierung läuft …','Updating …');}catch(e){msg('Sicherung fehlgeschlagen – Update abgebrochen.','Backup failed – update cancelled.');}};
 exp.onclick=()=>{try{const b=data.backup(),url=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='ROC-Doku-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){msg('Export fehlgeschlagen.','Export failed.');}};
 imp.onclick=()=>file.click();file.onchange=async()=>{try{if(!file.files[0])return;const b=data.validate(JSON.parse(await file.files[0].text()));if(!confirm(de()?'Nur fehlende Daten ergänzen? Vorhandene Spielstände bleiben unverändert.':'Import missing data only? Existing games remain unchanged.'))return;data.importData(b);location.reload();}catch(e){msg('Import fehlgeschlagen.','Import failed.');}finally{file.value='';}};
 if(window.rocDokuProtectionError)msg('Lokale Sicherung nicht verfügbar.','Local backup unavailable.');
 if('serviceWorker' in navigator&&location.pathname.startsWith(data.ID)){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload();});
 navigator.serviceWorker.register(data.ID+'sw.js',{scope:data.ID,updateViaCache:'none'}).then(r=>{reg=r;offer();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')offer();});});probe();setInterval(()=>{if(!document.hidden)probe();},300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)probe();});}).catch(()=>msg('Update-Dienst nicht verfügbar.','Update service unavailable.'));
 }
})();
