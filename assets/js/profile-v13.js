/* V1.3 — isolated profile interactions, progressive enhancement. */
const steps=[
  [
    "Comprendre les usages, les contraintes matérielles et les objectifs avant de choisir une solution.",
    "Recueil des besoins du laboratoire d’analyse du mouvement pour la traversée de rue immersive.",
    1
  ],
  [
    "Formaliser les exigences et les critères de réussite avec les interlocuteurs concernés.",
    "Cahier des charges de la scène de traversée de rue, élaboré avec les tuteurs.",
    1
  ],
  [
    "Définir les composants, les interactions, les technologies et leurs relations.",
    "Conception des comportements de circulation et des scénarios de traversée sous Unreal Engine.",
    1
  ],
  [
    "Comparer des solutions sur un périmètre restreint pour identifier leurs limites.",
    "Comparaison de plusieurs pipelines de capture de mouvement avant le choix du transfert via MotionBuilder.",
    4
  ],
  [
    "Construire les composants, les intégrer et itérer à partir des retours techniques.",
    "Développement en Blueprints et C++ de la simulation et de l’export de données sous Unreal Engine.",
    1
  ],
  [
    "Identifier les coûts de rendu et ajuster les ressources en fonction de la fluidité recherchée.",
    "Réduction de la complexité de certains modèles et textures, puis mesure des FPS.",
    1
  ],
  [
    "Confronter les résultats aux exigences et à une référence ; documenter les écarts.",
    "Comparaison quantitative VR/MoCap : bonne concordance en dynamique, écart d’environ 15 cm en statique, validation partielle.",
    1
  ],
  [
    "Rendre les choix, essais, résultats et limites compréhensibles et réutilisables.",
    "Mémoire de fin d’études, cahier des charges et documentation des tests de la simulation.",
    1
  ]
];
const domains=[
  [
    "La simulation immersive peut servir à concevoir des situations de recherche sur le mouvement et les interactions.",
    "Analyse locomotrice, évaluation de dispositifs et conception de situations expérimentales.",
    "Unreal Engine, Unity, HTC Vive, Vive Trackers, Leap Motion.",
    "Scène de traversée et scènes Unity en équipe. Aucune expérimentation personnelle auprès de patients post-AVC ou de personnes âgées.",
    "Explorer de nouveaux protocoles et usages avec des professionnels de santé.",
    [
      1,
      2
    ]
  ],
  [
    "Une démarche de R&D relie le prototypage, la mesure et la validation technique.",
    "Comparaison de systèmes de suivi, conception de prototypes, contrôle des données.",
    "Unreal Engine, C++, MATLAB, Vicon Nexus, MotionBuilder, Unity.",
    "Comparaison VR/MoCap et pipeline d’animation d’avatar hors ligne.",
    "Approfondir les méthodes de mesure, de simulation et de validation.",
    [
      1,
      4
    ]
  ],
  [
    "La 3D interactive permet de restituer des espaces et objets à partir de sources documentaires.",
    "Médiation culturelle, reconstitution historique, visualisation d’archives.",
    "CATIA, Blender, Unreal Engine.",
    "Reconstitution du Pavillon des Indes ; la visite interactive n’a pas été finalisée.",
    "Explorer des parcours de médiation interactifs.",
    [
      3
    ]
  ],
  [
    "Les moteurs temps réel permettent de créer des systèmes de jeu et des environnements interactifs.",
    "Gameplay, comportements de personnages, scénarios interactifs.",
    "Unreal Engine, Blueprints, Unity (pratique en projet et personnelle).",
    "Pratique autodidacte du développement de jeux vidéo ; pas d’expérience professionnelle revendiquée dans le jeu vidéo.",
    "Approfondir la conception de gameplay et la simulation comportementale.",
    []
  ],
  [
    "La VR peut proposer des mises en situation permettant de pratiquer et d’apprendre.",
    "Entraînement à des procédures, pédagogie interactive, situations simulées.",
    "Technologies envisageables : Unreal Engine, Unity, suivi de mouvement.",
    "Perspective professionnelle ; aucun projet de formation VR achevé revendiqué.",
    "Étudier les besoins pédagogiques et les méthodes d’évaluation des apprentissages.",
    []
  ]
];
const pillars=[
  [
    "Explorer les technologies émergentes en les confrontant à des problèmes concrets et à des critères techniques."
  ],
  [
    "Étudier comment des agents autonomes et des systèmes adaptatifs pourraient enrichir les simulations ; sans revendiquer de maîtrise du machine learning."
  ],
  [
    "Concevoir des interactions inspirées des gestes naturels et de la manipulation d’objets ; étudier leur ergonomie."
  ],
  [
    "Relier objets, mouvements et espaces physiques à leurs représentations numériques."
  ],
  [
    "Faire des besoins, des contraintes et de l’expérience des utilisateurs des critères de conception."
  ],
  [
    "Privilégier les cas d’usage dont les bénéfices peuvent être évalués et dont les limites sont explicites."
  ],
  [
    "Explorer la complémentarité des informations visuelles, auditives et tactiles dans les expériences futures."
  ],
  [
    "Associer création d’environnements, narration et expérimentation technique pour imaginer de nouveaux usages."
  ]
];
const uses=[
  "Agents virtuels réactifs dans un scénario d’entraînement.",
  "Adaptation d’un scénario à des observations, après collecte et validation de données.",
  "Étude de comportements dans des scènes de circulation simulées.",
  "Assistance à la création d’assets ou de variantes de scénarios, avec contrôle humain.",
  "Simulation d’interactions entre piétons ou agents autonomes.",
  "Affichage d’instructions contextuelles sur un équipement réel.",
  "Manipulation d’objets physiques associés à des contenus virtuels.",
  "Scènes associant un objet réel suivi à une interaction virtuelle.",
  "Visualisation et étude de l’évolution d’un équipement ou d’un environnement.",
  "Retour tactile lors d’une interaction avec un objet virtuel.",
  "Localisation sonore d’événements dans un environnement simulé.",
  "Combinaison de signaux visuels, sonores et tactiles pour un exercice.",
  "Analyse de la direction du regard pendant une tâche.",
  "Étude des mouvements corporels dans une simulation.",
  "Exploration de nouvelles interfaces sous encadrement spécialisé.",
  "Représentation détaillée d’une situation expérimentale.",
  "Simulation des contacts, collisions et interactions mécaniques.",
  "Recherche d’un compromis entre fidélité visuelle et fluidité.",
  "Production de variantes de décors ou de niveaux.",
  "Coopération de plusieurs participants dans un environnement partagé.",
  "Synchronisation d’états et d’interactions entre plusieurs postes.",
  "Adaptation des commandes et contenus aux besoins des participants.",
  "Mise en situation pour apprendre une procédure.",
  "Visualisation et analyse de mesures enregistrées en simulation.",
  "Étude de paramètres de mouvement dans une situation immersive.",
  "Variation des paramètres d’un scénario selon des critères mesurables."
];
function interactiveProfile(){
  const root=document.getElementById('view-profil');
  if(!root || typeof HTMLDialogElement==='undefined' || !HTMLDialogElement.prototype.showModal) return;
  const stepNodes=[...root.querySelectorAll('.profile-cycle-steps li')], domainNodes=[...root.querySelectorAll('.profile-domains .profile-card')], pillarNodes=[...root.querySelectorAll('.profile-pillars .profile-card')], families=[...root.querySelectorAll('.profile-family')], techNodes=families.flatMap(f=>[...f.querySelectorAll('li')]);
  if(stepNodes.length!==steps.length||domainNodes.length!==domains.length||pillarNodes.length!==pillars.length||techNodes.length!==uses.length||families.length!==6) return;
  const create=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
  const projectNames={1:'Traversée de rue — Unreal Engine',2:'Scènes VR — Unity',3:'Pavillon des Indes',4:'Animation d’avatar — Motion Capture'};
  const projectView=document.getElementById('view-projets');
  const skillView=document.getElementById('view-competences');
  const skillNames={"methodologie":"Méthodologie de projet","rigueur":"Rigueur scientifique","moteurs":"Moteurs & langages","tracking":"Interaction & tracking physique","mocap":"Motion capture & matériel VR","modelisation":"Modélisation & création d'assets","gameplay":"Systèmes de gameplay","optimisation":"Optimisation VR","validation":"Tests & validation"};
  const stepSkills=[['methodologie'],['methodologie'],['gameplay','moteurs'],['mocap'],['moteurs'],['optimisation'],['rigueur','validation'],['rigueur','methodologie']];
  const domainSkills=[['mocap','tracking'],['rigueur','moteurs'],['modelisation'],['gameplay','moteurs'],[]];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const dialog=create('dialog','profile-dialog');dialog.id='profile-detail';dialog.setAttribute('aria-labelledby','profile-detail-title');dialog.setAttribute('aria-describedby','profile-detail-body');
  const panel=create('div','profile-dialog-panel'), close=create('button','profile-close','Fermer ×');close.type='button';close.setAttribute('aria-label','Fermer la fiche');
  const category=create('p','profile-dialog-category'), title=create('h3','profile-dialog-title');title.id='profile-detail-title';
  const body=create('div','profile-dialog-body');body.id='profile-detail-body';
  const nav=create('nav','profile-dialog-nav');nav.setAttribute('aria-label','Navigation entre les fiches');
  const previous=create('button','profile-dialog-prev','← Précédente'), next=create('button','profile-dialog-next','Suivante →'), counter=create('span','profile-dialog-count');
  previous.type=next.type='button';counter.setAttribute('aria-live','polite');counter.setAttribute('aria-atomic','true');
  nav.append(previous,counter,next);
  panel.append(close,category,title,body,nav);dialog.append(panel);root.append(dialog);
  const groups=new Map();let current=null;
  previous.addEventListener('click',()=>moveDetail(-1));
  next.addEventListener('click',()=>moveDetail(1));
  dialog.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveDetail(e.key==='ArrowLeft'?-1:1);}});
  let trigger=null,openingY=0,oldOverflow='',returnState=null,pendingProject=null,pendingSkill=null,restoreFrame=0,projectReturn=null,skillReturn=null;
  const isActive=()=>root.classList.contains('active');
  const section=(label,value)=>{if(!value)return;body.append(create('h4','',label),create('p','',value));};
  function closeDetail(){if(dialog.open){dialog.close();document.body.style.overflow=oldOverflow;}}
  close.addEventListener('click',closeDetail);
  dialog.addEventListener('click',e=>{if(e.target===dialog)closeDetail();});
  dialog.addEventListener('close',()=>{
    document.body.style.overflow=oldOverflow;
    if(current){current.btn.setAttribute('aria-expanded','false');current.btn.parentElement.classList.remove('profile-selected');}
    if(trigger&&isActive()&&!pendingProject&&!pendingSkill)trigger.focus({preventScroll:true});
    current=null;trigger=null;
  });
  function saveReading(){
    returnState={hash:location.hash.startsWith('#profil')?location.hash:'#profil',y:openingY,trigger};
    root.setAttribute('data-profile-return-hash',returnState.hash);
  }
  function returnToReading(){
    if(!returnState)return;
    // Push the same route without the browser's automatic fragment scrolling.
    history.pushState({view:'profil'},'',returnState.hash);
    window.dispatchEvent(new Event('hashchange'));
  }
  function goProject(id){
    const tab=document.querySelector('.project-tabs .tab[data-project="'+id+'"]');
    if(!tab)return;
    saveReading();
    pendingProject=id;closeDetail();location.hash='projets';
  }
  function projectLinks(ids){
    const valid=ids.filter(id=>projectNames[id]&&document.querySelector('.project-tabs .tab[data-project="'+id+'"]'));
    if(!valid.length)return;
    body.append(create('h4','','Projets associés'));
    const list=create('div','profile-dialog-links');
    valid.forEach(id=>{const btn=create('button','profile-detail-link',projectNames[id]+' ↗');btn.type='button';btn.addEventListener('click',()=>goProject(id));list.append(btn);});body.append(list);
  }
  function skillLinks(keys){
    if(!skillView)return;
    const valid=keys.filter(key=>skillNames[key]&&document.getElementById('competence-'+key));
    if(!valid.length)return;
    body.append(create('h4','','Rubriques de compétences associées'));
    const list=create('div','profile-dialog-links');
    valid.forEach(key=>{
      const b=create('button','profile-skill-link',skillNames[key]+' ↗');b.type='button';
      b.addEventListener('click',()=>{
        saveReading();
        pendingSkill=key;closeDetail();location.hash='competences';
      });list.append(b);
    });body.append(list);
  }
  function renderDetail(entry){
    if(current){current.btn.setAttribute('aria-expanded','false');current.btn.parentElement.classList.remove('profile-selected');}
    current=entry;const {btn,name,group,data}=entry;
    category.textContent=group;title.textContent=name;body.replaceChildren();
    if(group==='Méthodologie'){section('Démarche',data[0]);section('Exemple concret',data[1]);projectLinks([data[2]]);}
    if(group==='Domaine d’application'){section('Description',data[0]);section('Applications possibles',data[1]);section('Technologies associées',data[2]);section('Réalisations et limites',data[3]);section('Perspectives',data[4]);projectLinks(data[5]);}
    if(group==='Pilier de ma vision'){section('Conviction et ambition',data[0]);section('Positionnement','Il s’agit d’une orientation pour de futurs projets, non d’une déclaration de maîtrise.');}
    if(group==='Perspective technologique'){section('Description',data[0]);section('Exemple d’application possible',data[1]);section('Positionnement','Axe d’exploration ; cet exemple ne constitue pas une réalisation achevée ni une compétence acquise.');}
    const groupEntries=groups.get(group),index=groupEntries.indexOf(entry);
    if(group==='Méthodologie')skillLinks(stepSkills[index]);
    if(group==='Domaine d’application')skillLinks(domainSkills[index]);
    previous.disabled=index===0;next.disabled=index===groupEntries.length-1;
    counter.textContent=(index+1)+' / '+groupEntries.length;
    counter.setAttribute('aria-label','Fiche '+(index+1)+' sur '+groupEntries.length+' : '+name);
    btn.setAttribute('aria-expanded','true');btn.parentElement.classList.add('profile-selected');
    dialog.scrollTop=0;
  }
  function openDetail(entry){
    if(dialog.open){if(current===entry)closeDetail();return;}
    trigger=entry.btn;openingY=window.scrollY;renderDetail(entry);
    oldOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';close.focus({preventScroll:true});
  }
  function moveDetail(delta){
    if(!dialog.open||!current)return;
    const entries=groups.get(current.group),index=entries.indexOf(current)+delta;
    if(index<0||index>=entries.length)return;
    renderDetail(entries[index]);
    // When the active navigation button becomes disabled, leave focus on the opposite one.
    if(delta>0&&next.disabled)previous.focus({preventScroll:true});
    else if(delta<0&&previous.disabled)next.focus({preventScroll:true});
  }
  function wire(node,name,group,data){
    const btn=create('button','profile-detail-trigger');btn.type='button';btn.setAttribute('aria-label','Explorer : '+name);btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls',dialog.id);btn.setAttribute('aria-expanded','false');
    btn.append(create('span','profile-detail-cue','↗'));btn.firstChild.setAttribute('aria-hidden','true');
    const entry={btn,name,group,data};if(!groups.has(group))groups.set(group,[]);groups.get(group).push(entry);
    node.classList.add('profile-interactive');node.append(btn);btn.addEventListener('click',()=>openDetail(entry));
  }
  stepNodes.forEach((n,i)=>wire(n,n.querySelector('strong').textContent,'Méthodologie',steps[i]));
  domainNodes.forEach((n,i)=>wire(n,n.querySelector('h3').textContent,'Domaine d’application',domains[i]));
  pillarNodes.forEach((n,i)=>wire(n,n.querySelector('h3').textContent,'Pilier de ma vision',pillars[i]));
  techNodes.forEach((n,i)=>wire(n,n.querySelector('strong').textContent,'Perspective technologique',[n.querySelector('span').textContent,uses[i]]));
  const controls=create('div','profile-tree-controls'), expand=create('button','profile-tree-action','Tout développer'), collapse=create('button','profile-tree-action','Tout réduire');expand.type=collapse.type='button';controls.append(expand,collapse);
  const tree=root.querySelector('.profile-tree');tree.before(controls);
  const branches=families.map((family,i)=>{
    const h=family.querySelector('h3'), list=family.querySelector('ul'), toggle=create('button','profile-family-toggle');toggle.type='button';list.id='profile-family-'+(i+1);toggle.setAttribute('aria-controls',list.id);
    while(h.firstChild)toggle.append(h.firstChild);const arrow=create('span','profile-family-arrow','⌄');arrow.setAttribute('aria-hidden','true');toggle.append(arrow);h.append(toggle);
    function set(open){list.hidden=!open;toggle.setAttribute('aria-expanded',String(open));family.classList.toggle('profile-family-open',open);}
    toggle.addEventListener('click',()=>set(list.hidden));set(true);return {set};
  });
  expand.addEventListener('click',()=>branches.forEach(b=>b.set(true)));
  collapse.addEventListener('click',()=>branches.forEach(b=>b.set(false)));
  function syncRoute(){
    if(!isActive()&&dialog.open)closeDetail();
    if(projectView&&projectView.classList.contains('active')&&pendingProject){
      const id=pendingProject;pendingProject=null;
      const tab=document.querySelector('.project-tabs .tab[data-project="'+id+'"]');
      if(tab)tab.click();
      if(!projectReturn){
        projectReturn=create('button','profile-return-link','← Revenir à ma lecture du Profil');projectReturn.type='button';
        projectReturn.addEventListener('click',returnToReading);
        const tabs=projectView.querySelector('.project-tabs');if(tabs)tabs.before(projectReturn);
      }
    }
    if(projectView&&!projectView.classList.contains('active')&&projectReturn){projectReturn.remove();projectReturn=null;}
    if(skillView&&skillView.classList.contains('active')&&pendingSkill){
      const key=pendingSkill;pendingSkill=null;
      const target=document.getElementById('competence-'+key);
      if(!skillReturn){
        skillReturn=create('button','profile-return-link','← Revenir à ma lecture du Profil');skillReturn.type='button';
        skillReturn.addEventListener('click',returnToReading);
        const grid=skillView.querySelector('.skills-bento');if(grid)grid.before(skillReturn);
      }
      requestAnimationFrame(()=>{if(target&&skillView.classList.contains('active')){target.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});target.focus({preventScroll:true});}});
    }
    if(skillView&&!skillView.classList.contains('active')&&skillReturn){skillReturn.remove();skillReturn=null;}
    if(returnState&&!pendingProject&&!pendingSkill&&!isActive()&&!/^#projets(?:\/|$)/.test(location.hash)&&location.hash!=='#competences'&&location.hash!==returnState.hash){returnState=null;root.removeAttribute('data-profile-return-hash');}
    if(isActive()&&returnState&&location.hash===returnState.hash){
      const saved=returnState;
      cancelAnimationFrame(restoreFrame);restoreFrame=requestAnimationFrame(()=>{restoreFrame=requestAnimationFrame(()=>{
        if(returnState!==saved)return;
        if(isActive()&&location.hash===saved.hash){
          window.scrollTo({top:saved.y,behavior:'instant'});
          if(saved.trigger&&saved.trigger.isConnected)saved.trigger.focus({preventScroll:true});
          returnState=null;root.removeAttribute('data-profile-return-hash');
        }
      });});
    }
  }
  const observer=new MutationObserver(syncRoute);observer.observe(root,{attributes:true,attributeFilter:['class']});if(projectView)observer.observe(projectView,{attributes:true,attributeFilter:['class']});if(skillView)observer.observe(skillView,{attributes:true,attributeFilter:['class']});
  window.addEventListener('hashchange',syncRoute);window.addEventListener('popstate',syncRoute);
  if('IntersectionObserver' in window){
    const observed=[...root.querySelectorAll('.profile-section,.profile-card,.profile-cycle,.profile-cycle-steps li,.profile-family,.profile-domains,.profile-pillars')];
    const intersection=new IntersectionObserver(entries=>{entries.forEach(({target,isIntersecting})=>{target.classList.toggle('profile-v13-visible',isIntersecting&&isActive());if(isIntersecting&&isActive()&&!reduced.matches)target.classList.add('profile-v13-appeared');});},{threshold:0.05});
    observed.forEach((el,i)=>{el.style.setProperty('--profile-delay',Math.min(i%4,3)*80+'ms');intersection.observe(el);});
  }
  function syncVisibility(){root.classList.toggle('profile-document-hidden',document.hidden===true);}
  document.addEventListener('visibilitychange',syncVisibility);syncVisibility();
  root.classList.add('profile-v13','profile-v14');
}
interactiveProfile();
