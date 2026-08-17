(function(){
"use strict";

const ICON = {
  logo:`<svg viewBox="0 0 32 32"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8a33d"/><stop offset="1" stop-color="#e8748a"/></linearGradient></defs><path d="M16 2 L30 16 L16 30 L2 16 Z" fill="url(#lg)"/><path d="M16 9 L23 16 L16 23 L9 16 Z" fill="#150f28" opacity="0.85"/></svg>`,
  finder:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd9c4"/><stop offset="1" stop-color="#3a9d8a"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gf)"/><circle cx="17" cy="22" r="3" fill="#0d2b26"/><circle cx="31" cy="22" r="3" fill="#0d2b26"/><path d="M15 32 Q24 40 33 32" stroke="#0d2b26" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  textedit:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe08a"/><stop offset="1" stop-color="#e8a33d"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gt)"/><rect x="13" y="13" width="22" height="3" rx="1.5" fill="#4a3210"/><rect x="13" y="20" width="22" height="3" rx="1.5" fill="#4a3210"/><rect x="13" y="27" width="14" height="3" rx="1.5" fill="#4a3210"/></svg>`,
  terminal:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c1f4a"/><stop offset="1" stop-color="#0d0a1a"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gm)"/><path d="M13 17 L21 24 L13 31" stroke="#7fd9c4" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="29" width="11" height="3" rx="1.5" fill="#7fd9c4"/></svg>`,
  calculator:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8748a"/><stop offset="1" stop-color="#b2415d"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gc)"/><rect x="12" y="11" width="24" height="9" rx="2" fill="#fff" opacity=".85"/><circle cx="15.5" cy="27" r="2.4" fill="#fff"/><circle cx="24" cy="27" r="2.4" fill="#fff"/><circle cx="32.5" cy="27" r="2.4" fill="#fff"/><circle cx="15.5" cy="35" r="2.4" fill="#fff"/><circle cx="24" cy="35" r="2.4" fill="#fff"/><circle cx="32.5" cy="35" r="2.4" fill="#fff"/></svg>`,
  settings:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a9db8"/><stop offset="1" stop-color="#5b5e78"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gs)"/><circle cx="24" cy="24" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 11v4M24 33v4M11 24h4M33 24h4M15.5 15.5l2.8 2.8M29.7 29.7l2.8 2.8M32.5 15.5l-2.8 2.8M18.3 29.7l-2.8 2.8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  trash:`<svg viewBox="0 0 48 48"><defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c7cbe0"/><stop offset="1" stop-color="#888ca8"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#gr)"/><path d="M16 17h16l-1.5 18a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8z" fill="#3a3d52"/><rect x="14" y="13" width="20" height="3.4" rx="1.5" fill="#3a3d52"/><rect x="20" y="9" width="8" height="3" rx="1.5" fill="#3a3d52"/></svg>`,
  orbit:`<svg viewBox="0 0 48 48"><defs><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a89bff"/><stop offset="1" stop-color="#5b48c4"/></linearGradient><radialGradient id="gosun" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff6df"/><stop offset="1" stop-color="#ffd27a"/></radialGradient></defs><rect x="2" y="2" width="44" height="44" rx="12" fill="url(#go)"/><ellipse cx="24" cy="27" rx="16.5" ry="6.5" fill="none" stroke="#e8e4ff" stroke-width="1.6" opacity=".85" transform="rotate(-14 24 27)"/><ellipse cx="24" cy="27" rx="10.5" ry="4.2" fill="none" stroke="#e8e4ff" stroke-width="1.3" opacity=".55" transform="rotate(-14 24 27)"/><circle cx="24" cy="21" r="7.2" fill="url(#gosun)"/><circle cx="8.5" cy="24.5" r="2.4" fill="#7fd9c4"/><circle cx="37.5" cy="30.5" r="1.8" fill="#e8748a"/></svg>`,
  folder:`<svg viewBox="0 0 48 48"><path d="M6 14a3 3 0 0 1 3-3h9l4 4h17a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#7fc4e8"/><path d="M6 18h36v16a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#5aa8d4"/></svg>`,
  file:`<svg viewBox="0 0 48 48"><path d="M12 4h16l8 8v32a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#e9ecf5"/><path d="M28 4v8h8z" fill="#c3c9e0"/><rect x="15" y="22" width="18" height="2.4" rx="1" fill="#8b90ab"/><rect x="15" y="28" width="18" height="2.4" rx="1" fill="#8b90ab"/><rect x="15" y="34" width="10" height="2.4" rx="1" fill="#8b90ab"/></svg>`,
  app:`<svg viewBox="0 0 48 48"><rect x="4" y="4" width="17" height="17" rx="4" fill="#e8a33d"/><rect x="27" y="4" width="17" height="17" rx="4" fill="#7fd9c4"/><rect x="4" y="27" width="17" height="17" rx="4" fill="#e8748a"/><rect x="27" y="27" width="17" height="17" rx="4" fill="#9a9db8"/></svg>`,
  wifi:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8.5c5.5-5 14.5-5 20 0"/><path d="M5.5 12.5c3.6-3.2 9.4-3.2 13 0"/><path d="M9 16.3c1.9-1.6 4.1-1.6 6 0"/><circle cx="12" cy="19.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  volume:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 8.5a5 5 0 0 1 0 7"/></svg>`,
  battery:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="17" height="10" rx="2"/><rect x="21" y="10" width="1.6" height="4" fill="currentColor" stroke="none"/><rect x="4" y="9" width="12" height="6" rx="1" fill="currentColor" stroke="none"/></svg>`,
  search:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`,
  cc:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>`,
  bt:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10-5 5V2l5 5L7 17"/></svg>`,
  dnd:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>`,
  bright:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>`
};

const FS = {
  "Desktop": {type:"folder", children:{
    "Welcome.txt": {type:"file", kind:"text", content:"hey, welcome to Angvey OS\n\nthis is a small desktop thing i made that runs in the browser.\n\ntry dragging windows, open terminal from the dock, or press cmd/ctrl + space for search.\n"}
  }},
  "Documents": {type:"folder", children:{
    "Project Notes.txt": {type:"file", kind:"text", content:"some notes\n\n- window manager done\n- dock + finder done\n- terminal done\n- still need file uploads maybe\n"},
    "Ideas": {type:"folder", children:{
      "icon-set.txt":{type:"file", kind:"text", content:"icons with gradients"}
    }}
  }},
  "Applications": {type:"folder", children:{
    "Finder.app": {type:"app", app:"finder"},
    "TextEdit.app": {type:"app", app:"textedit"},
    "Terminal.app": {type:"app", app:"terminal"},
    "Calculator.app": {type:"app", app:"calculator"},
    "Orbit.app": {type:"app", app:"orbit"},
    "Settings.app": {type:"app", app:"settings"}
  }},
  "Downloads": {type:"folder", children:{}}
};

const state = {
  wallpaper: "dusk",
  accent: "#e8a33d",
  light: false,
  wifi: true, bt: true, dnd: false, vol: 62, bright: 80,
  zTop: 10,
  activeWindow: null,
  windows: {},
  winCounter: 0
};

const orbitState = {
  tasks: [
    {id:'t1', name:'Review project specs', days:1, done:false, color:'#e8748a'},
    {id:'t2', name:'Update documentation', days:3, done:false, color:'#7fd9c4'},
    {id:'t3', name:'Team sync meeting', days:7, done:false, color:'#e8a33d'},
    {id:'t4', name:'Quarterly planning', days:14, done:false, color:'#7f9ce8'}
  ],
  nextId: 5
};

const APPS = {
  finder:    {name:"Finder",     icon:ICON.finder,     w:640, h:420},
  textedit:  {name:"TextEdit",   icon:ICON.textedit,   w:520, h:420},
  terminal:  {name:"Terminal",   icon:ICON.terminal,   w:560, h:360},
  calculator:{name:"Calculator", icon:ICON.calculator, w:280, h:400},
  settings:  {name:"Settings",   icon:ICON.settings,   w:560, h:400},
  orbit:     {name:"Orbit",      icon:ICON.orbit,      w:680, h:480},
  about:     {name:"About This OS", icon:ICON.logo,    w:340, h:300}
};

let toastTimer;
function showToast(msg){
  let t = document.getElementById('toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.classList.remove('show'), 1800);
}

document.getElementById('bootLogo').innerHTML = ICON.logo;
document.getElementById('appleMenuBtn').innerHTML = ICON.logo + `<span>Angvey</span>`;
setTimeout(()=>{
  const boot = document.getElementById('boot');
  boot.style.opacity = 0;
  setTimeout(()=>boot.remove(), 650);
}, 1700);

function tickClock(){
  const d = new Date();
  const opts = {weekday:'short', month:'short', day:'numeric'};
  const dateStr = d.toLocaleDateString(undefined, opts);
  let h = d.getHours(); const m = d.getMinutes().toString().padStart(2,'0');
  const ap = h>=12?'PM':'AM'; h = h%12; if(h===0) h=12;
  document.getElementById('clock').textContent = `${dateStr}  ${h}:${m} ${ap}`;
}
tickClock(); setInterval(tickClock, 10000);

document.getElementById('wifiIcon').innerHTML = ICON.wifi;
document.getElementById('volIcon').innerHTML = ICON.volume;
document.getElementById('battIcon').innerHTML = ICON.battery + `<span style="font-size:11px;margin-left:2px;">82%</span>`;
document.getElementById('battIcon').style.gap='2px';
document.getElementById('searchIcon').innerHTML = ICON.search;
document.getElementById('ccIcon').innerHTML = ICON.cc;

function buildDropdown(el, items){
  el.innerHTML = items.map(it=>{
    if(it===null) return '<hr/>';
    return `<button data-act="${it.act||''}" ${it.disabled?'disabled':''}>${it.label}${it.kbd?`<span class="kbd">${it.kbd}</span>`:''}</button>`;
  }).join('');
}
const AngveyDD = document.getElementById('AngveyDropdown');
buildDropdown(AngveyDD, [
  {label:'About This OS', act:'about'},
  null,
  {label:'System Settings…', act:'settings'},
  null,
  {label:'Restart', act:'restart'},
]);
const fileDD = document.getElementById('fileDropdown');
buildDropdown(fileDD, [
  {label:'New Finder Window', act:'newfinder', kbd:'⌘N'},
  {label:'New Text Document', act:'newtext'},
  null,
  {label:'Close Window', act:'closewin', kbd:'⌘W'},
]);
const genDD = document.getElementById('genericDropdown');
buildDropdown(genDD, [{label:'No commands here yet', disabled:true}]);

function closeAllDropdowns(){
  [AngveyDD, fileDD, genDD, document.getElementById('ccpanel')].forEach(d=>d.classList.remove('open'));
}
function positionDropdown(el, anchorRect, alignRight){
  el.style.left = alignRight ? '' : anchorRect.left+'px';
  el.style.right = alignRight ? (window.innerWidth-anchorRect.right)+'px' : '';
}
document.getElementById('appleMenuBtn').addEventListener('click', e=>{
  e.stopPropagation();
  const open = AngveyDD.classList.contains('open');
  closeAllDropdowns();
  if(!open){ positionDropdown(AngveyDD, e.currentTarget.getBoundingClientRect(), false); AngveyDD.classList.add('open'); }
});
document.querySelectorAll('.menu-item[data-menu]').forEach(item=>{
  item.addEventListener('click', e=>{
    e.stopPropagation();
    const menu = item.dataset.menu;
    const target = menu==='file' ? fileDD : genDD;
    const open = target.classList.contains('open');
    closeAllDropdowns();
    if(!open){ positionDropdown(target, item.getBoundingClientRect(), false); target.classList.add('open'); }
  });
});
AngveyDD.addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  const act = b.dataset.act;
  if(act==='about') openApp('about');
  if(act==='settings') openApp('settings');
  if(act==='restart') location.reload();
  closeAllDropdowns();
});
fileDD.addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  const act = b.dataset.act;
  if(act==='newfinder') openApp('finder');
  if(act==='newtext') openApp('textedit');
  if(act==='closewin' && state.activeWindow) closeWindow(state.activeWindow);
  closeAllDropdowns();
});

const ccPanel = document.getElementById('ccpanel');
function renderCC(){
  ccPanel.innerHTML = `
    <div class="cc-row">
      <div class="cc-tile ${state.wifi?'on':''}" data-cc="wifi"><div class="cc-top">${ICON.wifi}<span>Wi-Fi</span></div><div style="font-size:11px;opacity:.85;">${state.wifi?'Angvey Home':'Off'}</div></div>
      <div class="cc-tile ${state.bt?'on':''}" data-cc="bt"><div class="cc-top">${ICON.bt}<span>Bluetooth</span></div><div style="font-size:11px;opacity:.85;">${state.bt?'On':'Off'}</div></div>
    </div>
    <div class="cc-row">
      <div class="cc-tile ${state.dnd?'on':''}" data-cc="dnd"><div class="cc-top">${ICON.dnd}<span>Focus</span></div><div style="font-size:11px;opacity:.85;">${state.dnd?'Do Not Disturb':'Off'}</div></div>
      <div class="cc-tile" data-cc="darkmode"><div class="cc-top">${ICON.bright}<span>${state.light?'Light':'Dark'}</span></div><div style="font-size:11px;opacity:.85;">Appearance</div></div>
    </div>
    <div class="cc-slider"><div class="cc-top">${ICON.bright}<span>Display</span></div><input type="range" min="10" max="100" value="${state.bright}" id="brightSlide"/></div>
    <div class="cc-slider"><div class="cc-top">${ICON.volume}<span>Sound</span></div><input type="range" min="0" max="100" value="${state.vol}" id="volSlide"/></div>
  `;
}
document.getElementById('ccIcon').addEventListener('click', e=>{
  e.stopPropagation();
  const open = ccPanel.classList.contains('open');
  closeAllDropdowns();
  if(!open){ renderCC(); positionDropdown(ccPanel, e.currentTarget.getBoundingClientRect(), true); ccPanel.classList.add('open'); }
});
ccPanel.addEventListener('click', e=>{
  const tile = e.target.closest('.cc-tile'); if(!tile) return;
  const k = tile.dataset.cc;
  if(k==='wifi') state.wifi=!state.wifi;
  if(k==='bt') state.bt=!state.bt;
  if(k==='dnd') state.dnd=!state.dnd;
  if(k==='darkmode') setLight(!state.light);
  renderCC();
});
ccPanel.addEventListener('input', e=>{
  if(e.target.id==='brightSlide') state.bright = +e.target.value;
  if(e.target.id==='volSlide') state.vol = +e.target.value;
});
document.getElementById('searchIcon').addEventListener('click', e=>{ e.stopPropagation(); openSpotlight(); });

document.addEventListener('click', ()=>{ closeAllDropdowns(); });

function setLight(on){
  state.light = on;
  document.body.classList.toggle('light', on);
}
function setWallpaper(name){
  state.wallpaper = name;
  const wp = document.getElementById('wallpaper');
  wp.className = 'wp-'+name;
  wp.innerHTML = `<div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div id="grain"></div>`;
}
function setAccent(hex){
  state.accent = hex;
  document.documentElement.style.setProperty('--accent', hex);
}

const spOverlay = document.getElementById('spotlight-overlay');
const spInput = document.getElementById('spotlightInput');
const spResults = document.getElementById('spotlight-results');
let spSel = 0, spList = [];
function openSpotlight(){
  closeAllDropdowns();
  spOverlay.classList.add('open');
  spInput.value=''; spInput.focus();
  renderSpotlight('');
}
function closeSpotlight(){ spOverlay.classList.remove('open'); }
function renderSpotlight(q){
  q = q.toLowerCase();
  spList = Object.keys(APPS).filter(k=>APPS[k].name.toLowerCase().includes(q));
  spSel = 0;
  spResults.innerHTML = spList.map((k,i)=>`<div class="sp-item ${i===0?'sel':''}" data-app="${k}"><span class="glyph">${APPS[k].icon}</span><span>${APPS[k].name}</span></div>`).join('') || `<div class="sp-item" style="opacity:.6;">No results</div>`;
}
spInput.addEventListener('input', e=> renderSpotlight(e.target.value));
spInput.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ closeSpotlight(); }
  if(e.key==='ArrowDown'){ e.preventDefault(); spSel=Math.min(spSel+1, spList.length-1); updateSpSel(); }
  if(e.key==='ArrowUp'){ e.preventDefault(); spSel=Math.max(spSel-1,0); updateSpSel(); }
  if(e.key==='Enter'){ if(spList[spSel]){ openApp(spList[spSel]); closeSpotlight(); } }
});
function updateSpSel(){
  [...spResults.children].forEach((el,i)=> el.classList.toggle('sel', i===spSel));
}
spResults.addEventListener('click', e=>{
  const item = e.target.closest('.sp-item'); if(!item||!item.dataset.app) return;
  openApp(item.dataset.app); closeSpotlight();
});
spOverlay.addEventListener('click', e=>{ if(e.target===spOverlay) closeSpotlight(); });
document.addEventListener('keydown', e=>{
  if((e.metaKey||e.ctrlKey) && e.code==='Space'){ e.preventDefault(); spOverlay.classList.contains('open')?closeSpotlight():openSpotlight(); }
});

const desktop = document.getElementById('desktop');

function openApp(appId, opts){
  opts = opts||{};
  const existing = Object.values(state.windows).find(w=>w.appId===appId && !opts.forceNew);
  if(existing){
    restoreWindow(existing.id);
    focusWindow(existing.id);
    return existing.id;
  }
  const def = APPS[appId];
  const id = 'win-'+(++state.winCounter);
  const w = Math.min(def.w, window.innerWidth-60);
  const h = Math.min(def.h, window.innerHeight-100);
  const left = 80 + (state.winCounter%6)*26;
  const top = 50 + (state.winCounter%6)*22;

  const el = document.createElement('div');
  el.className = 'window opening';
  el.id = id;
  el.style.width = w+'px'; el.style.height = h+'px';
  el.style.left = left+'px'; el.style.top = top+'px';
  el.style.zIndex = ++state.zTop;
  el.innerHTML = `
    <div class="titlebar">
      <div class="traffic">
        <div class="tl close" data-a="close">✕</div>
        <div class="tl min" data-a="min">–</div>
        <div class="tl max" data-a="max">＋</div>
      </div>
      <div class="win-title">${opts.title||def.name}</div>
    </div>
    <div class="win-body"></div>
    <div class="resize-handle"></div>
  `;
  desktop.appendChild(el);
  const body = el.querySelector('.win-body');
  const cleanupFn = renderAppContent(appId, body, opts, id);

  state.windows[id] = {id, el, appId, minimized:false, maximized:false, prevRect:null, title:opts.title||def.name, cleanup: cleanupFn || null};
  wireWindow(id);
  focusWindow(id);
  refreshDock();
  return id;
}

function wireWindow(id){
  const w = state.windows[id];
  const el = w.el;
  el.addEventListener('mousedown', ()=> focusWindow(id), true);

  const titlebar = el.querySelector('.titlebar');
  titlebar.addEventListener('mousedown', e=>{
    if(e.target.closest('.tl')) return;
    e.preventDefault();
    if(w.maximized) return;
    const startX=e.clientX, startY=e.clientY;
    const startLeft=el.offsetLeft, startTop=el.offsetTop;
    function onMove(ev){
      let nl = startLeft+(ev.clientX-startX);
      let nt = startTop+(ev.clientY-startY);
      nt = Math.max(0, nt);
      el.style.left = nl+'px'; el.style.top = nt+'px';
    }
    function onUp(){ document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  el.querySelector('.tl.close').addEventListener('click', e=>{ e.stopPropagation(); closeWindow(id); });
  el.querySelector('.tl.min').addEventListener('click', e=>{ e.stopPropagation(); minimizeWindow(id); });
  el.querySelector('.tl.max').addEventListener('click', e=>{ e.stopPropagation(); toggleMaximize(id); });

  const handle = el.querySelector('.resize-handle');
  handle.addEventListener('mousedown', e=>{
    e.stopPropagation(); e.preventDefault();
    if(w.maximized) return;
    const startX=e.clientX, startY=e.clientY;
    const startW=el.offsetWidth, startH=el.offsetHeight;
    function onMove(ev){
      el.style.width = Math.max(320, startW+(ev.clientX-startX))+'px';
      el.style.height = Math.max(200, startH+(ev.clientY-startY))+'px';
    }
    function onUp(){ document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });
}

function focusWindow(id){
  const w = state.windows[id]; if(!w) return;
  w.el.style.zIndex = ++state.zTop;
  state.activeWindow = id;
  document.getElementById('activeAppLabel').textContent = APPS[w.appId].name;
}
function closeWindow(id){
  const w = state.windows[id]; if(!w) return;
  if(typeof w.cleanup==='function'){ try{ w.cleanup(); }catch(e){} }
  w.el.remove();
  delete state.windows[id];
  if(state.activeWindow===id) state.activeWindow=null;
  refreshDock();
  const rest = Object.keys(state.windows);
  if(rest.length){ focusWindow(rest[rest.length-1]); }
  else document.getElementById('activeAppLabel').textContent='Desktop';
}
function minimizeWindow(id){
  const w = state.windows[id]; if(!w) return;
  w.minimized = true;
  w.el.classList.add('minimized');
}
function restoreWindow(id){
  const w = state.windows[id]; if(!w) return;
  w.minimized = false;
  w.el.classList.remove('minimized');
}
function toggleMaximize(id){
  const w = state.windows[id]; const el = w.el;
  if(!w.maximized){
    w.prevRect = {left:el.style.left, top:el.style.top, width:el.style.width, height:el.style.height};
    el.style.left='6px'; el.style.top='6px';
    el.style.width=(desktop.clientWidth-12)+'px';
    el.style.height=(desktop.clientHeight-12)+'px';
    w.maximized=true;
  } else {
    el.style.left=w.prevRect.left; el.style.top=w.prevRect.top;
    el.style.width=w.prevRect.width; el.style.height=w.prevRect.height;
    w.maximized=false;
  }
}

const DOCK_APPS = ['finder','textedit','terminal','calculator','orbit','settings'];
const dockEl = document.getElementById('dock');
function refreshDock(){
  dockEl.innerHTML = DOCK_APPS.map(appId=>{
    const isOpen = Object.values(state.windows).some(w=>w.appId===appId);
    return `<div class="dock-item" data-app="${appId}">
        ${APPS[appId].icon}
        <div class="dock-tip">${APPS[appId].name}</div>
        ${isOpen?'<div class="dot"></div>':''}
      </div>`;
  }).join('') + `<div class="dock-sep"></div><div class="dock-item" data-trash="1">${ICON.trash}<div class="dock-tip">Trash</div></div>`;
}
dockEl.addEventListener('click', e=>{
  const item = e.target.closest('.dock-item'); if(!item) return;
  if(item.dataset.trash){ return; }
  const appId = item.dataset.app;
  const openWin = Object.values(state.windows).find(w=>w.appId===appId);
  if(openWin){
    if(openWin.minimized){ restoreWindow(openWin.id); focusWindow(openWin.id); }
    else if(state.activeWindow===openWin.id){ minimizeWindow(openWin.id); }
    else { focusWindow(openWin.id); }
  } else {
    openApp(appId);
  }
});
refreshDock();

function renderDesktopIcons(){
  const wrap = document.getElementById('desktopIcons');
  const entries = FS.Desktop.children;
  const items = [{label:'Angvey HD', icon:ICON.finder, kind:'hd'}];
  Object.keys(entries).forEach(name=>{
    const e = entries[name];
    items.push({label:name, icon: e.type==='folder'?ICON.folder:ICON.file, kind:e.type, name});
  });
  wrap.innerHTML = items.map((it,i)=>`<div class="dicon" data-i="${i}"><div class="glyph">${it.icon}</div><span>${it.label}</span></div>`).join('');
  [...wrap.children].forEach((el,i)=>{
    el.addEventListener('dblclick', ()=>{
      const it = items[i];
      if(it.kind==='hd') openApp('finder');
      else if(it.kind==='folder') openApp('finder');
      else if(it.kind==='file') openApp('textedit', {title:it.name, file:entries[it.name]});
    });
  });
}
renderDesktopIcons();

const ctx = document.getElementById('ctxmenu');
desktop.addEventListener('contextmenu', e=>{
  e.preventDefault();
  buildDropdown(ctx, [
    {label:'New Folder', act:'nf'},
    {label:'Change Wallpaper…', act:'wp'},
    null,
    {label:'Get Info', act:'info'},
    null,
    {label:'About This OS', act:'about'},
  ]);
  ctx.style.left = e.clientX+'px'; ctx.style.top = e.clientY+'px';
  ctx.classList.add('open');
});
document.addEventListener('click', ()=> ctx.classList.remove('open'));
ctx.addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  const act = b.dataset.act;
  if(act==='nf'){
    let base='New Folder', name=base, i=1;
    while(FS.Desktop.children[name]){ i++; name = base+' '+i; }
    FS.Desktop.children[name] = {type:'folder', children:{}};
    renderDesktopIcons();
    refreshAllFinders();
    showToast(`"${name}" created`);
  }
  if(act==='wp') openApp('settings', {settingsTab:'appearance'});
  if(act==='info') showToast('Angvey HD — 512 GB available');
  if(act==='about') openApp('about');
  ctx.classList.remove('open');
});

let finderRefreshers = [];
function refreshAllFinders(){ finderRefreshers.forEach(fn=>{ try{ fn(); } catch(e){} }); }

function renderAppContent(appId, body, opts, winId){
  if(appId==='finder') return renderFinder(body);
  if(appId==='textedit') return renderTextEdit(body, opts);
  if(appId==='terminal') return renderTerminal(body);
  if(appId==='calculator') return renderCalculator(body);
  if(appId==='settings') return renderSettings(body, opts);
  if(appId==='orbit') return renderOrbit(body, winId);
  if(appId==='about') return renderAbout(body);
}

function renderFinder(body){
  let path = ['Desktop'];
  let selected = null;
  body.innerHTML = `
    <div class="finder">
      <div class="finder-sidebar">
        <h4>Favorites</h4>
        <div class="fitem" data-p="Desktop">${ICON.folder}<span>Desktop</span></div>
        <div class="fitem" data-p="Documents">${ICON.folder}<span>Documents</span></div>
        <div class="fitem" data-p="Applications">${ICON.folder}<span>Applications</span></div>
        <div class="fitem" data-p="Downloads">${ICON.folder}<span>Downloads</span></div>
      </div>
      <div class="finder-main">
        <div class="toolbar">
          <button class="btn" id="fNewFolder">+ New Folder</button>
          <button class="btn" id="fNewFile">+ New File</button>
          <button class="btn danger" id="fDelete" disabled>Delete</button>
        </div>
        <div class="finder-path" id="fpath"></div>
        <div class="finder-grid" id="fgrid"></div>
      </div>
    </div>`;
  const sidebarItems = body.querySelectorAll('.fitem');
  const delBtn = body.querySelector('#fDelete');

  function getNode(p){
    let node = FS[p[0]];
    for(let i=1;i<p.length;i++){ node = node.children[p[i]]; }
    return node;
  }
  function uniqueName(children, base, ext){
    let name = ext ? `${base}${ext}` : base, i=1;
    while(children[name]){ i++; name = ext ? `${base} ${i}${ext}` : `${base} ${i}`; }
    return name;
  }
  function render(){
    sidebarItems.forEach(el=> el.classList.toggle('sel', el.dataset.p===path[0]));
    body.querySelector('#fpath').textContent = path.join(' / ');
    const node = getNode(path);
    const grid = body.querySelector('#fgrid');
    const entries = node.children||{};
    if(selected && !entries[selected]) selected = null;
    delBtn.disabled = !selected;
    grid.innerHTML = Object.keys(entries).map(name=>{
      const e = entries[name];
      const icon = e.type==='folder'?ICON.folder : e.type==='app'?APPS[e.app].icon : ICON.file;
      return `<div class="fgrid-item ${name===selected?'sel':''}" data-name="${name}">${icon}<span>${name}</span></div>`;
    }).join('') || `<div style="color:var(--text-faint);font-size:12.5px;padding:8px;">This folder is empty</div>`;
    grid.querySelectorAll('.fgrid-item').forEach(el=>{
      el.addEventListener('click', e=>{
        e.stopPropagation();
        selected = el.dataset.name;
        render();
      });
      el.addEventListener('dblclick', ()=>{
        const name = el.dataset.name;
        const e = entries[name];
        if(e.type==='folder'){ path = [...path, name]; selected=null; render(); }
        else if(e.type==='app'){ openApp(e.app); }
        else if(e.type==='file'){ openApp('textedit', {title:name, file:e}); }
      });
    });
  }
  body.querySelector('#fgrid').addEventListener('click', ()=>{ selected=null; render(); });
  body.querySelector('#fNewFolder').addEventListener('click', ()=>{
    const node = getNode(path); if(!node.children) return;
    const name = uniqueName(node.children, 'untitled folder');
    node.children[name] = {type:'folder', children:{}};
    selected = name; render(); refreshAllFinders(); if(path[0]==='Desktop') renderDesktopIcons();
    showToast(`"${name}" created`);
  });
  body.querySelector('#fNewFile').addEventListener('click', ()=>{
    const node = getNode(path); if(!node.children) return;
    const name = uniqueName(node.children, 'untitled', '.txt');
    node.children[name] = {type:'file', kind:'text', content:''};
    selected = name; render(); refreshAllFinders(); if(path[0]==='Desktop') renderDesktopIcons();
    showToast(`"${name}" created`);
  });
  delBtn.addEventListener('click', ()=>{
    if(!selected) return;
    const node = getNode(path); if(!node.children) return;
    const name = selected;
    delete node.children[name];
    selected = null;
    render(); refreshAllFinders(); if(path[0]==='Desktop') renderDesktopIcons();
    showToast(`"${name}" deleted`);
  });
  sidebarItems.forEach(el=> el.addEventListener('click', ()=>{ path=[el.dataset.p]; selected=null; render(); }));
  render();
  finderRefreshers.push(render);
}

function renderTextEdit(body, opts){
  const content = (opts&&opts.file&&opts.file.content) || '';
  body.innerHTML = `
    <div class="textedit">
      <div class="toolbar">
        <button class="btn" data-cmd="bold"><b>B</b></button>
        <button class="btn" data-cmd="italic"><i>I</i></button>
        <button class="btn" data-cmd="underline"><u>U</u></button>
        <div style="flex:1;"></div>
        <span style="font-size:11.5px;color:var(--text-faint);">${opts&&opts.title?opts.title:'Untitled'}</span>
      </div>
      <div class="te-body" contenteditable="true">${content.split('\n').map(l=>l||'<br/>').join('<br/>')}</div>
    </div>`;
  body.querySelectorAll('[data-cmd]').forEach(b=>{
    b.addEventListener('click', ()=> document.execCommand(b.dataset.cmd));
  });
}

function renderTerminal(body){
  body.innerHTML = `<div class="terminal" id="termOut"></div>`;
  const out = body.querySelector('#termOut');
  const banner = `Angvey OS Terminal — type 'help' to get started.\n`;
  function printLine(txt){
    const d = document.createElement('div'); d.className='line'; d.textContent = txt;
    out.insertBefore(d, out.lastElementChild);
  }
  function newPrompt(){
    const row = document.createElement('div'); row.className='prompt-row';
    row.innerHTML = `<span class="prompt-label">guest@Angvey ~ %</span><input autocomplete="off" spellcheck="false"/>`;
    out.appendChild(row);
    const input = row.querySelector('input');
    input.focus();
    input.addEventListener('keydown', e=>{
      if(e.key==='Enter'){
        const cmd = input.value;
        row.remove();
        printLine(`guest@Angvey ~ % ${cmd}`);
        runCmd(cmd.trim());
        newPrompt();
      }
    });
  }
  function runCmd(cmd){
    const [c, ...rest] = cmd.split(' ');
    const arg = rest.join(' ');
    switch(c){
      case '': break;
      case 'help': printLine('Commands: help, ls, pwd, whoami, date, echo <text>, open <app>, theme <light|dark>, neofetch, clear'); break;
      case 'ls': printLine(Object.keys(FS).join('   ')); break;
      case 'pwd': printLine('/Users/guest'); break;
      case 'whoami': printLine('guest'); break;
      case 'date': printLine(new Date().toString()); break;
      case 'echo': printLine(arg); break;
      case 'clear': out.innerHTML=''; break;
      case 'theme':
        if(arg==='light') setLight(true); else if(arg==='dark') setLight(false); else printLine('usage: theme <light|dark>');
        break;
      case 'open':
        if(APPS[arg]){ openApp(arg); printLine(`Opening ${APPS[arg].name}…`); }
        else printLine(`open: app '${arg}' not found`);
        break;
      case 'neofetch':
        printLine('       ◆◆◆        guest@Angvey');
        printLine('     ◆◆◆◆◆◆◆      ------------');
        printLine('   ◆◆◆◆◆◆◆◆◆◆◆    OS: Angvey OS 1.0');
        printLine('     ◆◆◆◆◆◆◆      Shell: Angveysh');
        printLine('       ◆◆◆        Uptime: just booted');
        break;
      default: printLine(`command not found: ${c}`);
    }
  }
  out.innerHTML = `<div class="line">${banner}</div>`;
  newPrompt();
  body.addEventListener('click', ()=>{ const i = out.querySelector('.prompt-row input'); if(i) i.focus(); });
}

function renderCalculator(body){
  body.innerHTML = `
    <div class="calc">
      <div class="calc-display" id="calcDisp">0</div>
      <div class="calc-grid">
        <button class="gray" data-k="clear">AC</button>
        <button class="gray" data-k="neg">±</button>
        <button class="gray" data-k="pct">%</button>
        <button class="op" data-k="/">÷</button>
        <button data-k="7">7</button><button data-k="8">8</button><button data-k="9">9</button><button class="op" data-k="*">×</button>
        <button data-k="4">4</button><button data-k="5">5</button><button data-k="6">6</button><button class="op" data-k="-">−</button>
        <button data-k="1">1</button><button data-k="2">2</button><button data-k="3">3</button><button class="op" data-k="+">+</button>
        <button class="wide" data-k="0">0</button><button data-k=".">.</button><button class="eq" data-k="=">=</button>
      </div>
    </div>`;
  let cur='0', prev=null, op=null, resetNext=false;
  const disp = body.querySelector('#calcDisp');
  function upd(){ disp.textContent = cur; }
  function compute(){
    const a=parseFloat(prev), b=parseFloat(cur);
    let r=b;
    if(op==='+') r=a+b; else if(op==='-') r=a-b; else if(op==='*') r=a*b; else if(op==='/') r=b!==0?a/b:0;
    return r;
  }
  body.querySelectorAll('.calc-grid button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const k = btn.dataset.k;
      if(k==='clear'){ cur='0'; prev=null; op=null; }
      else if(k==='neg'){ cur = (parseFloat(cur)*-1).toString(); }
      else if(k==='pct'){ cur = (parseFloat(cur)/100).toString(); }
      else if(['+','-','*','/'].includes(k)){
        if(op && !resetNext) { prev = compute().toString(); } else { prev = cur; }
        op = k; resetNext = true;
      }
      else if(k==='='){
        if(op){ cur = compute().toString(); op=null; prev=null; resetNext=true; }
      }
      else if(k==='.'){
        if(resetNext){ cur='0.'; resetNext=false; } else if(!cur.includes('.')) cur+='.';
      }
      else {
        if(resetNext || cur==='0'){ cur = k; resetNext=false; } else { cur += k; }
      }
      upd();
    });
  });
}

function renderSettings(body, opts){
  const tabs = ['General','Appearance','About'];
  let active = (opts&&opts.settingsTab)==='appearance' ? 'Appearance' : 'General';
  body.innerHTML = `
    <div class="settings">
      <div class="settings-nav" id="setNav"></div>
      <div class="settings-main" id="setMain"></div>
    </div>`;
  const nav = body.querySelector('#setNav');
  const main = body.querySelector('#setMain');
  function renderNav(){
    nav.innerHTML = tabs.map(t=>`<div class="${t===active?'sel':''}" data-t="${t}">${t}</div>`).join('');
    [...nav.children].forEach(el=> el.addEventListener('click', ()=>{ active=el.dataset.t; renderNav(); renderMain(); }));
  }
  function renderMain(){
    if(active==='General'){
      main.innerHTML = `
        <h3>General</h3>
        <div class="toggle-row"><span>Show desktop icons</span><div class="switch on" id="tgIcons"><div class="knob"></div></div></div>
        <div class="toggle-row"><span>Do Not Disturb</span><div class="switch ${state.dnd?'on':''}" id="tgDnd"><div class="knob"></div></div></div>
      `;
      main.querySelector('#tgDnd').addEventListener('click', e=>{ state.dnd=!state.dnd; e.currentTarget.classList.toggle('on', state.dnd); });
      main.querySelector('#tgIcons').addEventListener('click', e=>{
        const on = !e.currentTarget.classList.contains('on');
        e.currentTarget.classList.toggle('on', on);
        document.getElementById('desktopIcons').style.display = on?'flex':'none';
      });
    }
    if(active==='Appearance'){
      const wallpapers = [
        {id:'dusk', css:'linear-gradient(135deg,#150f28,#402a55)'},
        {id:'tide', css:'linear-gradient(135deg,#08192b,#124a5f)'},
        {id:'ember', css:'linear-gradient(135deg,#210d0f,#6a2a1f)'},
        {id:'mint', css:'linear-gradient(135deg,#0c1f16,#1f4d34)'}
      ];
      const accents = ['#e8a33d','#7fd9c4','#e8748a','#7f9ce8','#c8f169'];
      main.innerHTML = `
        <h3>Appearance</h3>
        <div class="toggle-row"><span>Dark mode</span><div class="switch ${!state.light?'on':''}" id="tgDark"><div class="knob"></div></div></div>
        <div style="margin-top:18px; font-size:12px; color:var(--text-faint); margin-bottom:8px;">WALLPAPER</div>
        <div class="swatch-row" id="wpRow">${wallpapers.map(w=>`<div class="swatch ${state.wallpaper===w.id?'sel':''}" data-wp="${w.id}" style="background:${w.css}"></div>`).join('')}</div>
        <div style="font-size:12px; color:var(--text-faint); margin-bottom:8px;">ACCENT COLOR</div>
        <div class="swatch-row" id="acRow">${accents.map(c=>`<div class="accent-dot ${state.accent===c?'sel':''}" data-ac="${c}" style="background:${c}"></div>`).join('')}</div>
      `;
      main.querySelector('#tgDark').addEventListener('click', ()=>{ setLight(!state.light); renderMain(); });
      main.querySelectorAll('[data-wp]').forEach(el=> el.addEventListener('click', ()=>{ setWallpaper(el.dataset.wp); renderMain(); }));
      main.querySelectorAll('[data-ac]').forEach(el=> el.addEventListener('click', ()=>{ setAccent(el.dataset.ac); renderMain(); }));
    }
    if(active==='About'){
      main.innerHTML = `
        <h3>About</h3>
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
          <div style="width:48px;height:48px;">${ICON.logo}</div>
          <div><div style="font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:16px;">Angvey OS</div><div style="font-size:12px;color:var(--text-faint);">Version 1.0</div></div>
        </div>
        <div style="font-size:12.5px; color:var(--text-dim); line-height:1.6;">small desktop that runs in the browser.</div>
      `;
    }
  }
  renderNav(); renderMain();
}

function renderOrbit(body, winId){
  body.innerHTML = `
    <div class="orbit-app">
      <div class="orbit-sidebar">
        <div class="orbit-header">
          <input id="orbitInput" placeholder="New task…" autocomplete="off"/>
          <input id="orbitDays" type="number" placeholder="Days" style="width:60px;" min="0" max="99" value="3"/>
          <button class="btn primary" id="orbitAdd" style="text-align:center;">Add</button>
        </div>
        <div class="orbit-list" id="orbitList"></div>
      </div>
      <div class="orbit-canvas-wrap" id="orbitWrap">
        <canvas id="orbitCanvas"></canvas>
        <div class="orbit-legend">closer = sooner, faster = more urgent</div>
      </div>
    </div>`;

  const canvas = body.querySelector('#orbitCanvas');
  const wrap = body.querySelector('#orbitWrap');
  const ctx2d = canvas.getContext('2d');
  let animId;

  function resize(){
    const dpr = window.devicePixelRatio || 1;
    const rect = wrap.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);

  function renderList(){
    const list = body.querySelector('#orbitList');
    list.innerHTML = orbitState.tasks.map(t=>`
      <div class="orbit-task ${t.done?'done':''}" data-id="${t.id}">
        <div class="dot" style="background:${t.color};color:${t.color};"></div>
        <div class="name">${t.name}</div>
        <div class="days">${t.days}d</div>
        <div class="del" data-del="${t.id}">×</div>
      </div>
    `).join('');
    list.querySelectorAll('.orbit-task').forEach(el=>{
      el.addEventListener('click', ()=>{
        const id = el.dataset.id;
        const t = orbitState.tasks.find(x=>x.id===id);
        if(t){ t.done = !t.done; renderList(); }
      });
    });
    list.querySelectorAll('.del').forEach(el=>{
      el.addEventListener('click', e=>{
        e.stopPropagation();
        const id = el.dataset.del;
        orbitState.tasks = orbitState.tasks.filter(x=>x.id!==id);
        renderList();
      });
    });
  }

  function draw(){
    const rect = wrap.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    const cx = W/2, cy = H/2;
    const now = Date.now()/1000;

    ctx2d.clearRect(0, 0, W, H);

    const sunGrad = ctx2d.createRadialGradient(cx-8, cy-8, 2, cx, cy, 28);
    sunGrad.addColorStop(0, '#fff6df');
    sunGrad.addColorStop(0.4, '#ffd27a');
    sunGrad.addColorStop(1, 'rgba(232,163,61,0)');
    ctx2d.fillStyle = sunGrad;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 28, 0, Math.PI*2); ctx2d.fill();

    orbitState.tasks.forEach(t=>{
      if(t.done) return;
      const days = Math.max(t.days, 0.5);
      const radius = 40 + (days/15) * (Math.min(W,H)/2 - 60);
      const speed = Math.sqrt(1/days);
      const angle = now * speed * 0.5 + (t.id.charCodeAt(1)*137.5 * Math.PI/180);

      ctx2d.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx2d.lineWidth = 1;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, radius, 0, Math.PI*2); ctx2d.stroke();

      const sx = cx + Math.cos(angle) * radius;
      const sy = cy + Math.sin(angle) * radius;

      const g = ctx2d.createRadialGradient(sx, sy, 2, sx, sy, 14);
      g.addColorStop(0, t.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx2d.fillStyle = g;
      ctx2d.beginPath(); ctx2d.arc(sx, sy, 14, 0, Math.PI*2); ctx2d.fill();

      ctx2d.fillStyle = '#fff';
      ctx2d.beginPath(); ctx2d.arc(sx, sy, 3.5, 0, Math.PI*2); ctx2d.fill();

      ctx2d.fillStyle = 'rgba(243,238,252,0.75)';
      ctx2d.font = '11px Sora, sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(t.name, sx, sy - 10);
    });

    animId = requestAnimationFrame(draw);
  }

  body.querySelector('#orbitAdd').addEventListener('click', ()=>{
    const name = body.querySelector('#orbitInput').value.trim();
    const days = parseFloat(body.querySelector('#orbitDays').value) || 1;
    if(!name) return;
    const colors = ['#e8748a','#7fd9c4','#e8a33d','#7f9ce8','#c8f169','#ff8a4c'];
    const color = colors[orbitState.nextId % colors.length];
    orbitState.tasks.push({id:'t'+orbitState.nextId++, name, days, done:false, color});
    body.querySelector('#orbitInput').value = '';
    renderList();
  });

  renderList();
  draw();

  return function cleanup(){
    cancelAnimationFrame(animId);
    ro.disconnect();
  };
}

function renderAbout(body){
  body.innerHTML = `
    <div class="about">
      ${ICON.logo}
      <h2>Angvey OS</h2>
      <p>Version 1.0</p>
      <p style="margin-top:10px;max-width:240px;">small desktop that runs in the browser.</p>
    </div>`;
}

setWallpaper('dusk');
})();
