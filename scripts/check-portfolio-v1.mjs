import { readFile } from 'node:fs/promises';

function checkConfig(c){
 const errors=[];const eq=(actual,expected,label)=>{if(actual!==expected)errors.push(`${label}: attendu ${expected}, obtenu ${actual}`)};
 const unique=(arr,label)=>eq(new Set(arr).size,arr.length,label);
 eq(c.schemaVersion,1,"Schéma");eq(c.home.navigation.map(x=>x.id).join(","),"profil,projets,competences,formations,cv,contact","Navigation accueil");
 eq(c.home.satellites.length,19,"Satellites");unique(c.home.satellites.map(x=>x.name),"Noms satellites uniques");
 for(const [tier,count,diameter] of [[1,5,55],[2,5,45],[3,6,35],[4,3,35]]) {const items=c.home.satellites.filter(s=>s.tier===tier);eq(items.length,count,`Nombre niveau ${tier}`);eq(items.every(s=>s.diameterPx===diameter),true,`Diamètre niveau ${tier}`)}
 eq(c.home.satelliteHoverScale,1.2,"Survol satellites");eq(c.home.availability,"OUVERT AUX PROJETS ET COLLABORATIONS","Disponibilité");
 eq(c.profile.navigation.length,6,"Sections profil");unique(c.profile.navigation.map(x=>x.id),"Ancres uniques");eq(c.profile.developmentBlocks.length,6,"Blocs");
 eq(c.profile.methodology.steps.length,8,"Étapes");eq(c.profile.methodology.principles.length,6,"Principes");
 eq(c.profile.domains.length,5,"Domaines");unique(c.profile.domains,"Domaines uniques");eq(c.profile.pillars.length,8,"Piliers");unique(c.profile.pillars,"Piliers uniques");
 eq(c.profile.technologyFamilies.length,6,"Familles");const tech=c.profile.technologyFamilies.flatMap(f=>f.technologies);eq(tech.length,26,"Perspectives");unique(tech,"Perspectives uniques");
 eq(c.profile.presentation.portraitPosition,"left","Portrait");eq(c.profile.presentation.navigation,"sidebar","Navigation profil");eq(c.profile.presentation.detailPresentation,"modal","Fiches");
 eq(c.profile.animation.revealMs,400,"Apparition");eq(c.profile.animation.staggerMs,80,"Décalage");eq(c.profile.animation.hoverMs,200,"Survol");eq(c.profile.animation.hoverScale,1.05,"Agrandissement");eq(c.profile.animation.modalMs,300,"Modale");eq(c.profile.animation.portraitRingMs,30000,"Anneau");
 for(const key of ["intro","development","approach","applications","vision"])eq(typeof c.profile[key]==="string"&&c.profile[key].length>100,true,`Texte ${key}`);
 return errors;
}

const config=JSON.parse(await readFile(new URL('../assets/data/portfolio-v1.json', import.meta.url),'utf8'));
const errors=checkConfig(config);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else{console.log('Configuration V1 : tous les contrôles structurels sont conformes.');}
