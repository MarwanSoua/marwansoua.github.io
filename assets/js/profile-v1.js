/* V1.2 — scoped profile navigation; V1.3 adds detailed interactive components. */
const root=document.getElementById('view-profil');
const sections=[...root.querySelectorAll('[data-profile-section]')];
const links=[...root.querySelectorAll('[data-profile-anchor]')];
const progress=root.querySelector('#profile-progress'), progressValue=root.querySelector('#profile-progress-value');
const menu=root.querySelector('.profile-menu-toggle'), sidebar=root.querySelector('.profile-sidebar');
const portrait=root.querySelector('.profile-portrait');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-width: 820px)');
let frame=0, routeFrame=0, wasActive=false;
const active=()=>root.classList.contains('active');
const byId=id=>sections.find(s=>s.dataset.profileSection===id);
function targetFromHash(hash=location.hash){
  try{const raw=decodeURIComponent(hash.slice(1));if(raw==='profil')return sections[0];if(raw.startsWith('profil/'))return byId(raw.slice(7))||null;}catch{}return null;
}
function headerHeight(){return document.getElementById('topbar').getBoundingClientRect().height||60;}
function update(){
  frame=0;if(!active())return;
  root.style.setProperty('--profile-top',`${Math.ceil(headerHeight()+12)}px`);
  const offset=headerHeight()+(compact.matches?sidebar.getBoundingClientRect().height:0)+34;
  let current=sections[0];
  for(const section of sections)if(section.getBoundingClientRect().top<=offset)current=section;
  const first=sections[0].getBoundingClientRect(), last=root.querySelector('.profile-content').getBoundingClientRect();
  const span=Math.max(1,last.bottom-first.top-(innerHeight-offset));
  const value=Math.max(0,Math.min(100,Math.round((offset-first.top)/span*100)));
  if(last.bottom<=innerHeight+4)current=sections[sections.length-1];
  for(const link of links){if(link.dataset.profileAnchor===current.dataset.profileSection)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}
  progress.value=value;progressValue.textContent=`${value} %`;
}
function schedule(){if(active()&&!frame)frame=requestAnimationFrame(update);}
function closeMenu(){root.classList.remove('profile-menu-open');menu.setAttribute('aria-expanded','false');}
function jump(section,{smooth=false,focus=false,top=false}={}){
  if(!section||!active())return;
  closeMenu();update();
  const behavior=smooth&&!motion.matches?'smooth':'instant';
  if(top||section===sections[0])window.scrollTo({top:0,behavior});else section.scrollIntoView({block:'start',behavior});
  if(focus)section.querySelector('h2').focus({preventScroll:true});
  schedule();
}
function handleRoute(){
  if(routeFrame)cancelAnimationFrame(routeFrame);
  routeFrame=requestAnimationFrame(()=>{routeFrame=0;if(!active())return;if(root.getAttribute('data-profile-return-hash')===location.hash){schedule();return;}const section=targetFromHash();if(section)jump(section,{focus:location.hash!=='#profil'});else schedule();});
}
root.classList.add('profile-enhanced');
menu.addEventListener('click',()=>{const open=root.classList.toggle('profile-menu-open');menu.setAttribute('aria-expanded',String(open));schedule();});
root.addEventListener('click',e=>{const link=e.target.closest('[data-profile-anchor],[data-profile-top]');if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const section=byId(link.dataset.profileAnchor||'qui-je-suis');if(!section)return;e.preventDefault();if(location.hash!==link.hash)history.pushState({view:'profil',section:section.dataset.profileSection},'',link.hash);jump(section,{smooth:true,focus:true,top:link.hasAttribute('data-profile-top')});});
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('profile-menu-open')){closeMenu();menu.focus();schedule();}});
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('popstate',handleRoute);window.addEventListener('hashchange',handleRoute);
compact.addEventListener('change',()=>{closeMenu();schedule();});
new MutationObserver(()=>{const now=active();if(now===wasActive)return;wasActive=now;if(now)handleRoute();else{closeMenu();if(frame)cancelAnimationFrame(frame);frame=0;}}).observe(root,{attributes:true,attributeFilter:['class']});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{for(const entry of entries)entry.target.classList.toggle('profile-in-view',entry.isIntersecting&&active());}).observe(portrait);
wasActive=active();if(wasActive)handleRoute();
