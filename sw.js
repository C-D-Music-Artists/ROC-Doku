'use strict';
// A single verified release for every device. No player-storage operations in the worker.
const VERSION='1.0.22', CACHE='roc-doku-1022';
const HASHES={"./data-migration.js":"e5b348c3ff0b19e9a0281ceb3083cd1731b8a3ee74359ec7dbeb88ad9e9ee54d","./roc-tracker-basis16.js":"b665396cdfc463832dafb2a68fd849016692e00dc1517820fe972e57306b2ec2","./roc-privacy-links.js":"a80e00645dbc959145ca31c390f741d436fb3cd0cc8b52e3c5bb5a1870e62c3d","./recovery.js":"2a3d0a012e125f47b6e10908310f10656d87220ece036d70545070731dd89d22","./academy.js":"21f27d0206864c821aea008fe02d012a4cc48f61fb1c28a9da84dbee63399c2f","./assets/trophies/bronze.svg":"f3c3a2fc89a64ba3535a5018859058a0524dcae146cb4655ec3dbefab3e68fb2","./assets/trophies/silver.svg":"b0abcdc792fe6e99e4cbe81d71e36882a7b8a2d1a4dd89135a645b85093d24ae","./assets/trophies/gold.svg":"f2e79786a5797dda8ac889501fb3266b0793d90b7f98dc03a4aa5806ec36105f","./assets/trophies/champion.svg":"7158493845783f7ffa3f9d89eadb9a30f0df890bcc566cbdf6505d2ccdf8c42a","./assets/frames/be-rich.svg":"e306f8cef4c3d46f4b793e21eab5e78feef5a6678227e0096de4cf6d0778b72b","./assets/frames/under-two-moons.svg":"d4325c27f225625d4e2f8d6b6328c31a2aa0c66e2d82af9415a00fec53b1792c","./assets/frames/the-prophecy.svg":"26fb6e059f6e04b130cb44ee7fa299432c339df638c34f891617b92342ee85a0","./assets/frames/on-my-way.svg":"3e2e29570dcf03863b6c33918714018fda8306fdb22690d6bfd8354221199006","./assets/frames/be-rich-classic.svg":"00595057409be3c67820d0cad3afbd166dec28655d4777f437fb0b9e42fecfc4","./assets/frames/fade-to-black.svg":"d757b3a2b282a6fc8634720a57b2bae4c274464c76330b69d2f3505099e10cd3","./assets/frames/be-a-star.svg":"4ec0062df2f871c368d6212024edcf9a5ad5e252905613fca3d60729b4e06879","./assets/cinematic/be-rich.webp":"8481bea73afa8a6648a1ac37a30e938897225b93036b3d8ffec3e2e046da3fbc","./assets/cinematic/be-rich-classic.webp":"7b47bce66bf2c483acffb9d6fc13b3d1569340541b5d36dbe3898b8b9a9ed31d","./assets/cinematic/on-my-way.webp":"b559bdea386c0e47292804ae903fb8ee4a45eec1c948efd333a243cb4434092a","./assets/cinematic/the-prophecy.webp":"f573fff3a925d0160f0fbdafdbf63dafe8f38fcbcc0a0c57d39712d1428b7f19","./assets/cinematic/under-two-moons.webp":"8708b0c72a56ff9ea7cbd5a5b941cbdd503ced9cef03bcebb42265db94dc6908","./assets/cinematic/fade-to-black.webp":"b5af4e76f4d3415656ae59bd37add1cc2f20a9f5857613a860e343c918804325","./assets/cinematic/be-a-star.webp":"3cc07b3498f1c148887aab3a6043bc94d261d50bd15ad43ab476af890f9610bc","./":"a7ea81a5ea55b60b409478100cd1bc2553d073d15eefd165e38324c029561893","./index.html":"a7ea81a5ea55b60b409478100cd1bc2553d073d15eefd165e38324c029561893","./assets/logo.webp":"cab298b9aecebc0d200edae6a57ff6299a3d83f878e8e12dbb880b6cb3bb2256","./assets/song-stage.webp":"a840c9aa570dbc6c203a5fce8d9773c3696184ec6c5711126146031c92ad491c","./assets/christmas.webp":"6194c3f58db34bbefc2944cba6b902aa6471cfa6b3d68074f0707700c33baa29","./assets/life-background.webp":"180321106f4475deb107fafd2273413531061ad01fe9fdad6f6ad769d7b87e22","./assets/life-butterfly.webp":"05a010daaec133ef6ab71025cbd9466cc50be55ac3c15770f90da35857cd5d0d","./assets/life-chameleon.webp":"4e265fc17c035f4392c45600e1c62145c573039b5674760490b5b74ea0593398","./assets/life-fantasy.webp":"1b34a138c8ea1a73b50923a736e9325d05a734195db170e48aa94323581f8f68","./assets/life-portrait.webp":"1caff1237bd10476fa587b73da288aa1e07896fb782e28fd76a31531e6f9695d","./assets/nye-city.webp":"6887f3e666eebf90d459b2fabdb39732ca354662dd691ca5be6d753a2abb6ba6","./assets/heart.svg":"0b582d44a7fbd56f4e7d520594d327eebf6e2bf42f534466b549b1cbd98aae3d","./assets/guitar-neck.webp":"cdcfa011a74b919e8812b703c20e3756d57575ec0db150148a2dca822701c671","./style.css":"12aac09c03a5fb8b9e36eb97d43247021022a94b0e41917c4ff6e49e82adf390","./app.js":"978f98ec811ec41850dcf748cac9958f60db7b5df17bf32716da4ba27fb87a02","./updater.js":"c22cc4004aa104c57bb17feadda68e016313b400d24ddd89559326579f2212a2","./promotion.js":"25780fb6539a5a02c019ca52c9b9819e6009e5e0e23d94576f6d4bb0c2e0ffbf","./assets/gallery/be-a-star.webp":"2f91140298fd6535c398780b029ae51bb2c9b069366b7b5f31c454c812daca7b","./assets/gallery/be-rich.webp":"2b88e61477066b0898671db5999c3e32749c88dae12bc01bac57382c0393c6cd","./assets/gallery/be-rich-classic.webp":"3302d0c933116965d78e19f6a21dae453196bb69bec4884cb2303fa68fb4164d","./assets/gallery/colourful-life.webp":"3a6639248071b1bea9e34133e797e80cdb69c74e4a2a3240fa9002c93644e22f","./assets/gallery/fade-to-black.webp":"1e57fba058fff1f395424107c392d93b21eb3c9072ab5b40835fe267bda0b6e5","./assets/gallery/on-my-way.webp":"8f095cd26b9ab37656d7b96c35c9ceff2e452b5d827f036aabb454e6e8ceef3f","./assets/gallery/the-prophecy.webp":"5e9b8d59448d6eb14695e5dd8ae44508a2804bb187b7b305b49ba9927d8fe951","./assets/gallery/under-two-moons.webp":"3748111dafd2d2f7f11a5c10f416af53c0be465f5795cbb7cc25898935eff303","./manifest.json":"cbe521bc92088f45cad8ebcb531e5d383a447996c7ea8cc66ce6dfea34a595af","./icon-192.png":"af609205adfc6d95f906f1f3a3d5218872119d0b780cbc6f7be6e5e62bea064b","./icon-512.png":"492c01f152bed8a8299edea1700310c89e4e9414cc519c1532cedfa28fb5665f","./icon-maskable-512.png":"8b3f17bacfac359f019387f1e80fb5d725538a517320f0fda6a16f35b55dbff7","./apple-touch-icon.png":"3f7f4fa96e288bed34ecbc4e6d721009d91dc6234a7a713a06c817c7e3a632b3","./favicon-32.png":"24dccf95cb14792faa990f8c1eb955e58e07b3f5a85e981637d38bf11f13d3a7","./favicon-16.png":"76b3a477ec9d17ca03901bbf37450908e22009a1798530f6f23ec45d3e8a1d33","./favicon.ico":"3b02193be54d0680b2f6eaa8d3a7ccacd9f3c10c1891ea2fd9f883bf961bd03b"};
const SCOPE=new URL(self.registration.scope);
const inside=u=>u.origin===SCOPE.origin&&u.pathname.startsWith(SCOPE.pathname);
const clean=async()=>{for(const k of await caches.keys())if(/^roc-doku-\d+$/.test(k)&&k!==CACHE)await caches.delete(k);};
async function readVersion(){
 const r=await fetch(new URL('version.json',SCOPE),{cache:'no-store'});
 if(!r.ok||((await r.json()).version!==VERSION))throw Error('Release metadata mismatch');
}
async function stage(){
 await readVersion();
 // Verify the exact bytes of every file before changing the release cache.
 const entries=await Promise.all(Object.entries(HASHES).map(async([path,hash])=>{
  const url=new URL(path,SCOPE);
  const r=await fetch(new Request(url,{cache:'reload',credentials:'same-origin'}));
  if(!r.ok||!inside(new URL(r.url||url)))throw Error('Missing asset: '+path);
  const bytes=await r.clone().arrayBuffer();
  const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  if(actual!==hash)throw Error('Release mismatch: '+path);
  return [url.href,r];
 }));
 await readVersion();
 const c=await caches.open(CACHE);
 await Promise.all(entries.map(([url,r])=>c.put(url,r)));
}
self.addEventListener('install',e=>e.waitUntil(stage()));
self.addEventListener('activate',e=>e.waitUntil(clean().then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!inside(u))return;
 if(u.pathname===new URL('version.json',SCOPE).pathname){
  e.respondWith(fetch(e.request,{cache:'no-store'}));return;
 }
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),hit=await c.match(e.request);
  if(hit)return hit;
  if(e.request.mode==='navigate'&&u.pathname===SCOPE.pathname)return (await c.match(new URL('index.html',SCOPE).href))||fetch(e.request);
  return fetch(e.request);
 })());
});
self.addEventListener('message',e=>{
 let authorized=false;
 try{authorized=!!e.source?.url&&inside(new URL(e.source.url));}catch{}
 if(!authorized)return;
 if(e.data?.type==='ROC_VERSION'&&e.ports?.[0]){e.ports[0].postMessage({version:VERSION});return;}
 // 1.0.x and the separate 0.3.9 branch used different activation messages.
 if(e.data?.type==='ROC_ACTIVATE'||(e.data?.type==='ROC_DOKU_ACTIVATE'&&e.data.app===SCOPE.pathname)){
  e.waitUntil(self.skipWaiting());return;
 }
 if(e.data?.type!=='ROC_REPAIR'||!e.ports?.[0])return;
 e.waitUntil((async()=>{try{await stage();await clean();e.ports[0].postMessage({ok:true});}catch{e.ports[0].postMessage({ok:false});}})());
});
