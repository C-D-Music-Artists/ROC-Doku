'use strict';
// Updates are staged by the browser; activation requires explicit consent.
(()=>{
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
 const backupKey='roc-update-backup-v1';
 const isData=k=>k==='roc-profiles'||k==='roc-active-profile'||/^roc-doku-v01(?::|$)|^roc-doku-stats(?::|$)|^roc-display-/.test(k);
 const de=()=>s.lang==='de';
 const tr=(a,b)=>de()?a:b;
 const dialog=document.createElement('dialog');dialog.id='updateDialog';dialog.setAttribute('aria-labelledby','updateTitle');
 dialog.innerHTML='<h2 id="updateTitle"></h2><p id="updateText"></p><p id="updateError" role="status"></p><button id="updateLater" type="button"></button><button id="updateNow" type="button"></button>';
 document.body.append(dialog);
 const notice=document.createElement('button');notice.id='updateNotice';notice.type='button';notice.hidden=true;document.body.append(notice);
 let reg,requested=false,initialController=navigator.serviceWorker.controller,timeout;
 function labels(){notice.textContent=tr('↻ Update verfügbar','↻ Update available');$('updateTitle').textContent=tr('Eine neue Version ist verfügbar!','A new version is available!');$('updateText').textContent=tr('Du kannst dein Spiel in Ruhe beenden oder es speichern und jetzt aktualisieren.','Finish your game at your own pace, or save it and update now.');$('updateLater').textContent=tr('Später aktualisieren','Update later');$('updateNow').textContent=tr('Spiel speichern und jetzt aktualisieren','Save game and update now');}
 function offer(){if(!reg?.waiting||requested)return;labels();notice.hidden=false;}
 notice.onclick=()=>{labels();$('updateError').textContent='';if(!document.querySelector('dialog[open]'))dialog.showModal();};
 $('updateLater').onclick=()=>dialog.close();dialog.addEventListener('cancel',e=>{if(requested)e.preventDefault()});
 function backup(){save();const current=JSON.stringify(s);if(localStorage.getItem(key)!==current)throw Error('save failed');const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(isData(k))data[k]=localStorage.getItem(k);}const value=JSON.stringify({date:new Date().toISOString(),data});localStorage.setItem(backupKey,value);if(localStorage.getItem(backupKey)!==value)throw Error('backup failed');}
 function fail(){requested=false;clearTimeout(timeout);$('updateNow').disabled=$('updateLater').disabled=false;$('updateError').textContent=tr('Aktualisierung nicht abgeschlossen. Dein Spiel bleibt geöffnet. Bitte erneut versuchen.','Update not completed. Your game stays open. Please try again.');}
 $('updateNow').onclick=()=>{try{backup();if(!reg?.waiting)throw Error('no waiting worker');requested=true;$('updateNow').disabled=$('updateLater').disabled=true;reg.waiting.postMessage({type:'ROC_ACTIVATE'});timeout=setTimeout(fail,20000);}catch(e){fail();}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(requested){clearTimeout(timeout);location.reload();}else if(initialController){notice.hidden=true;}initialController=navigator.serviceWorker.controller;});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{reg=r;offer();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')offer();});});const check=()=>{if(!document.hidden){r.update().catch(()=>{});offer();}};document.addEventListener('visibilitychange',check);setInterval(check,300000);check();}).catch(()=>{});
 // Recovery is explicit: never overwrite newer progress automatically.
 const restore=document.createElement('button');restore.type='button';restore.textContent='Update-Backup / Restore backup';$('manage').after(restore);
 restore.onclick=()=>{try{const b=JSON.parse(localStorage.getItem(backupKey)||'null');if(!b?.data){alert(tr('Keine Update-Sicherung vorhanden.','No update backup available.'));return;}if(!confirm(tr('Sicherung vom '+b.date+' wiederherstellen? Neuere Spielstände können überschrieben werden.','Restore backup from '+b.date+'? Newer progress may be overwritten.')))return;for(const [k,v] of Object.entries(b.data))if(isData(k)&&typeof v==='string')localStorage.setItem(k,v);location.reload();}catch(e){alert(tr('Wiederherstellung fehlgeschlagen.','Restore failed.'));}};
})();
