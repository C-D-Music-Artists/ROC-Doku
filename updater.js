'use strict';
// Updates are staged by the browser; activation requires explicit consent.
(()=>{
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
 const VERSION='1.0.15';
 const newer=(a,b)=>{if(!/^\d+\.\d+\.\d+$/.test(a))return false;const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i];}return false;};
 const backupKey='roc-update-backup-v1';
 const isData=k=>k==='roc-profiles'||k==='roc-active-profile'||/^roc-doku-v01(?::|$)|^roc-doku-stats(?::|$)|^roc-display-/.test(k);
 const de=()=>s.lang==='de';
 const tr=(a,b)=>de()?a:b;
 const dialog=document.createElement('dialog');dialog.id='updateDialog';dialog.setAttribute('aria-labelledby','updateTitle');
 dialog.innerHTML='<h2 id="updateTitle"></h2><p id="updateText"></p><p id="updateError" role="status"></p><button id="updateLater" type="button"></button><button id="updateNow" type="button"></button>';
 document.body.append(dialog);
 const notice=document.createElement('button');notice.id='updateNotice';notice.type='button';notice.hidden=true;document.body.append(notice);
 let reg,requested=false,timeout,online=null,checking=false;
 function labels(){notice.textContent=tr('↻ Update verfügbar','↻ Update available');$('updateTitle').textContent=tr('Eine neue Version ist verfügbar!','A new version is available!');$('updateText').textContent=VERSION+' → '+online+' · '+tr('Du kannst dein Spiel in Ruhe beenden oder es speichern und jetzt aktualisieren.','Finish your game at your own pace, or save it and update now.');$('updateLater').textContent=tr('Später aktualisieren','Update later');$('updateNow').textContent=tr('Spiel speichern und jetzt aktualisieren','Save game and update now');}
 function offer(){notice.hidden=!(online&&newer(online,VERSION)&&reg?.waiting&&!requested);if(!notice.hidden)labels();else if(dialog.open&&!requested)dialog.close();}
 notice.onclick=()=>{if(notice.hidden)return;labels();$('updateError').textContent='';if(!document.querySelector('dialog[open]'))dialog.showModal();};
 $('updateLater').onclick=()=>dialog.close();dialog.addEventListener('cancel',e=>{if(requested)e.preventDefault()});
 function backup(){save();const current=JSON.stringify(s);if(localStorage.getItem(key)!==current)throw Error('save failed');const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(isData(k))data[k]=localStorage.getItem(k);}const value=JSON.stringify({date:new Date().toISOString(),data});localStorage.setItem(backupKey,value);if(localStorage.getItem(backupKey)!==value)throw Error('backup failed');}
 function fail(){requested=false;sessionStorage.removeItem('roc-update-target');clearTimeout(timeout);$('updateNow').disabled=$('updateLater').disabled=false;$('updateError').textContent=tr('Aktualisierung nicht abgeschlossen. Dein Spiel bleibt geöffnet. Bitte erneut versuchen.','Update not completed. Your game stays open. Please try again.');}
 $('updateNow').onclick=()=>{try{if(!online||!newer(online,VERSION)||!reg?.waiting)throw Error('no newer worker');backup();sessionStorage.setItem('roc-update-target',online);$('updateError').textContent=tr('Spielstand gesichert. Update wird installiert …','Game saved. Installing update …');requested=true;$('updateNow').disabled=$('updateLater').disabled=true;reg.waiting.postMessage({type:'ROC_ACTIVATE'});timeout=setTimeout(fail,20000);}catch(e){fail();}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(requested){clearTimeout(timeout);try{backup();location.reload();}catch(e){fail();}}else check();});
 const manual=document.createElement('button');manual.type='button';manual.dataset.rocUpdate='1';$('manage').after(manual);
 const status=document.createElement('p');status.setAttribute('role','status');manual.after(status);
 function manualLabel(){manual.textContent=tr('Nach Updates suchen','Check for updates')+' · '+VERSION;}
 manualLabel();document.addEventListener('click',manualLabel);
 async function check(user=false){if(checking||requested||!reg)return;checking=true;try{const r=await fetch('./version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('version');const v=(await r.json()).version;if(typeof v!=='string'||!/^\d+\.\d+\.\d+$/.test(v))throw Error('version');online=v;if(newer(v,VERSION))await reg.update();offer();if(user)status.textContent=newer(v,VERSION)?tr('Neue Version: ','New version: ')+v:tr('ROC-Doku ist auf dem neuesten Stand.','ROC-Doku is up to date.');}catch(e){online=null;offer();if(user)status.textContent=tr('Update-Prüfung derzeit nicht möglich.','Unable to check for updates.');}finally{checking=false;}}
 manual.onclick=()=>check(true);
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{reg=r;r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')offer();});});window.addEventListener('pageshow',()=>check());document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});setInterval(()=>{if(!document.hidden)check();},300000);check();}).catch(()=>{status.textContent=tr('Updater nicht verfügbar.','Updater unavailable.');});
 if(sessionStorage.getItem('roc-update-target')===VERSION){
  const success=document.createElement('dialog');success.id='updateSuccess';success.setAttribute('aria-labelledby','updateSuccessTitle');
  success.innerHTML='<button class="update-success-close" type="button">✕</button><div class="update-success-brand">★ ROC-Doku ★</div><div class="update-success-tagline">Rock Your Brain.</div><div class="update-success-check" aria-hidden="true">✓</div><h2 id="updateSuccessTitle"></h2><p class="update-success-message"></p><p class="update-success-detail"></p><button class="update-success-ok" type="button" autofocus></button>';
  document.body.append(success);
  const closeSuccess=()=>success.close();
  const x=success.querySelector('.update-success-close');x.setAttribute('aria-label',tr('Schließen','Close'));x.onclick=closeSuccess;
  success.querySelector('h2').textContent=tr('Update erfolgreich!','Update successful!');
  success.querySelector('.update-success-message').textContent=tr('Neue Version ROC-Doku '+VERSION+' ist installiert.','New version ROC-Doku '+VERSION+' is installed.');
  success.querySelector('.update-success-detail').textContent=tr('Deine bisherigen Spielerfolge bleiben erhalten.','Your existing achievements are preserved.');
  const ok=success.querySelector('.update-success-ok');ok.textContent=tr('OK – WEITER SPIELEN','OK – KEEP PLAYING');ok.onclick=closeSuccess;
  success.addEventListener('close',()=>success.remove(),{once:true});
  setTimeout(()=>{success.showModal();sessionStorage.removeItem('roc-update-target');},300);
 }
 const close=document.createElement('button');close.type='button';close.textContent='✕';close.setAttribute('aria-label','Close / Schließen');close.onclick=()=>{if(!requested)dialog.close();};dialog.prepend(close);
 // Recovery is explicit: never overwrite newer progress automatically.
 const restore=document.createElement('button');restore.type='button';restore.textContent='Update-Backup / Restore backup';$('manage').after(restore);
 restore.onclick=()=>{try{const b=JSON.parse(localStorage.getItem(backupKey)||'null');if(!b?.data){alert(tr('Keine Update-Sicherung vorhanden.','No update backup available.'));return;}if(!confirm(tr('Sicherung vom '+b.date+' wiederherstellen? Neuere Spielstände können überschrieben werden.','Restore backup from '+b.date+'? Newer progress may be overwritten.')))return;for(const [k,v] of Object.entries(b.data))if(isData(k)&&typeof v==='string')localStorage.setItem(k,v);location.reload();}catch(e){alert(tr('Wiederherstellung fehlgeschlagen.','Restore failed.'));}};
})();
