/* MoflixBD video player: native engine (ExoPlayer bridge), player screen markup, gestures, panels, subtitles, audio and resume. Loaded by index.html. */
document.body.insertAdjacentHTML("beforeend",`<div id="pl"><div id="art"><svg viewBox="0 0 810 960" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ef" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#14285a" stop-opacity="0"/><stop offset=".65" stop-color="#2a4a9a" stop-opacity=".16"/><stop offset=".9" stop-color="#4678e6" stop-opacity=".5"/><stop offset="1" stop-color="#78aaff" stop-opacity=".75"/></radialGradient><radialGradient id="ew" cx=".5" cy="1" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="es" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a96ff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient><g id="n1"><ellipse cx="0" cy="0" rx="26" ry="20" transform="rotate(-22)"/><rect x="20" y="-110" width="7" height="105"/><path d="M27 -110C70 -92 72 -55 50 -40C62 -62 52 -78 27 -84z"/></g><g id="n2"><ellipse cx="0" cy="0" rx="24" ry="18" transform="rotate(-22)"/><ellipse cx="90" cy="-14" rx="24" ry="18" transform="rotate(-22)"/><rect x="18" y="-105" width="7" height="100"/><rect x="108" y="-120" width="7" height="100"/><path d="M18 -105L115 -122V-95L18 -78z"/></g></defs><g class="ae"><ellipse cx="215" cy="560" rx="125" ry="255" transform="rotate(-8 215 560)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="215" cy="560" rx="125" ry="255" transform="rotate(-8 215 560)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="330" cy="650" rx="150" ry="300" transform="rotate(5 330 650)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="330" cy="650" rx="150" ry="300" transform="rotate(5 330 650)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="440" cy="330" rx="185" ry="300" transform="rotate(-6 440 330)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="440" cy="330" rx="185" ry="300" transform="rotate(-6 440 330)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="520" cy="570" rx="140" ry="290" transform="rotate(6 520 570)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="520" cy="570" rx="140" ry="290" transform="rotate(6 520 570)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="640" cy="330" rx="125" ry="240" transform="rotate(10 640 330)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="640" cy="330" rx="125" ry="240" transform="rotate(10 640 330)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="700" cy="520" rx="115" ry="250" transform="rotate(-4 700 520)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="700" cy="520" rx="115" ry="250" transform="rotate(-4 700 520)" fill="url(#ew)"/></g><g class="ae"><ellipse cx="410" cy="700" rx="155" ry="255" transform="rotate(0 410 700)" fill="url(#ef)" stroke="url(#es)" stroke-width="5"/><ellipse cx="410" cy="700" rx="155" ry="255" transform="rotate(0 410 700)" fill="url(#ew)"/></g><use href="#n1" transform="translate(330 420) scale(1.1)" fill="#dfe9ff" opacity="0.7"/><use href="#n2" transform="translate(470 250) scale(1.0)" fill="#7fa8ff" opacity="0.75"/><use href="#n1" transform="translate(640 300) scale(1.2)" fill="#dfe9ff" opacity="0.8"/><use href="#n1" transform="translate(240 640) scale(1.0)" fill="#7fa8ff" opacity="0.6"/><use href="#n2" transform="translate(300 520) scale(0.9)" fill="#dfe9ff" opacity="0.7"/><use href="#n1" transform="translate(590 640) scale(1.1)" fill="#7fa8ff" opacity="0.65"/><use href="#n2" transform="translate(420 760) scale(0.9)" fill="#dfe9ff" opacity="0.55"/><use href="#n1" transform="translate(700 560) scale(0.9)" fill="#7fa8ff" opacity="0.6"/></svg></div><video id="v" playsinline></video><div id="sx"><span id="sxt">2.0x</span><svg viewBox="0 0 24 24"><path d="M4 6l8 6-8 6z"/><path d="M12 6l8 6-8 6z"/></svg></div><div class="vi l" id="vib"><span class="vic"></span><div class="vt"><i></i></div><b>0%</b></div><div class="vi r" id="viv"><span class="vic"></span><div class="vt"><i></i></div><b>0%</b></div><div id="ld"><div class="sw"><div class="sp"></div><div id="lp">0%</div></div><div class="lt">Loading video…</div><div class="ls" id="ls"></div></div><div id="st"></div><div id="cm"></div>
<div class="ov" id="pt"><button class="pbtn" id="bk"><i data-ic="back"></i></button><div class="tt"><b id="pn"></b><small id="ps"></small></div><small id="ck"></small><small id="bt"></small><button class="pbtn" id="fv"><i data-ic="hearto"></i></button><button class="pbtn" id="pp"><i data-ic="pip"></i></button></div>
<div class="ov" id="pc"><button class="pbtn sb" id="rw"><i data-ic="replay"></i><em>10</em></button><button class="pbtn" id="pz"><i data-ic="play"></i></button><button class="pbtn sb" id="fw"><i data-ic="replay"></i><em>10</em></button></div><div class="ov" id="pb"><div class="tm"><span id="t1">00:00</span><span id="t2">--:--</span></div><input type="range" id="sk" min="0" max="1000" value="0"><button class="pbtn" id="lk"><i data-ic="lock"></i>Lock</button><span style="flex:1"></span><button class="pbtn" id="b1"><i data-ic="subs"></i>Subtitles</button><button class="pbtn" id="b2"><i data-ic="music"></i>Audio</button><button class="pbtn" id="b3"><i data-ic="speed"></i>Speed</button><button class="pbtn" id="b4"><i data-ic="fit"></i>Fit</button><button class="pbtn" id="b5"><i data-ic="hdots"></i>More</button></div></div>
`);
const PL=NATIVE?Capacitor.Plugins.Pl:null;
S.s.eng=NATIVE?"Native":"Web";if(!S.s.acd)S.s.acd="7 days";if(!S.s.conn)S.s.conn="Auto";if(!S.s.cc)S.s.cc="512 MB";if(!S.s.dec)S.s.dec="HW+";if(!S.s.mq)S.s.mq="Auto";if(!S.s.bsave)S.s.bsave="Auto";
let RAMGB=navigator.deviceMemory||4;if(NATIVE)DL.ram().then(r=>{RAMGB=r.gb}).catch(()=>{});
const tierN=()=>RAMGB>=8?2:RAMGB>=4?1:0;
const aheadSec=()=>({Small:30,Normal:90,Large:180,Max:300})[S.s.ahead]||[60,150,240][tierN()];
const aheadTxt=()=>{const x=aheadSec();return"Now: "+x+"s ahead · "+Math.round(x*.53)+" MB"};
const connN=()=>S.s.conn==="Auto"||!S.s.conn?[4,8,16][tierN()]:+S.s.conn;
const readClip=()=>NATIVE?DL.clip().then(r=>r.text||""):readClip();
const copyClip=t=>NATIVE?DL.copy({text:t}):copyClip(t);
let brT=0,brV=1;let brErr=0;function dimTo(x){let d=$("#dim");if(!d){d=document.createElement("div");d.id="dim";d.style.cssText="position:absolute;inset:0;background:#000;pointer-events:none;opacity:0;z-index:2";$("#pl").append(d)}d.style.opacity=x<1?Math.min(.9,(1-x)*1.1):0}
function brSend(x){brV=x;if(!brT)brT=setTimeout(()=>{brT=0;PL.bright({v:brV}).catch(e=>{dimTo(brV);if(!brErr){brErr=1;toast("Brightness control failed: "+(e&&e.message||e))}})},45)}
let sysVol=1,sysMax=15,lastStep=-1;
let volErr=0;function setSysVol(x){sysVol=Math.max(0,Math.min(1,x));const k=Math.round(sysVol*sysMax);if(k!==lastStep){lastStep=k;PL.vol({v:sysVol}).catch(e=>{PL.volume({v:sysVol}).catch(()=>{});if(!volErr){volErr=1;toast("Volume control failed: "+(e&&e.message||e))}})}}
function refVol(){PL.getVol().then(r=>{sysVol=r.v;sysMax=r.max;lastStep=Math.round(r.v*r.max)}).catch(()=>{})}
if(NATIVE)refVol();
let BATT=null;try{navigator.getBattery().then(b=>{BATT=b})}catch(e){}
const saver=()=>!!(S.s.dsave||S.s.bsave==="On"||(S.s.bsave!=="Off"&&BATT&&BATT.level<=.2&&!BATT.charging));
let ENG="web";const st={pw:false,pos:0,dur:0,buf:0,wait:false,w:0,h:0,speed:1,vol:1,audio:[],text:[],ready:false,start:0};let stalls=[],offT=null;
const nat=u=>{let m=u.match(/^https?:\/\/[^/]+\/_capacitor_content_(\/.*)$/);if(m)return"content:/"+m[1];m=u.match(/^https?:\/\/[^/]+\/_capacitor_file_(\/.*)$/);if(m)return"file://"+m[1];return u};
function plOpts(){const sv=saver();const sec=sv?10:aheadSec();return{vmb:mbOf(S.s.cc),buf:[sec*1000,sec*1000],maxh:sv?720:({Auto:0,"4K":2160,"1440p":1440,"1080p":1080,"720p":720,"480p":480})[S.s.mq]||0,dec:S.s.dec||"HW+"}}
const mkT=(arr,txt)=>arr.map(a=>{const o={label:a.label,language:a.lang,kind:txt?"subtitles":"main",_s:a.sel,_i:a.i};
if(txt)Object.defineProperty(o,"mode",{get:()=>o._s?"showing":"hidden",set:val=>{if(val==="showing"){st.text.forEach(t=>t._s=false);o._s=true;PL.sub({i:a.i})}else{o._s=false;clearTimeout(offT);offT=setTimeout(()=>{if(!st.text.some(t=>t._s))PL.sub({i:-1})},60)}}});
else Object.defineProperty(o,"enabled",{get:()=>o._s,set:val=>{if(val){st.audio.forEach(t=>t._s=false);o._s=true;PL.audio({i:a.i})}}});return o});
function fire(n){try{const f=rv["on"+n];if(typeof f==="function")f.call(rv,new Event(n))}catch(e){console.error(e)}try{rv.dispatchEvent(new Event(n))}catch(e){}}
function startNative(u,pos,sp){ENG="native";if(cur)cur.nat=true;Object.assign(st,{pw:true,pos:pos*1000,dur:0,buf:0,wait:true,w:0,h:0,speed:sp||1,vol:1,audio:[],text:[],ready:false,start:pos>3?pos*1000:0});
try{rv.pause();rv.removeAttribute("src");rv.load()}catch(e){}
document.documentElement.classList.remove("npv");document.documentElement.classList.add("np");const o=plOpts();
PL.open({url:nat(u),speed:st.speed,bmin:o.buf[0],bmax:o.buf[1],maxh:o.maxh,dec:o.dec,vmb:o.vmb}).catch(e=>{toast("Native player failed: "+(e.message||e));natClose()})}
function natClose(){if(ENG!=="native")return;ENG="web";document.documentElement.classList.remove("np","npv");PL.close().catch(()=>{})}
function switchNative(msg){if(!NATIVE||!cur||cur.nat||ENG==="native")return;const pos=rv.currentTime||0,sp=rv.playbackRate||1;cur.h.eng="native";save();toast(msg);startNative(cur.u,pos,sp)}
function openSrc(u,sp){if(ENG==="native")natClose();const h=cur&&cur.h;if(NATIVE&&!/^blob:/.test(u)&&(S.s.eng==="Native"||(h&&h.eng==="native"))){startNative(u,0,sp);return}ENG="web";rv.src=u}
if(NATIVE)PL.addListener("pl",e=>{if(ENG!=="native")return;
if(e.t==="error"){fire("error");toast("Native player: "+e.msg);return}
const wasPw=st.pw;Object.assign(st,{pos:e.pos,dur:e.dur,buf:e.buf,pw:e.pw,wait:e.wait,w:e.w,h:e.h});
if(e.audio)st.audio=mkT(e.audio,false);if(e.text)st.text=mkT(e.text,true);
if(e.t==="tracks"){try{pnR()}catch(x){}}
if(e.t==="ready"&&!st.ready){st.ready=true;fire("loadedmetadata");fire("loadeddata");fire("canplay");fire("playing");if(!st.w)document.documentElement.classList.add("npv");try{subCss()}catch(x){}if(st.start>0){PL.seek({ms:st.start});st.start=0}try{sndApply()}catch(x){}}
if(e.t==="size")fire("resize");if(e.t==="frame")document.documentElement.classList.add("npv");
if(e.t==="state"){if(e.wait){fire("waiting");if(S.s.smooth){const n=Date.now();stalls=stalls.filter(t=>n-t<60000);stalls.push(n);if(stalls.length>=2&&st.h){const nx=[2160,1440,1080,720,480,360].find(x=>x<st.h);if(nx){PL.cap({h:nx});toast("Slow internet – lowering quality");stalls=[]}}}}else fire("canplay")}
if(e.pw!==wasPw)fire(e.pw?"play":"pause");
if(e.t==="ended"){st.pw=false;fire("pause");fire("ended")}
if(e.t==="time"){fire("timeupdate");fire("progress")}});
function makeV(rv){const styleP=new Proxy({},{set(o,k,val){if(k==="filter"){const m=/brightness\(([\d.]+)\)/.exec(val||"");if(m)brSend(+m[1]);return true}
if(ENG==="native"){if(k==="objectFit")PL.fit({m:val});else if(k==="transform"){const m=/scale\(([\d.]+)\)/.exec(val||"");PL.zoom({z:m?+m[1]:1})}return true}
rv.style[k]=val;return true},get(o,k){if(ENG==="native")return"";const x=rv.style[k];return typeof x==="function"?x.bind(rv.style):x}});
return new Proxy(rv,{get(t,p){if(p==="requestPictureInPicture")return()=>PL.pip();if(p==="style")return styleP;if(p==="volume")return sysVol;
if(ENG==="native"){switch(p){case"currentTime":return st.pos/1000;case"duration":return st.dur?st.dur/1000:NaN;case"paused":return!st.pw;case"playbackRate":return st.speed;
case"buffered":return{length:st.buf>0?1:0,start:()=>0,end:()=>st.buf/1000};case"videoWidth":return st.w;case"videoHeight":return st.h;
case"play":return()=>{PL.play();if(!st.pw){st.pw=true;fire("play")}return Promise.resolve()};case"pause":return()=>{PL.pause();if(st.pw){st.pw=false;fire("pause")}};
case"audioTracks":return st.audio;case"textTracks":return st.text;case"getVideoPlaybackQuality":return()=>({droppedVideoFrames:0});case"load":return()=>{};
case"removeAttribute":return a=>{if(a==="src")natClose();else t.removeAttribute(a)}}}
const x=Reflect.get(t,p);return typeof x==="function"?x.bind(t):x},
set(t,p,val){if(p==="volume"){setSysVol(val);return true}
if(ENG==="native"){switch(p){case"currentTime":st.pos=val*1000;PL.seek({ms:Math.round(val*1000)});return true;case"playbackRate":st.speed=val;PL.speed({v:val});return true;case"loop":PL.loop({on:!!val});return true}}return Reflect.set(t,p,val)}})}
async function nativePick(){try{const r=await PL.pick();const a=r.files||[];a.forEach(f=>{if(!files.some(x=>x.key===f.uri))files.push({key:f.uri,name:f.name,size:f.size,url:Capacitor.convertFileSrc(f.uri)})});if(a.length){toast(a.length+" video(s) added");lf="all";go("lib")}}catch(e){toast("Could not open files")}}
const pickFiles=()=>NATIVE?nativePick():pickFiles();
const mbOf=t=>/GB/.test(t)?parseFloat(t)*1024:parseFloat(t);
function autoClean(){if(NATIVE)PL.vcClean({mb:mbOf(S.s.cc),days:parseInt(S.s.acd)||7}).catch(()=>{})}
if(NATIVE)autoClean();
/* PLAYER */
const rv=$("#v");rv.setAttribute("poster","data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7");const v=NATIVE?makeV(rv):rv;
setInterval(()=>{if(!NATIVE||ENG!=="web"||S.s.eng!=="Auto"||!cur||cur.fb||rv.paused||!$("#pl").classList.contains("show"))return;if(rv.currentTime>2&&rv.webkitAudioDecodedByteCount===0&&rv.webkitVideoDecodedByteCount>0&&rv.volume>0&&!rv.muted){cur.fb=true;switchNative("No sound detected – switching to native player")}},1500);
rv.addEventListener("error",()=>{if(NATIVE&&ENG==="web"&&S.s.eng==="Auto"&&cur&&rv.getAttribute("src")&&!cur.fb){cur.fb=true;switchNative("Can’t play here – trying the native player")}});
setInterval(()=>{if(NATIVE&&$("#pl").classList.contains("show")&&!(typeof pts!=="undefined"&&pts.size))refVol()},1000);
let lockd=false,hideT,hold=null,fitI=0,loopOn=false;
function addHist(n,u,src){let h=S.h.find(x=>x.u===u);if(!h){h={n,u,src,pos:0};S.h.unshift(h)}else{S.h.splice(S.h.indexOf(h),1);S.h.unshift(h)}h.at=Date.now();save();return h}
function playUrl(u,o){if(!isUrl(u))return toast("Paste a valid video link");open_(nameOf(u),u,"stream",o)}
function playFile(f,o){if(!f)return toast("Pick this file again with Open file");open_(f.name,f.url,"phone",o,f.key)}
function open_(n,u,src,o,key){const h=addHist(n,src==="phone"?(key||u):u,src);cur={n,u,src,h,k:h.u};if(src==="phone")h.u=key;
$("#pn").textContent=n;$("#ps").textContent=src==="stream"?dsp():"Phone";$("#ls").textContent=src==="stream"&&dsp()?"Internet "+dsp():"";$("#fv i").innerHTML=ic(S.f.includes(cur.k)?"heart":"hearto");
v.querySelectorAll("track").forEach(t=>t.remove());v.preload={Small:"metadata",Auto:"auto",Normal:"auto",Large:"auto",Max:"auto"}[S.s.ahead];crossFix(u,src);const sp=h.spd||1;v.defaultPlaybackRate=sp;openSrc(u,sp);v.playbackRate=sp;if(NATIVE){refVol();PL.getBright().then(r=>{br=.3+1.2*r.v;dimTo(1)}).catch(()=>{})}zoomR();ab.a=ab.b=null;pnClose(1);$("#pl").classList.remove("vid");
const pos=o&&o.pos!==undefined?o.pos:(h.pos||0);v.onloadedmetadata=()=>{lockRot();if(!(o&&o.pos===0)&&pos>10&&pos<v.duration-10){v.pause();askResume(pos)}else if(pos>3&&pos<v.duration-5)v.currentTime=pos};
$("#pl").classList.add("show");$("#ld").classList.add("show");$("#lp").textContent="0%";subCss();v.play().catch(()=>{});showUi();
goFull();pzi();
if("mediaSession"in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:n,artist:APP})}
function askResume(pos){let d=$("#rsm");if(!d){d=document.createElement("div");d.id="rsm";$("#pl").append(d)}d.innerHTML=`<div class="rc"><div class="rci">${ic("play")}</div><h3>Continue watching?</h3><p>You stopped at ${fmtT(pos)}. Pick up where you left off or start from the beginning.</p><div class="rb"><button id="rso">Start over</button><button id="rct" class="pr">Continue</button></div></div>`;d.classList.add("on");
$("#rso").onclick=()=>{d.classList.remove("on");v.currentTime=0;v.play().catch(()=>{});showUi()};$("#rct").onclick=()=>{d.classList.remove("on");v.currentTime=pos;v.play().catch(()=>{});showUi()}}
function close_(){{const r=$("#rsm");if(r)r.classList.remove("on")}if(document.pictureInPictureElement)return;pnClose(1);if(cur&&isFinite(v.currentTime))cur.h.pos=v.currentTime;save();v.pause();v.removeAttribute("src");v.load();$("#pl").classList.remove("show");if(NATIVE){DL.screen({orient:"auto",immersive:false}).catch(()=>{});PL.bright({v:-1}).catch(()=>{});autoClean()}try{screen.orientation.unlock()}catch(e){}try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}if(tab==="his")his($("#m"))}
$("#bk").onclick=close_;
function lockRot(){if(NATIVE){const m=S.s.rot==="Auto"?(v.videoWidth&&v.videoHeight>v.videoWidth?"portrait":"landscape"):S.s.rot.toLowerCase();DL.screen({orient:m,immersive:true}).catch(()=>{});return}try{const m=S.s.rot==="Auto"?(v.videoWidth&&v.videoHeight>v.videoWidth?"portrait":"landscape"):S.s.rot.toLowerCase();screen.orientation.lock(m).catch(()=>{})}catch(e){}}
function goFull(){if(NATIVE){DL.screen({orient:S.s.rot==="Portrait"?"portrait":S.s.rot==="Landscape"?"landscape":"auto",immersive:true}).catch(()=>{});return}try{const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen;if(rq&&!document.fullscreenElement){const r=rq.call(d,{navigationUI:"hide"});if(r&&r.then)r.then(lockRot,lockRot);else lockRot()}else lockRot()}catch(e){lockRot()}}
/* play/pause + 10s skip */
function pzi(){$("#pz i").innerHTML=ic(v.paused?"play":"pause")}
v.addEventListener("play",pzi);v.addEventListener("pause",pzi);
$("#pz").onclick=()=>{v.paused?v.play().catch(()=>{}):v.pause();showUi()};
$("#rw").onclick=()=>{v.currentTime=Math.max(0,v.currentTime-10);cmsg("−10s");showUi()};
$("#fw").onclick=()=>{v.currentTime=Math.min(v.duration||1e9,v.currentTime+10);cmsg("+10s");showUi()};
v.onwaiting=v.onstalled=()=>$("#ld").classList.add("show");v.oncanplay=v.onplaying=()=>$("#ld").classList.remove("show");
v.onerror=()=>{$("#ld").classList.remove("show");toast("Cannot play this link. It may be blocked by the server (CORS) or an unsupported format."+(AC?" Sound effects were used in this session, so reload the page to play links without CORS.":""))};
v.onprogress=()=>{if(v.duration&&v.buffered.length)$("#lp").textContent=Math.round(v.buffered.end(v.buffered.length-1)/v.duration*100)+"%"};
v.ontimeupdate=()=>{if(!v.duration)return;if(!sk_)$("#sk").value=v.currentTime/v.duration*1000;$("#sk").style.setProperty("--p",(v.currentTime/v.duration*100)+"%");$("#t1").textContent=fmtT(v.currentTime);$("#t2").textContent=fmtT(v.duration);if(cur&&Math.floor(v.currentTime)%5===0){cur.h.pos=v.currentTime}if(S.s.stats)stats()};
let sk_=false;const sk=$("#sk");sk.oninput=()=>{sk_=true;if(v.duration){$("#t1").textContent=fmtT(sk.value/1000*v.duration);if(S.s.seekp)v.currentTime=sk.value/1000*v.duration}};sk.onchange=()=>{if(v.duration)v.currentTime=sk.value/1000*v.duration;sk_=false};
v.onended=()=>{if(cur){cur.h.pos=0;save()}};
const ovH=h=>["#pt","#pb","#pc"].forEach(i=>$(i).classList.toggle("hide",h));function showUi(){if(lockd)return;ovH(false);clearTimeout(hideT);hideT=setTimeout(()=>{if(!v.paused)ovH(true)},3500)}
$("#pl").addEventListener("click",e=>{if(gmv)return;if(e.target===rv||e.target.id==="pl"||e.target.id==="ld"){const hid=$("#pt").classList.contains("hide");if(lockd){$("#pb").classList.toggle("hide");return}if(hid)showUi();else ovH(true)}});
/* double tap seek + hold speed */
let lt=0,gmv=false,zoom=1,br=1,pts=new Map(),G=null;
function setZ(z){zoom=Math.min(4,Math.max(1,z));v.style.transform=zoom>1?`scale(${zoom})`:""}
function zoomR(){zoom=1;v.style.transform=""}
v.addEventListener("contextmenu",e=>e.preventDefault());
v.addEventListener("pointerdown",e=>{if(e.isPrimary){pts.clear();G=null;if(hold==="on"){v.playbackRate=+v.dataset.p||1;sx(0)}clearTimeout(hold);hold=null}try{rv.setPointerCapture(e.pointerId)}catch(x){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(pts.size===2){clearTimeout(hold);if(hold==="on"){v.playbackRate=+v.dataset.p||1;sx(0)}hold=null;const[a,b]=[...pts.values()];G={m:"pinch",d0:Math.hypot(a.x-b.x,a.y-b.y)||1,z0:zoom};lt=0;return}
if(pts.size>2)return;
const x=e.clientX/innerWidth,now=Date.now();G={m:null,sx:e.clientX,sy:e.clientY,t0:v.currentTime,v0:v.volume,b0:br,x};
if(!lockd&&now-lt<300){v.currentTime+=x>.5?10:-10;cmsg(x>.5?"+10s":"−10s")}lt=now;
hold=setTimeout(()=>{v.dataset.p=v.playbackRate;v.playbackRate=S.s.hold;sx(1);hold="on"},450)});
v.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!G||lockd)return;if(hold==="on"){if(Math.hypot(e.clientX-G.sx,e.clientY-G.sy)<36)return;v.playbackRate=+v.dataset.p||1;sx(0);hold=null;G.m=null;G.sx=e.clientX;G.sy=e.clientY;G.v0=v.volume;G.b0=br;G.t0=v.currentTime;return}
if(G.m==="pinch"){if(pts.size<2)return;const[a,b]=[...pts.values()];setZ(G.z0*Math.hypot(a.x-b.x,a.y-b.y)/G.d0);gmv=true;cmsg("Zoom "+zoom.toFixed(1)+"x");return}
if(pts.size>1||G.m==="x")return;
const dx=e.clientX-G.sx,dy=e.clientY-G.sy;
if(!G.m){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;clearTimeout(hold);hold=null;G.m=Math.abs(dx)>Math.abs(dy)*1.35?"seek":(G.x<.5?"bri":"vol");if(G.m==="seek"&&!v.duration)G.m="x";if(G.m==="x")return}
gmv=true;lt=0;
if(G.m==="seek"){const t=Math.min(v.duration,Math.max(0,G.t0+dx/innerWidth*150));G.tgt=t;const d=Math.round(t-G.t0);cmsg(fmtT(t)+" ("+(d>=0?"+":"−")+Math.abs(d)+"s)")}
else if(G.m==="vol"){const n=Math.min(1,Math.max(0,G.v0-dy/(innerHeight*.7)));v.volume=n;vi("v",n*100)}
else if(G.m==="bri"){br=Math.min(1.5,Math.max(.3,G.b0-dy/(innerHeight*.7)));v.style.filter="brightness("+br+")";vi("b",(br-.3)/1.2*100)}});
["pointerup","pointercancel","pointerleave"].forEach(ev=>v.addEventListener(ev,e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size===0)hideVi();
if(hold==="on"){v.playbackRate=+v.dataset.p||1;sx(0)}clearTimeout(hold);hold=null;
if(G&&G.m==="seek"&&G.tgt!==undefined&&ev==="pointerup")v.currentTime=G.tgt;
if(pts.size===0){G=null;if(gmv)setTimeout(()=>gmv=false,350)}else if(G)G.m="x"}));
["pointerup","pointercancel"].forEach(ev=>window.addEventListener(ev,e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size===0){hideVi();clearTimeout(hold);if(hold==="on"){v.playbackRate=+v.dataset.p||1;sx(0)}hold=null;G=null;setTimeout(()=>gmv=false,350)}}));
function sx(on){if(on)$("#sxt").textContent=fm(+S.s.hold||2);$("#sx").classList.toggle("on",!!on)}
const viT={};function vi(k,pc){clearTimeout(viT.h);pc=Math.max(0,Math.min(100,pc));const e=$(k==="b"?"#vib":"#viv");e.style.setProperty("--h",pc+"%");e.querySelector("b").textContent=Math.round(pc)+"%";e.querySelector(".vic").innerHTML=ic(k==="b"?"sun":pc<=0?"volx":"vol");e.classList.add("on")}
function hideVi(){clearTimeout(viT.h);viT.h=setTimeout(()=>{$("#viv").classList.remove("on");$("#vib").classList.remove("on")},450)}
function cmsg(t){const c=$("#cm");c.textContent=t;c.style.display="block";clearTimeout(cmsg.t);if(hold!=="on")cmsg.t=setTimeout(()=>c.style.display="none",700)}
function updPs(){if(!cur)return;const h=v.videoHeight?v.videoHeight+"p":"",bf=v.buffered.length?Math.max(0,Math.round(v.buffered.end(v.buffered.length-1)-v.currentTime)):0;$("#ps").textContent=(cur.src==="stream"?[h,dsp(),bf+"s loaded"]:[h,"Phone"]).filter(Boolean).join(" · ")}
["progress","loadedmetadata","timeupdate"].forEach(ev=>v.addEventListener(ev,updPs));
$("#fv").onclick=()=>cur&&toggleFav(cur.k);
$("#pp").onclick=async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():await v.requestPictureInPicture()}catch(e){toast("Picture-in-picture is not available")}};
$("#lk").onclick=()=>{lockd=!lockd;$("#lk i").innerHTML=ic(lockd?"unlock":"lock");$("#lk").lastChild.textContent=lockd?"Unlock":"Lock";$$("#pb>:not(#lk)").forEach(e=>e.style.display=lockd?"none":"");$("#pt").classList.toggle("hide",lockd);$("#pc").style.display=lockd?"none":"";toast(lockd?"Screen locked":"Unlocked");if(!lockd)showUi()};
function pm(btn,items){const r=$(btn).getBoundingClientRect();menu(items,r.right+20,0);const m=$(".menu");m.style.zIndex=60;{const bk=document.querySelector(".mbk");if(bk)bk.style.zIndex=59}m.style.top=Math.max(8,r.top-m.offsetHeight-8)+"px"}
/* ===== side panels (Subtitles / Audio / Speed / More) ===== */
const CHK=`<span class="pck">${ic("check")}</span>`,fm=s=>(Math.round(s*100)%10?s.toFixed(2):s.toFixed(1))+"x",pct=(x,a,b)=>((x-a)/(b-a)).toFixed(4);
function artU(){$("#pl").classList.toggle("vid",v.videoWidth>0)}
const rg=(n,a,b,st,x)=>`<input class="psl" type="range" data-r="${n}" min="${a}" max="${b}" step="${st}" value="${x}" style="--p:${pct(x,a,b)}">`;
const pkh=(i,t,s)=>`<div class="pkh"><span class="pki">${ic(i)}</span><span><b>${t}</b>${s?`<small>${s}</small>`:""}</span></div>`;
const setL=(n,t)=>{const l=pnEl&&pnEl.querySelector('[data-l="'+n+'"]');if(l)l.textContent=t};
v.addEventListener("loadeddata",artU);v.addEventListener("resize",artU);
let pnEl=null,pnF=null;const ab={a:null,b:null};let slpM=0,slpT=null;
function pnClose(q){if(!pnEl)return;const e=pnEl;pnEl=null;pnF=null;e.classList.add("out");setTimeout(()=>e.remove(),240);if(!q)showUi()}
function pnR(){if(!pnEl||!pnF)return;const b=pnEl.querySelector(".pbd"),st=b.scrollTop;b.innerHTML=pnF.html();b.scrollTop=st}
function pnOpen(title,html,act,rng){if(pnEl){pnEl.remove();pnEl=null}clearTimeout(hideT);ovH(true);pnF={html,act:act||{},rng:rng||(()=>{})};
const w=document.createElement("div");w.className="pnw";w.innerHTML=`<div class="pn"><div class="ph"><b>${title}</b><button id="pnx">${ic("close")}</button></div><div class="pbd"></div></div>`;
w.addEventListener("click",e=>{if(e.target===w)pnClose()});w.querySelector("#pnx").onclick=()=>pnClose();
const bd=w.querySelector(".pbd");
bd.addEventListener("click",e=>{const el=e.target.closest("[data-a]");if(el&&pnF&&pnF.act[el.dataset.a])pnF.act[el.dataset.a](el.dataset.v,el)});
bd.addEventListener("input",e=>{const el=e.target.closest("[data-r]");if(!el||!pnF)return;el.style.setProperty("--p",pct(+el.value,+el.min,+el.max));pnF.rng(el.dataset.r,+el.value,el)});
bd.addEventListener("change",e=>{if(e.target.closest("[data-r]"))pnR()});
document.body.append(w);pnEl=w;pnR()}
/* --- subtitles --- */
function subTr(){return[...v.textTracks].filter(t=>/^(subtitles|captions|)$/.test(t.kind))}
const lg=c=>{try{return new Intl.DisplayNames(["en"],{type:"language"}).of(c)}catch(e){return c}};
const trN=(t,i)=>t.label||(t.language?lg(t.language):"Track "+(i+1));
const look=(k,x)=>{S.s[k]=x;save();subCss();pnR()};
function assToVtt(t){const L=t.replace(/\r/g,"").split("\n");let fmt=null,ev=false;const out=["WEBVTT",""];
const tm=x=>{const m=String(x).trim().match(/(\d+):(\d+):(\d+)[.](\d+)/);return m?m[1].padStart(2,"0")+":"+m[2]+":"+m[3]+"."+(m[4]+"00").slice(0,3):null};
for(const l of L){if(/^\[events\]/i.test(l)){ev=true;continue}if(/^\[/.test(l)){ev=false;continue}if(!ev)continue;
if(/^format:/i.test(l)){fmt=l.slice(7).split(",").map(x=>x.trim().toLowerCase());continue}
if(/^dialogue:/i.test(l)&&fmt){const p=l.slice(l.indexOf(":")+1).split(","),n=fmt.length,f=p.slice(0,n-1),txt=p.slice(n-1).join(",");const a=tm(f[fmt.indexOf("start")]),b=tm(f[fmt.indexOf("end")]);if(!a||!b)continue;out.push(a+" --> "+b,txt.replace(/\{[^}]*\}/g,"").replace(/\\[Nn]/g,"\n").replace(/\\h/g," ").trim(),"")}}
return out.join("\n")}
$("#sf").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;let t=(await f.text()).replace(/^\uFEFF/,"");
if(/\.(ass|ssa)$/i.test(f.name)||/^\[Script Info\]/i.test(t.trim()))t=assToVtt(t);else if(!/^WEBVTT/.test(t))t="WEBVTT\n\n"+t.replace(/\r/g,"").replace(/(\d+:\d+:\d+),(\d+)/g,"$1.$2");
if(ENG==="native"){PL.addSub({name:f.name.replace(/\.[^.]+$/,""),text:t}).then(()=>toast("Subtitles loaded")).catch(()=>toast("Could not load subtitles"));return}
const tr=document.createElement("track");tr.kind="subtitles";tr.label=f.name.replace(/\.[^.]+$/,"");tr.src=URL.createObjectURL(new Blob([t],{type:"text/vtt"}));tr.default=true;v.append(tr);
setTimeout(()=>{[...v.textTracks].forEach(x=>x.mode=x===tr.track?"showing":"hidden");pnR();toast("Subtitles loaded")},150)};
$("#b1").onclick=()=>pnOpen("Subtitles",()=>{const ts=subTr(),on=ts.findIndex(t=>t.mode==="showing");
const ch=(k,l)=>l.map(x=>`<button class="pcp ${S.s[k]===x?"on":""}" data-a="${k}" data-v="${x}">${x}</button>`).join("");
return `<div class="pk">${pkh("fileadd","Subtitle file","Add a .srt, .ass, .ssa or .vtt file from your phone")}<button class="pog" data-a="file">${ic("cc")}Choose subtitle file</button></div>
<div class="pk">${pkh("subbox","Show subtitles")}<div class="prw ${on<0?"on":""}" data-a="sub" data-v="-1">Off${on<0?CHK:""}</div>${ts.map((t,i)=>`<div class="prw ${i===on?"on":""}" data-a="sub" data-v="${i}">${esc(trN(t,i))}${i===on?CHK:""}</div>`).join("")}</div>
<div class="pk">${pkh("palette","Look")}<div class="plb">Size</div><div class="pcps">${ch("sz",["Small","Normal","Large","Extra large"])}</div><div class="plb">Color</div><div class="pcps">${ch("col",["White","Yellow","Cyan"])}</div><div class="plb">Background</div><div class="pcps">${ch("bgs",["Outline","Shadow","Box"])}</div></div>`},
{file:()=>$("#sf").click(),sub:i=>{subTr().forEach((t,j)=>t.mode=j===+i?"showing":"hidden");pnR()},sz:x=>look("sz",x),col:x=>look("col",x),bgs:x=>look("bgs",x)});
/* --- audio --- */
const SND0=()=>({boost:100,night:false,bass:0,sur:0,eq:false,b:[0,0,0,0,0]});let SND=SND0(),AC=null,AG=null,AP=null;
const EQF=[60,230,910,3600,14000],EQL=["60 Hz","230 Hz","910 Hz","3.6 kHz","14 kHz"];
const isCross=u=>{try{return new URL(u,location.href).origin!==location.origin}catch(e){return true}};
function crossFix(u,src){if(AC&&src==="stream"&&isCross(u))v.crossOrigin="anonymous";else if(AC)v.removeAttribute("crossorigin")}
function applySnd(){if(!AG)return;try{AC.resume()}catch(e){}AG.out.gain.value=SND.boost/100*(SND.night?1.6:1);AG.comp.threshold.value=SND.night?-45:0;AG.comp.ratio.value=SND.night?10:1;AG.comp.knee.value=SND.night?20:0;AG.bass.gain.value=SND.bass/100*12;AG.cf.forEach(g=>g.gain.value=-SND.sur/100*.7);AG.eq.forEach((f,i)=>f.gain.value=SND.eq?SND.b[i]:0)}
function ensureAudio(){if(ENG==="native")return Promise.resolve(false);return AP||(AP=(async()=>{try{const AX=window.AudioContext||window.webkitAudioContext;if(!AX)throw 0;
if(cur&&cur.src==="stream"&&isCross(cur.u)&&v.crossOrigin!=="anonymous"){const ac=new AbortController();try{const r=await fetch(cur.u,{mode:"cors",signal:ac.signal});ac.abort();if(!r.ok)throw 0}catch(e){toast("This link’s server doesn’t allow sound effects");return false}
const t=v.currentTime,pl=!v.paused,rt=v.playbackRate;v.crossOrigin="anonymous";v.addEventListener("loadedmetadata",()=>{v.currentTime=t;v.playbackRate=rt;if(pl)v.play().catch(()=>{})},{once:true});v.src=cur.u;$("#ld").classList.add("show")}
const c=AC=new AX(),src=c.createMediaElementSource(rv),inG=c.createGain();inG.channelCount=2;inG.channelCountMode="explicit";
const sp=c.createChannelSplitter(2),mg=c.createChannelMerger(2),dL=c.createDelay(.05),dR=c.createDelay(.05),cf=[c.createGain(),c.createGain()];dL.delayTime.value=dR.delayTime.value=.018;cf.forEach(g=>g.gain.value=0);
src.connect(inG);inG.connect(sp);sp.connect(mg,0,0);sp.connect(mg,1,1);sp.connect(dL,0);dL.connect(cf[0]);cf[0].connect(mg,0,1);sp.connect(dR,1);dR.connect(cf[1]);cf[1].connect(mg,0,0);
const bass=c.createBiquadFilter();bass.type="lowshelf";bass.frequency.value=160;
const eq=EQF.map(f=>{const b=c.createBiquadFilter();b.type="peaking";b.frequency.value=f;b.Q.value=1;b.gain.value=0;return b});
const comp=c.createDynamicsCompressor(),out=c.createGain();
mg.connect(bass);let n=bass;eq.forEach(b=>{n.connect(b);n=b});n.connect(comp);comp.connect(out);out.connect(c.destination);
AG={cf,bass,eq,comp,out};return true}catch(e){AC=null;AG=null;toast("Sound effects aren’t supported here");return false}})().then(ok=>{if(!ok)AP=null;return ok}))}
function sndApply(){if(ENG==="native"){PL.fx({boost:SND.boost,bass:SND.bass});return}if(AG){applySnd();return}ensureAudio().then(ok=>{if(ok)applySnd();else{SND=SND0();pnR()}})}
$("#b2").onclick=()=>pnOpen("Audio",()=>{const at=v.audioTracks?[...v.audioTracks]:[],B=SND.b;
const rows=at.length?at.map((t,i)=>`<div class="prw ${t.enabled?"on":""}" data-a="atr" data-v="${i}">${esc((t.label||(t.language?lg(t.language):"Track "+(i+1)))+(t.kind&&t.kind!=="main"?" · "+t.kind:""))}${t.enabled?CHK:""}</div>`).join(""):`<div class="prw on" data-a="atr" data-v="-1">Automatic${CHK}</div>${NATIVE&&ENG==="web"?`<div class="prw" data-a="atr" data-v="-2">Switch to native player (all audio tracks &amp; formats)</div>`:""}<div class="pnote">${v.audioTracks?"This video has one audio track.":"Your browser can’t switch audio tracks."}</div>`;
return `<div class="pk">${pkh("vol","Audio track","Language or sound format")}${rows}</div>
<div class="pk">${pkh("tune","Sound")}<div class="psr"><span>Volume boost</span><span data-l="boost">${SND.boost}%</span></div>${rg("boost",100,300,5,SND.boost)}
<div class="ptr"><span><b>Night mode</b><small>Makes quiet voices louder and loud parts softer</small></span><div class="psw ${SND.night?"on":""}" data-a="night"></div></div>
<div class="psr"><span>Bass</span><span data-l="bass">${SND.bass}%</span></div>${rg("bass",0,100,1,SND.bass)}
<div class="psr"><span>Surround</span><span data-l="sur">${SND.sur}%</span></div>${rg("sur",0,100,1,SND.sur)}</div>
<div class="pk">${pkh("eqz","Equalizer")}<div class="ptr"><b>Use equalizer</b><div class="psw ${SND.eq?"on":""}" data-a="eq"></div></div>${SND.eq?EQL.map((l,i)=>`<div class="psr"><span>${l}</span><span data-l="b${i}">${B[i]>0?"+":""}${B[i]} dB</span></div>${rg("b"+i,-12,12,1,B[i])}`).join(""):""}</div>
<div class="prs" data-a="reset">${ic("reset")}Reset sound to normal</div>`},
{atr:i=>{if(+i===-2){switchNative("Native player on – pick an audio track");return}const a=v.audioTracks?[...v.audioTracks]:[];if(a.length){const k=+i<0?0:+i;a.forEach((x,j)=>x.enabled=j===k)}pnR()},
night:()=>{SND.night=!SND.night;sndApply();pnR()},eq:()=>{SND.eq=!SND.eq;sndApply();pnR()},
reset:()=>{SND=SND0();if(AG)applySnd();pnR();toast("Sound reset")}},
(n,x)=>{if(n==="boost"){SND.boost=x;setL(n,x+"%")}else if(n==="bass"){SND.bass=x;setL(n,x+"%")}else if(n==="sur"){SND.sur=x;setL(n,x+"%")}else{const i=+n.slice(1);SND.b[i]=x;setL(n,(x>0?"+":"")+x+" dB")}sndApply()});
/* --- speed --- */
function setSpeed(r){r=Math.min(4,Math.max(.25,r));v.playbackRate=r;v.defaultPlaybackRate=r;if(cur){cur.h.spd=r;save()}}
$("#b3").onclick=()=>pnOpen("Playback speed",()=>{const r=v.playbackRate;return `<div class="pk">${pkh("speed","Speed","Saved for this video")}<div class="pcps">${[.25,.5,.75,1,1.25,1.5,1.75,2,2.5,3,4].map(x=>`<button class="pcp ${Math.abs(r-x)<.001?"on":""}" data-a="spd" data-v="${x}">${fm(x)}</button>`).join("")}</div>
<div class="psr pbig"><span style="color:#f4f2f7">Fine tune</span><span data-l="spd">${fm(r)}</span></div>${rg("spd",25,400,5,Math.round(r*100))}</div>`},
{spd:x=>{setSpeed(+x);pnR()}},(n,x)=>{setSpeed(x/100);setL("spd",fm(x/100))});
/* --- more --- */
function thumbImg(){try{const c=document.createElement("canvas");c.width=120;c.height=76;c.getContext("2d").drawImage(v,0,0,120,76);return c.toDataURL("image/jpeg",.7)}catch(e){return ""}}
const tile=(a,i,t,s)=>`<div class="ptl" data-a="${a}"><span class="pki">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span></div>`;
setInterval(()=>{if(ab.a!=null&&ab.b!=null&&!v.paused&&v.currentTime>=ab.b)v.currentTime=ab.a},120);
$("#b5").onclick=()=>{const th=thumbImg();pnOpen("More",()=>{const hh=v.videoHeight?v.videoHeight+"p":"";
const abT=ab.a==null?"Set A":ab.b==null?"Set B":"Clear",abS=ab.a==null?"Loop between two points":ab.b==null?"A at "+fmtT(ab.a)+" · now pick the end":"Looping "+fmtT(ab.a)+" – "+fmtT(ab.b);
return `<div class="pinf"><span class="pth" ${th?`style="background-image:url(${th})"`:""}></span><span class="in"><b>${esc(cur?cur.n:"")}</b><small>${hh}</small></span></div>
<div class="ptls">${tile("loop","repeat","Repeat",loopOn?"On":"Off")}${tile("bgp","hp","Background",S.s.bg?"On":"Off")}${tile("shot","cam","Screenshot","Save this frame")}${tile("stat","stat","Stats",S.s.stats?"On":"Off")}</div>
<div class="psh">${ic("moon")}Sleep timer</div><div class="pcps five">${[[0,"Off"],[15,"15m"],[30,"30m"],[60,"1h"],[120,"2h"]].map(([m,l])=>`<button class="pcp ${slpM===m?"on":""}" data-a="slp" data-v="${m}">${l}</button>`).join("")}</div>
<div class="pcard"><span class="pki g">${ic("repeat")}</span><span class="tx"><b>Repeat a part</b><small>${abS}</small></span><button class="pog s" data-a="ab">${abT}</button></div>
<div class="pcard"><span class="pki g">${ic("clap")}</span><span class="tx"><b>Frame by frame</b><small>Step one picture</small></span><button class="pfb" data-a="fr" data-v="-1">${ic("chl")}</button><button class="pfb" data-a="fr" data-v="1">${ic("chr")}</button></div>
<div class="ptls b">${tile("copy","copy","Copy link","Copy video link")}${tile("share","share","Share","Send to an app")}</div>`},
{loop:()=>{loopOn=v.loop=!loopOn;pnR()},bgp:()=>{S.s.bg=!S.s.bg;save();pnR()},stat:()=>{S.s.stats=!S.s.stats;save();$("#st").style.display=S.s.stats?"block":"none";pnR()},
shot:()=>{try{const c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;if(!c.width)throw 0;c.getContext("2d").drawImage(v,0,0);c.toBlob(b=>{if(!b)return toast("Can’t capture this video");const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(cur?cur.n:"frame").replace(/\.[^.]+$/,"")+"_"+fmtT(v.currentTime).replace(/:/g,"-")+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("Frame saved")},"image/png")}catch(e){toast("Can’t capture this video")}},
slp:m=>{m=+m;clearTimeout(slpT);slpM=m;if(m)slpT=setTimeout(()=>{v.pause();slpM=0;toast("Sleep timer ended");pnR()},m*60000);pnR()},
ab:()=>{if(ab.a==null)ab.a=v.currentTime;else if(ab.b==null){if(v.currentTime<=ab.a+.5)return toast("Pick a point after A");ab.b=v.currentTime;v.currentTime=ab.a}else ab.a=ab.b=null;pnR()},
fr:d=>{v.pause();v.currentTime=Math.max(0,Math.min(v.duration||1e9,v.currentTime+(+d)/30))},
copy:()=>cur&&copyClip(cur.u).then(()=>toast("Link copied"),()=>{}),
share:()=>cur&&navigator.share?navigator.share({title:cur.n,url:cur.src==="stream"?cur.u:location.href}).catch(()=>{}):toast("Sharing not supported here")})};

$("#b4").onclick=()=>{fitI=(fitI+1)%3;const f=["contain","cover","fill"][fitI];v.style.objectFit=f;cmsg({contain:"Fit",cover:"Crop",fill:"Stretch"}[f])};




function stats(){const q=v.getVideoPlaybackQuality?v.getVideoPlaybackQuality():{};$("#st").textContent=`Size ${v.videoWidth}×${v.videoHeight}\nBuffer ${v.buffered.length?(v.buffered.end(v.buffered.length-1)-v.currentTime).toFixed(1):0}s\nDropped ${q.droppedVideoFrames||0}\nSpeed ${v.playbackRate}x`}
function subCss(){if(NATIVE&&PL)try{PL.subStyle({sz:S.s.sz,col:S.s.col,bgs:S.s.bgs}).catch(()=>{})}catch(e){}let st=document.getElementById("cs");if(!st){st=document.createElement("style");st.id="cs";document.head.append(st)}const z={Small:"3.5vmin",Normal:"4.5vmin","Large":"5.8vmin","Extra large":"7vmin"}[S.s.sz],c={White:"#fff",Yellow:"#ffe066",Cyan:"#6ff"}[S.s.col],b={Outline:"-1px -1px #000,1px 1px #000,1px -1px #000,-1px 1px #000",Shadow:"0 2px 6px #000",Box:"none"}[S.s.bgs];st.textContent=`#pl video::cue{font-size:${z};color:${c};text-shadow:${b};background:${S.s.bgs==="Box"?"#000c":"transparent"}}`}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!S.s.bg&&!document.pictureInPictureElement&&$("#pl").classList.contains("show"))v.pause()});
setInterval(()=>{$("#ck").textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})},5000);$("#ck").textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
try{navigator.getBattery().then(b=>{const u=()=>{$("#bt").innerHTML=ic("batt")+Math.round(b.level*100)+"%";$("#bt svg").style.color=b.level>.2?"#9be29b":"#ff6b6b"};u();b.onlevelchange=u})}catch(e){}
