/* ROC Analytics Basis 16+ · 0.6.4 | Only consented daily page counts.
   Never collects a browser/session ID, country, URL, load time, error or age value.
   Self-declaration is not age verification. Legal review before enabling. */
(()=>{
'use strict';
const src=document.currentScript;
if(!src||window.ROCAnalytics)return;
const ds=src.dataset,site=ds.site;
if(!/^[A-Za-z0-9_-]{1,60}$/.test(site||'')||!ds.consentTarget)return;
let endpoint;
try{
 const u=new URL(ds.endpoint);
 if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)return;
 endpoint=new URL(u.href.replace(/\/$/,'')+'/collect/basic');endpoint.searchParams.set('site',site);
}catch{return}
const mount=document.getElementById(ds.consentTarget);
if(!mount)return;
const key='roc-privacy:'+site,version=(ds.privacyVersion||'1').slice(0,40)+'|basis16|1';
const DENY_TTL=180*86400000,ALLOW_TTL=12*3600000;
const languageMode=['de','en'].includes(ds.privacyLang)?ds.privacyLang:'auto';
const language=()=>languageMode==='auto'?(/^de(?:[-_]|$)/i.test(document.documentElement.lang||navigator.language||'')?'de':'en'):languageMode;
function policyFor(l){
 try{const raw=l==='de'?ds.privacyUrlDe:ds.privacyUrlEn;const u=new URL(raw||'',document.baseURI);return raw&&u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}
}
function valid(r,choice,ttl){
 return !!r&&r.choice===choice&&r.version===version&&Number.isFinite(r.time)&&Date.now()>=r.time&&Date.now()-r.time<ttl;
}
function read(storage){try{return JSON.parse(window[storage].getItem(key)||'null')}catch{return null}}
function write(storage,r){try{window[storage].setItem(key,JSON.stringify(r));return true}catch{return false}}
function remove(storage){try{window[storage].removeItem(key)}catch{}}
// Discard an older extended grant; keep unexpired older refusals, without renewing them.
const old=read('localStorage');
if(old&&typeof old.version==='string'&&/\|0\.6\|[01]{3}$/.test(old.version)){
 if(old.choice==='necessary'&&Number.isFinite(old.time)&&Date.now()>=old.time&&Date.now()-old.time<DENY_TTL){
  if(!write('localStorage',{choice:'necessary',version,time:old.time}))remove('localStorage');
 }else remove('localStorage');
}
try{window.sessionStorage.removeItem('roc-analytics-session:'+site)}catch{}
let record=valid(read('localStorage'),'necessary',DENY_TTL)?read('localStorage'):valid(read('sessionStorage'),'allow',ALLOW_TTL)?read('sessionStorage'):null;
let lang=language(),policy=policyFor(lang),sent=false;
function allowed(){
 return !!policy&&valid(record,'allow',ALLOW_TTL)&&!valid(read('localStorage'),'necessary',DENY_TTL);
}
function sendOnce(){
 if(sent||!allowed())return;
 if(navigator.onLine===false){sent=true;return}
 // One attempted count per document, no retry, no offline queue, no event stream.
 sent=true;
 fetch(endpoint.href,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain'},body:JSON.stringify({kind:'page',consent:true}),keepalive:true}).catch(()=>{});
}
function deny(){
 record={choice:'necessary',version,time:Date.now()};
 remove('sessionStorage');write('localStorage',record);
}
function approve(){
 if(!policy||!ageYes.checked)return;
 // Only affirmative consent in this tab, not a persistent grant on a shared device.
 remove('localStorage');
 if(valid(read('localStorage'),'necessary',DENY_TTL)){deny();apply();return}
 record={choice:'allow',version,time:Date.now()};
 write('sessionStorage',record);apply();
}
const all={
 de:{
 title:'Datenschutz',region:'Datenschutz-Einstellungen',
 intro:'Wir möchten wissen, wie oft diese Seite geöffnet wird. Das hilft uns, die Anwendung weiterzuentwickeln.',
 necessary:'Notwendige Funktionen',necessaryDesc:'Spielen, Lernen, lokale Einstellungen und Spielstände wie bisher.',active:'Immer verfügbar',
 optional:'Optionale Aufrufzählung',optionalDesc:'Nur die Anzahl der Seitenaufrufe pro Tag. Keine Besucherkennung, kein Zugriffsland, keine Sitzungen, keine Spiel- oder Lerndaten.',voluntary:'Freiwillig',
 age:'Bist du mindestens 16 Jahre alt?',ageYes:'Ja, ich bin mindestens 16 Jahre alt.',ageNo:'Nein, ich bin jünger als 16 Jahre.',
 ageNote:'Wenn du jünger bist oder keine Statistik möchtest, wähle „Nur notwendige“. Du kannst alles weiterhin nutzen. Auf einem gemeinsam mit Kindern genutzten Gerät wähle bitte ebenfalls „Nur notwendige“.',
 allow:'Statistik erlauben',deny:'Nur notwendige',settings:'Datenschutz-Einstellungen',
 stored:'Erlaubnis nur für diesen Tab, bis zu 12 Stunden. Ablehnung bis zu 180 Tage. Du kannst jederzeit widerrufen. ',
 policy:'Datenschutzhinweise',missing:'Datenschutzhinweise fehlen. Statistik kann nicht aktiviert werden.',
 allowed:'Aufrufzählung für diesen Tab erlaubt.',denied:'Nur notwendige Funktionen gewählt.',ask:'Die Statistik ist ausgeschaltet, bis du sie ausdrücklich erlaubst.'
 },
 en:{
 title:'Privacy',region:'Privacy settings',
 intro:'We would like to know how often this page is opened. This helps us improve the application.',
 necessary:'Necessary functions',necessaryDesc:'Play, learn and use local settings and game progress as before.',active:'Always available',
 optional:'Optional page-view counting',optionalDesc:'Only the number of page views per day. No visitor identifier, country, sessions, game or learning data.',voluntary:'Optional',
 age:'Are you at least 16 years old?',ageYes:'Yes, I am at least 16 years old.',ageNo:'No, I am younger than 16.',
 ageNote:'If you are younger or do not want analytics, choose “Necessary only”. You can still use everything. On a device shared with children, please also choose “Necessary only”.',
 allow:'Allow analytics',deny:'Necessary only',settings:'Privacy settings',
 stored:'Permission applies only to this tab, for up to 12 hours. Refusal is saved for up to 180 days. Withdraw at any time. ',
 policy:'Privacy notice',missing:'The privacy notice is missing. Analytics cannot be enabled.',
 allowed:'Page-view counting allowed for this tab.',denied:'Necessary functions only.',ask:'Analytics is off until you explicitly allow it.'
 }
};
const host=document.createElement('div');mount.append(host);
const root=host.attachShadow?host.attachShadow({mode:'open'}):host;
const el=(tag,cls='',content)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(content!==undefined)a.textContent=content;return a};
const accent=/^#[0-9a-f]{6}$/i.test(ds.privacyAccent||'')?ds.privacyAccent:'#59dcca';
const style=el('style');style.textContent=`
:host{all:initial;color-scheme:dark} .ui{--bg:#181a1d;--fg:#f1f3f5;--muted:#c0c6ce;--line:#555b65;--button:#25282d;--accent:${accent};font:15px/1.45 system-ui,-apple-system,sans-serif;box-sizing:border-box;color:var(--fg);text-align:left}
.ui *, .ui *::before,.ui *::after{box-sizing:border-box}.ui [hidden]{display:none!important}
.ui .panel{position:fixed;z-index:2147483646;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:min(565px,calc(100vw - 24px));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-top:3px solid var(--accent);border-radius:16px;padding:20px;box-shadow:0 12px 70px #000b}
.ui h2{font:700 19px/1.3 system-ui;margin:0 0 10px;overflow-wrap:anywhere;color:var(--fg)}.ui p{margin:0 0 10px;color:var(--muted);font:inherit}
.ui .row{padding:10px 0;border-top:1px solid var(--line)}.ui strong,.ui legend{font:650 15px/1.4 system-ui;color:var(--fg)}.ui .sub{display:block;color:var(--muted);font:13px/1.4 system-ui;margin-top:3px}
.ui .tag{float:right;font:600 11px/1.5 system-ui;color:var(--fg);border:1px solid var(--line);border-radius:12px;padding:1px 9px;margin-left:10px}
.ui fieldset{margin:8px 0 12px;min-width:0;border:1px solid var(--line);border-radius:10px;padding:8px 10px}.ui legend{padding:0 5px}
.ui .age-row{display:flex;align-items:flex-start;gap:8px;cursor:pointer;padding:7px 0;font:14px/1.4 system-ui}.ui input{appearance:auto;accent-color:var(--accent);margin:3px 0 0;flex:0 0 auto;width:17px;height:17px}
.ui .age-note{font:12px/1.4 system-ui;margin:6px 0 1px}
.ui .actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 9px}.ui button{appearance:none;min-height:44px;background:var(--button);color:var(--fg);border:1px solid var(--line);border-radius:9px;padding:9px;font:600 14px/1.35 system-ui;cursor:pointer;text-align:center;white-space:normal}
.ui button:hover{border-color:var(--accent)}.ui button:disabled{opacity:.5;cursor:not-allowed}.ui button:focus-visible,.ui a:focus-visible,.ui input:focus-visible{outline:2px solid var(--fg);outline-offset:3px}
.ui a{color:var(--fg);text-decoration:underline;text-underline-offset:2px}.ui .foot{font:12px/1.45 system-ui;margin:0 0 5px}.ui .launcher{display:inline-block;background:transparent;color:var(--fg);border:0;box-shadow:none;padding:10px 12px;text-decoration:underline;text-underline-offset:3px;font:13px/1.4 system-ui}
.ui.footer-link{text-align:center}.ui.footer-link .panel{text-align:left}
@media(max-width:420px){.ui .panel{padding:15px}.ui .actions{gap:7px}.ui button{font-size:13px}}
`;
const ui=el('div','ui footer-link'),panel=el('section','panel'),title=el('h2'),intro=el('p');
panel.setAttribute('role','region');
function row(){const wrap=el('div','row'),tag=el('span','tag'),label=el('strong'),desc=el('span','sub');wrap.append(tag,label,desc);return{wrap,tag,label,desc}}
const necessary=row(),optional=row(),age=el('fieldset'),legend=el('legend');
const labY=el('label','age-row'),labN=el('label','age-row'),ageYes=el('input'),ageNo=el('input'),ageYesText=el('span'),ageNoText=el('span');
ageYes.type=ageNo.type='radio';ageYes.name=ageNo.name='roc-analytics-age';ageYes.checked=ageNo.checked=false;
labY.append(ageYes,ageYesText);labN.append(ageNo,ageNoText);
const ageNote=el('p','age-note');age.append(legend,labY,labN,ageNote);
const actions=el('div','actions'),yes=el('button'),no=el('button'),launcher=el('button','launcher');
yes.type=no.type=launcher.type='button';actions.append(yes,no);
const status=el('p','foot'),footer=el('p','foot'),stored=el('span'),link=el('a');
status.setAttribute('role','status');footer.append(stored,link);
panel.append(title,intro,necessary.wrap,optional.wrap,age,actions,status,footer);ui.append(panel,launcher);root.append(style,ui);
function labels(){
 const t=all[lang];ui.lang=lang;title.textContent=(ds.privacyName||site)+' · '+t.title;panel.setAttribute('aria-label',t.region);intro.textContent=t.intro;
 necessary.tag.textContent=t.active;necessary.label.textContent=t.necessary;necessary.desc.textContent=t.necessaryDesc;
 optional.tag.textContent=t.voluntary;optional.label.textContent=t.optional;optional.desc.textContent=t.optionalDesc;
 legend.textContent=t.age;ageYesText.textContent=t.ageYes;ageNoText.textContent=t.ageNo;ageNote.textContent=t.ageNote;
 yes.textContent=t.allow;no.textContent=t.deny;launcher.textContent=t.settings;
 stored.textContent=policy?t.stored:t.missing;link.textContent=t.policy;link.hidden=!policy;link.href=policy||'';
 yes.disabled=!policy||!ageYes.checked||ageNo.checked;
}
function show(open,focus=false){
 panel.hidden=!open;launcher.hidden=open;launcher.setAttribute('aria-expanded',String(open));
 if(focus)(open?ageYes:launcher).focus();
}
function apply(open=false){
 const t=all[lang];if(allowed())sendOnce();
 status.textContent=allowed()?t.allowed:valid(record,'necessary',DENY_TTL)?t.denied:t.ask;
 show(open||(!allowed()&&!valid(record,'necessary',DENY_TTL)));
}
function openSettings(){ageYes.checked=ageNo.checked=false;labels();apply(true);ageYes.focus()}
ageYes.addEventListener('change',()=>{if(ageYes.checked)ageNo.checked=false;labels()});
ageNo.addEventListener('change',()=>{if(ageNo.checked){ageYes.checked=false;deny();labels();apply(true)}});
yes.addEventListener('click',()=>{if(ageYes.checked&&!ageNo.checked)approve()});
no.addEventListener('click',()=>{deny();apply();launcher.focus({preventScroll:true})});
launcher.addEventListener('click',openSettings);
// No external "start" can create permission. Only the checked adult declaration and consent can.
window.ROCAnalytics={start(){sendOnce()},stop(){deny();apply()},settings:openSettings};
function recheck(){
 const next=language(),url=policyFor(next),open=!panel.hidden;
 lang=next;policy=url;
 if(!valid(record,'allow',ALLOW_TTL)&&!valid(record,'necessary',DENY_TTL)){record=null;remove('sessionStorage')}
 labels();apply(open);
}
window.addEventListener('storage',e=>{
 if(e.key!==key&&e.key!==null)return;
 // A refusal in another tab invalidates any grant on this same device.
 const r=read('localStorage');
 if(valid(r,'necessary',DENY_TTL)){record=r;remove('sessionStorage');labels();apply()}
 else if(e.key===null){record=null;remove('sessionStorage');labels();apply()}
});
window.addEventListener('focus',recheck);document.addEventListener('visibilitychange',recheck);
if(languageMode==='auto'&&typeof MutationObserver==='function')new MutationObserver(recheck).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
setInterval(recheck,60000);
labels();apply();
})();
