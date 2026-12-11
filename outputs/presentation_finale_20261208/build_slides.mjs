import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Presentation, PresentationFile} from 'file:///C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {defineLayoutSlot,fillLayoutSlot,addSlideNumber} from 'file:///C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1207.11428/skills/presentations/container_tools/native_layout_slots.mjs';
import {makeSpeakerNotesParagraphs,resolvePresentationFont,finalizePresentation} from 'file:///C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1207.11428/skills/presentations/container_tools/artifact_tool_utils.mjs';
const out=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(out,'../..'),work=path.join(out,'_slides');
await fs.mkdir(work,{recursive:true}); await fs.mkdir(path.join(out,'powerpoint'),{recursive:true});
const FONT=resolvePresentationFont({fontFamily:'Arial'}),C={navy:'#10182F',violet:'#5146FF',pink:'#F91F79',green:'#559F00',muted:'#536078',pale:'#F5F6FA',line:'#D8DBE6'};
const p=Presentation.create({slideSize:{width:1280,height:720}});
const master=p.masters.add('Corps'),layout=p.layouts.add('Contenu');layout.setParentLayoutId(master.id);
const st=(size=20,color=C.navy,bold=false)=>({typeface:FONT,fontSize:`${size}pt`,color,bold,verticalAlignment:'top',insets:0,autoFit:'none'});
const titleSlot=defineLayoutSlot(layout,{name:'Title',type:'title',index:0,position:{left:64,top:49,width:1152,height:66},style:st(32,C.navy,true)});
const subSlot=defineLayoutSlot(layout,{name:'Subtitle',type:'subtitle',index:1,position:{left:64,top:125,width:1130,height:65},style:st(18,C.muted)});
const footSlot=defineLayoutSlot(layout,{name:'Source',type:'body',index:2,position:{left:113,top:668,width:1040,height:23},style:st(9,C.muted)});
addSlideNumber(master,{position:{left:1180,top:666,width:36,height:25},style:{...st(10,C.muted),alignment:'right'}});
function text(s,t,x,y,w,h,size=20,color=C.navy,bold=false,name='Texte'){const a=s.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:'none',width:0}});a.text=t;a.text.style=st(size,color,bold);return a;}
function rect(s,x,y,w,h,fill=C.pale){return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:'none',width:0}});}
async function img(s,rel,x,y,w,h,crop){return s.images.add({blob:new Uint8Array(await fs.readFile(path.join(root,rel))),contentType:'image/png',alt:rel,fit:'contain',position:{left:x,top:y,width:w,height:h},...(crop?{crop}:{} )});}
await img(master,'project_state_frontend/public/brand/LOGO LAB-VIVANT.png',64,659,34,30,{left:.265,top:0,right:.265,bottom:.26});
const sources={guide:'README.md, fonctionnalités et installation',scrum:'rapports/RETRO_INGENIERIE_SCRUM_USER_STORIES.md, sections 1 à 4',journal:'rapports/JOURNAL_TRAVAIL_2026-11-24.md, évolutions du 7 décembre',test:'rapports/IMPLEMENTATION_2026-12-07.md, vérifications et captures',code:'project_state_frontend/src/ManagementApp.tsx et managementApi.ts ; project_state_backend/src/management.js, accounts.js et categories.js',sql:'database/01-schema.sql ; project_state_backend/src/categories.js',ref:'Révision du trimestre et préparation aux évaluations finales.pptx, diapositives 18 à 23'};
function notes(s,cues,refs){s.speakerNotes.text=makeSpeakerNotesParagraphs({cues,sources:refs.map(k=>sources[k]||k)});}
function slide(title,sub,source='Source : documentation et code du projet'){const s=p.slides.add({layoutId:layout.id});s.background.fill='#FFFFFF';fillLayoutSlot(s,titleSlot,title);if(sub)fillLayoutSlot(s,subSlot,sub);fillLayoutSlot(s,footSlot,source);return s;}
function heading(s,t,x,y,w=500){return text(s,t,x,y,w,42,23,C.navy,true,'Panel heading');}
function point(s,n,t,detail,x,y,w=520,color=C.violet){text(s,n,x,y,52,52,30,color,true);heading(s,t,x+70,y+3,w-70);text(s,detail,x+70,y+55,w-70,83,19,C.muted);}
function connect(s,a,b,opts={}){return s.shapes.connect(a,b,{kind:'straight',fromSide:'right',toSide:'left',line:{style:'solid',fill:C.violet,width:3},tail:{type:'triangle',width:'med',length:'med'},...opts});}

// 1. Cover, using the project's own supplied brand artwork.
let s=p.slides.add();s.background.fill='#FFFFFF';
await img(s,'project_state_frontend/public/brand/LOGO LAB-VIVANT.png',640,76,640,567,{left:.265,top:0,right:.265,bottom:.26});
text(s,'PROJET FINAL',64,78,500,35,16,C.violet,true);
text(s,'Lab vivant\nTVC22',64,180,565,180,48,C.navy,true,'Title');
text(s,'Une application pour présenter\net gérer les projets',64,390,560,90,25,C.muted,false,'Subtitle');
const date=text(s,'8 décembre 2026',64,613,500,35,16,C.muted);date.text.italic=true;
notes(s,['Ouverture, 30 secondes : présenter le besoin de rendre les initiatives visibles et de permettre à l’équipe de maintenir leur contenu.','Support prévu pour environ dix minutes. Adapter la répartition de parole aux contributions réelles.'],['guide','ref']);

// 2.
s=slide('Un catalogue public, une équipe autonome','Deux usages complémentaires pour le Lab vivant');
point(s,'01','Découvrir les initiatives','Le visiteur repère les projets, leur avancement et leurs résultats.',64,235,535);
point(s,'02','Maintenir les informations','L’équipe met à jour les fiches et choisit ce qui devient public.',676,235,535,C.pink);
rect(s,64,490,1152,110,C.pale);text(s,'Valeur recherchée',88,510,250,38,20,C.navy,true);text(s,'Plus de visibilité et moins de dépendance au code pour les mises à jour courantes.',365,510,810,76,22);
notes(s,['45 secondes : expliquer la valeur pour TVC22 avant de présenter les technologies.','Aucun gain de temps chiffré ni impact communautaire mesuré ne sont revendiqués. Les visiteurs n’ont pas besoin de compte.'],['guide','scrum']);

// 3.
s=slide('Découvrir et comprendre les projets','Recherche, filtres par statut et fiches détaillées','Source : rapport de livraison du 7 décembre 2026, capture du catalogue');
await img(s,'rapports/catalogue-desktop.png',64,207,700,433,{left:.10,top:.36,right:.10,bottom:.27});
heading(s,'Trouver une initiative',884,222,330);text(s,'À venir\nEn cours\nTerminé',884,278,310,115,22,C.violet);
heading(s,'Lire la fiche',884,423,330);text(s,'Objectifs, équipe, dates, étapes et résultats.',884,482,310,110,20,C.muted);
notes(s,['45 secondes : montrer les trois statuts, puis expliquer ce que l’on trouve dans une fiche.','La capture provient de la livraison initiale. Les projets manioc, patate et banane sont fictifs.','Le budget reste masqué au public sauf décision explicite de l’équipe.'],['guide','test']);

// 4.
s=slide('L’équipe choisit ce qu’elle publie','Un brouillon peut rester privé, quel que soit son statut','Source : guide actuel et capture historique de l’administration');
await img(s,'rapports/administration-desktop.png',123,207,353,415,{left:.66,top:.345,right:.11,bottom:.50});
point(s,'01','Préparer','Créer la fiche et compléter son contenu.',610,220,600);
point(s,'02','Publier','Rendre le projet visible et choisir la visibilité du budget.',610,405,600,C.pink);
notes(s,['45 secondes : distinguer avancement et publication. Un projet terminé peut rester en brouillon.','L’administration actuelle gère aussi images, étapes, catégories, comptes et profil. Cette capture historique montre le panneau de publication, pas tous les ajouts ultérieurs.','Le budget facultatif est exprimé en CAD et privé par défaut.'],['guide','code','test']);

// 5.
s=slide('Du catalogue à la gestion complète','Trois sprints historiques, puis des évolutions regroupées rétrospectivement','Source : rétro-ingénierie Scrum du projet');
const steps=[['S1','Première\nconsultation'],['S2','Catalogue\net navigation'],['S3','Recette\net reprise'],['R4–R7','Administration\net autonomie']];
steps.forEach(([a,b],i)=>{const x=64+i*295;text(s,a,x,250,270,65,38,i===3?C.pink:C.violet,true);rect(s,x,337,260,3,C.line);text(s,b,x,365,260,95,24);});
text(s,'31 user stories relient les besoins, les critères d’acceptation et les preuves.',64,535,1120,65,24,C.navy,true);
notes(s,['50 secondes : expliquer la progression de la consultation vers la gestion.','R4 à R7 sont des regroupements documentaires reconstitués, pas quatre sprints formellement timeboxés.','Les rôles Scrum formels et les validations institutionnelles ne sont pas attestés. Ne pas inventer de vélocité, de points ou de cérémonies.','Les maquettes fournies ont guidé l’interface. KANO et Design Sprint ne sont pas documentés comme démarches effectivement réalisées.'],['scrum','ref']);

// 6.
s=slide('Un retour d’usage a changé le formulaire','Créer un projet et modifier une fiche doivent être clairement distincts','Source : journal de travail, incident « Trois projets saisis, un seul retrouvé »');
heading(s,'Difficulté signalée',64,235,500);text(s,'Plusieurs projets saisis,\nune seule fiche retrouvée.',64,300,495,115,28,C.navy);
heading(s,'Correction livrée',676,235,500);text(s,'Mode modification explicite\nNuméro du projet visible\nAccès direct à « Nouveau projet »',676,300,520,145,23,C.violet);
rect(s,64,505,1152,95,C.pale);text(s,'La réutilisation du formulaire est l’explication probable.\nLe retest du scénario utilisateur reste à confirmer.',88,521,1090,69,20,C.muted);
notes(s,['50 secondes : raconter le signalement concret puis l’amélioration de l’interface.','Le message « modifications enregistrées » correspondait à une modification. L’absence d’historique empêche de prouver la succession exacte des titres.','Une confirmation protège aussi les modifications non enregistrées. Ce retour d’usage n’est pas une campagne formalisée de tests avec participants.'],['journal','scrum']);

// 7.
s=slide('Démo : du brouillon au catalogue','Une membre de l’équipe prépare une initiative, puis un partenaire la découvre');
const demo=[['1','Créer','Titre, résumé\net catégorie'],['2','Vérifier','Brouillon absent\ndu catalogue'],['3','Publier','Image et étape\najoutées'],['4','Consulter','Fiche publique\net avancement']];
demo.forEach(([n,t,b],i)=>{const x=64+i*295;text(s,n,x,235,65,70,44,C.violet,true);heading(s,t,x,327,260);text(s,b,x,394,265,105,23,C.muted);});
text(s,'Données fictives dans une base de démonstration dédiée',64,565,1100,40,20,C.muted);
notes(s,['Prévoir environ deux minutes pour la démonstration. Utiliser le mode API avec MySQL et un compte préparé.','Créer « Atelier de découverte — démonstration ». Enregistrer sans publier et vérifier l’absence dans une fenêtre non connectée.','Ajouter une image et une étape, publier, puis ouvrir la fiche publique. Si le temps le permet, passer à Terminé et montrer 100 %.','Le pourcentage reste manuel hors statut Terminé. Valider une étape ne recalcule pas automatiquement ce pourcentage.','Plan B : utiliser les captures du dossier rapports. Répéter le parcours sur la machine de présentation.'],['guide','code','ref']);

// 8.
s=slide('Trois couches pour un parcours complet','Exemple : enregistrer un nouveau projet');
const nodes=[['Interface','React et TypeScript','Formulaire et affichage'],['API','Node.js et Express','Session et validation'],['Données','MySQL / MariaDB','Stockage et relations']].map(([a,b,c],i)=>{const x=64+i*400;const box=rect(s,x,260,350,155,C.pale);heading(s,a,x+22,280,310);text(s,b,x+22,338,310,60,22,C.violet);text(s,c,x,462,350,70,20,C.muted);return box;});
connect(s,nodes[0],nodes[1]);connect(s,nodes[1],nodes[2]);
text(s,'Requête HTTP',409,220,180,28,13,C.muted);text(s,'Requête SQL',809,220,180,28,13,C.muted);
text(s,'Le serveur applique les règles avant de conserver les informations.',64,575,1150,42,22,C.navy,true);
notes(s,['50 secondes : suivre un clic du navigateur jusqu’à la base puis décrire la réponse JSON.','Création : POST /api/admin/projects. Lecture publique : GET /api/projects. Le serveur filtre les projets non publiés et masque les budgets privés.','La version active utilise surtout useState et useEffect. Redux reste présent pour des modules historiques. La navigation actuelle utilise location.hash, pas react-router-dom.','Les mots de passe sont hachés avec scrypt. Les sessions de huit heures utilisent des cookies HttpOnly. Les requêtes SQL sont paramétrées.'],['code','guide']);

// 9.
s=slide('La base protège les relations','Les contraintes SQL complètent les contrôles de l’application');
const boxes={};[['Utilisateurs',64,245],['Projets',465,245],['Catégories',866,245],['Sessions',64,445],['Étapes',465,445]].forEach(([t,x,y])=>{boxes[t]=rect(s,x,y,295,85,C.pale);text(s,t,x+20,y+24,255,40,24,C.navy,true,'Panel heading');});
connect(s,boxes.Utilisateurs,boxes.Projets);connect(s,boxes.Catégories,boxes.Projets,{fromSide:'left',toSide:'right'});
connect(s,boxes.Utilisateurs,boxes.Sessions,{fromSide:'bottom',toSide:'top'});connect(s,boxes.Projets,boxes['Étapes'],{fromSide:'bottom',toSide:'top'});
text(s,'1 à plusieurs',355,211,110,35,12,C.muted);text(s,'1 à plusieurs',764,211,110,35,12,C.muted);text(s,'1 à plusieurs',84,371,170,32,14,C.muted);text(s,'1 à plusieurs',485,371,170,32,14,C.muted);
text(s,'Une catégorie utilisée\nne peut pas être supprimée.',866,438,340,110,21,C.violet);
notes(s,['45 secondes : présenter les relations plutôt que lire chaque colonne SQL.','Un projet référence une catégorie et peut avoir plusieurs étapes. La catégorie référence son nom unique, avec ON UPDATE CASCADE et ON DELETE RESTRICT.','La suppression d’un projet entraîne celle de ses étapes. Le créateur peut être nul et les utilisateurs ne constituent pas des propriétaires exclusifs : tous les administrateurs ont les mêmes droits.','app_migrations, table technique, n’apparaît pas dans ce schéma métier simplifié.'],['sql','guide']);

// 10.
s=slide('Les vérifications couvrent plusieurs niveaux','Résultats consignés dans les rapports, sans nouvelle exécution pour ce support','Sources : rapport de livraison initiale et journal des évolutions du 7 décembre');
text(s,'23',64,226,280,90,54,C.violet,true);text(s,'tests backend réussis',64,324,300,55,20);text(s,'18',465,226,280,90,54,C.violet,true);text(s,'tests frontend réussis',465,324,320,55,20);text(s,'API + Edge',866,242,350,70,32,C.navy,true);text(s,'parcours de gestion réel',866,324,350,55,20);
text(s,'Livraison initiale du 7 décembre 2026',64,400,730,35,18,C.muted);
rect(s,64,481,1152,120,C.pale);text(s,'Évolutions ultérieures',88,503,360,38,21,C.navy,true);text(s,'Le journal rapporte 31 tests backend réussis\net un contrôle MySQL des catégories.',490,502,690,77,22,C.muted);
notes(s,['45 secondes : distinguer tests de composants, tests API et parcours de bout en bout.','Les 23 et 18 tests proviennent de la livraison initiale, avec compilation et lint réussis. Les 31 tests backend correspondent à une étape ultérieure, pas à une mesure comparable de couverture.','Le parcours initial documente connexion, création, publication, étapes, changement de statut et suppression.','Des tests API des ajouts utilisent des réponses SQL simulées. Le contrôle de contraintes des catégories a utilisé MySQL dans une transaction annulée.'],['test','journal']);

// 11.
s=slide('Une version locale, des validations à compléter','Les limites déterminent les prochaines étapes');
heading(s,'Déjà documenté',64,230,520);text(s,'Affichage mobile sans débordement\nLien d’évitement et commandes natives\nMessages d’erreur contextualisés',64,300,535,180,22,C.navy);
heading(s,'À vérifier avant la mise en service',676,230,540);text(s,'Audits Lighthouse et Axe\nRecette clavier de l’administration\nAcceptation formelle par TVC22\nHébergement HTTPS et sauvegardes',676,300,540,230,22,C.muted);
text(s,'Aucun pipeline CI/CD ni conteneur Docker identifié dans les pièces examinées.',64,577,1140,40,18,C.muted);
notes(s,['40 secondes : le rapport initial documente des captures à 1440 et 390 pixels et aucune erreur JavaScript pendant le parcours observé. Cela ne vaut pas certification d’accessibilité.','Aucun score Lighthouse ni rapport Axe n’a été retrouvé. Ne pas inventer de comparaison avant/après.','Oxlint est l’outil de lint actuel. Le support de cours mentionne d’autres outils, mais cela ne prouve pas leur usage ici.','En production : HTTPS, NODE_ENV=production, compte SQL dédié, sauvegarde de la base et du dossier uploads.'],['guide','test','code','ref']);

// 12.
s=slide('Un outil de gestion à faire valider avec TVC22','Le prochain jalon : confirmer les usages et préparer la reprise');
point(s,'01','Ce que le projet apporte','Un catalogue public relié à une gestion autonome des fiches.',64,230,545);
point(s,'02','Ce que nous avons appris','Relier interface, API et données, puis corriger à partir des retours.',676,230,540,C.pink);
text(s,'Valider les contenus et les parcours avec l’organisme',64,492,1120,60,27,C.navy,true);
text(s,'Questions et échanges',64,583,1100,45,24,C.violet,true);
notes(s,['35 secondes : conclure sur l’utilité et la reprise par l’organisme.','L’assistance Codex a contribué au code, aux tests et à la documentation. La revue humaine et la décision de remise restent distinctes. Chaque membre doit expliquer sa contribution réelle.','Questions possibles : pourquoi séparer statut et publication ? Pourquoi une base relationnelle ? Que reste-t-il avant la production ?','Priorités après validation : audits, hébergement, sauvegardes, historique des modifications et intégration continue.'],['scrum','guide','ref']);

for(let i=0;i<p.slides.items.length;i++){
 const sl=p.slides.items[i]; const name=`slide-${String(i+1).padStart(2,'0')}`;
 const png=await p.export({slide:sl,format:'png',scale:1});await fs.writeFile(path.join(work,name+'.png'),new Uint8Array(await png.arrayBuffer()));
 const lay=await sl.export({format:'layout'});await fs.writeFile(path.join(work,name+'.json'),await lay.text());
 console.log('Rendered',name);
}
const candidate=path.join(work,'candidate.pptx');await(await PresentationFile.exportPptx(p)).save(candidate);
const SKILL='C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1207.11428/skills/presentations';
const result=await finalizePresentation({workspaceDir:out,candidatePath:candidate,finalPath:path.join(out,'powerpoint','Presentation_finale_Lab_vivant_TVC22.pptx'),pythonExecutable:'C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',integrityValidatorPath:path.join(SKILL,'container_tools/inspect_presentation_package_integrity.py'),layoutValidatorPath:path.join(SKILL,'container_tools/inspect_presentation_layout_geometry.py'),layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry'],fontPolicy:{basis:'design',families:[FONT]},verifyArtifactToolImport:true,receiptPath:path.join(work,'validation.json')});
console.log(JSON.stringify(result));
