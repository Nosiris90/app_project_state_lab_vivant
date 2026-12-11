import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Workbook,SpreadsheetFile} from 'file:///C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
const out=path.dirname(fileURLToPath(import.meta.url)),work=path.join(out,'_work');
const data=JSON.parse(await fs.readFile(path.join(work,'data.json'),'utf8'));
const wb=Workbook.create(); const col=n=>String.fromCharCode(65+n);const sheets=[];
function base(name,title,last,end,widths){const s=wb.worksheets.add(name);sheets.push(s);s.showGridLines=false;
 s.getRange(`A1:${last}${end}`).format.font={name:'Helvetica Neue',size:10,color:'#172C40'};s.getRange(`A1:${last}${end}`).format.verticalAlignment='center';
 s.getRange('B2').values=[[title]];s.getRange(`B2:${last}2`).format.font={name:'Helvetica Neue',size:14,bold:true};s.getRange(`B2:${last}2`).format.borders={bottom:{style:'thin',color:'#336B87'}};
 s.getRange('B3').values=[[name]];s.getRange(`A1:A${end}`).format.columnWidth=2.83203125;
 widths.forEach((w,i)=>s.getRange(`${col(i+1)}1:${col(i+1)}${end}`).format.columnWidth=w);
 return s;}
function grid(s,headers,rows,widths,name){const last=col(headers.length),end=6+rows.length;
 s.getRange(`B6:${last}${end}`).values=[headers,...rows];s.getRange(`B6:${last}${end}`).format.wrapText=true;
 const table=s.tables.add(`B6:${last}${end}`,true,name);table.style='TableStyleLight1';table.showFilterButton=true;
 const head=s.getRange(`B6:${last}6`);head.format.fill='#F2F2F2';head.format.font={name:'Helvetica Neue',size:10,bold:true,color:'#172C40'};head.format.horizontalAlignment='center';head.format.rowHeight=28;
 rows.forEach((r,i)=>{const lines=Math.max(...r.map((x,j)=>String(x??'').split('\n').reduce((n,a)=>n+Math.max(1,Math.ceil(a.length/(widths[j]*.85))),0)));s.getRange(`B${i+7}:${last}${i+7}`).format.rowHeight=Math.max(28,lines*14+8);});
 s.freezePanes.freezeRows(6);s.freezePanes.freezeColumns(2);
 return end;}
const sum=base('Synthèse','Tests du Lab vivant TVC22','F',31,[41,17,17,17,50]);
sum.getRange('B5').values=[['Reconstitution au 8 décembre 2026. Aucune nouvelle exécution applicative.']];sum.getRange('B5:F5').format.rowHeight=25;
const headers=['ID','Lot','Type','Scénario','Résultat attendu','État de preuve','Fichier source et ligne','Preuve historique'];
const widths=[9,26,25,41,66,39,69,62];
for(const [name,layer] of [['Backend','Backend'],['Frontend','Frontend']]){
 const rr=data.rows.filter(x=>x.layer===layer);const s=base(name,`Inventaire des tests ${name.toLowerCase()}`,'I',rr.length+6,widths);
 s.getRange('B5').values=[['Les succès indiqués proviennent des rapports. Chaque ligne vaut un cas, pas une assertion.']];
 const end=grid(s,headers,rr.map(r=>[r.id,r.lot,r.kind,r.title,r.expected,r.status,r.source,r.evidence]),widths,`Tests${name}`);
 s.getRange(`G7:G${end}`).conditionalFormats.add('containsText',{text:'non attestée',format:{fill:'#FFF2CC',font:{color:'#805600'}}});
}
const pWidths=[10,33,39,75,36,70,95];
const ps=base('Parcours','Parcours réels et contrôles complémentaires','H',16,pWidths);
ps.getRange('B5').values=[['Hors décompte des 23 et 18 tests. V02 regroupe quatre cas et V03 deux cas.']];
grid(ps,['ID','Vérification','Outils','Scénario','Résultat historique','Environnement et limite','Source'],data.checks,pWidths,'ParcoursReels');
const guide=base('Méthode','Méthode et références des tests','E',28,[13,36,76,90]);
const method=[
['M1','Backend','Node Test Runner, assert et Supertest','Fonctions réelles, modèle/pool simulé dans les suites unitaires et HTTP. BC04 écrit une image temporaire.'],
['M2','Frontend','Vitest, React Testing Library, user-event, jest-dom et jsdom','DOM simulé. fetch simulé ou mode démo. Aucun navigateur réel dans ces 26 cas.'],
['M3','Navigateur','Playwright et Microsoft Edge','API réelle ou simulée selon la ligne de l’onglet Parcours.'],
['M4','Base réelle','mysql2 et MariaDB/MySQL','Parcours séparés. V07 annule ses lignes de test mais pas la migration préalable.'],
['M5','Réussite rapportée','Résultat documenté pour une suite ou un parcours','Le présent inventaire rapproche ce résultat du code inspecté ; aucun journal brut individuel n’est joint.'],
['M6','Résultat non attesté','Le cas existe dans le code','Ne pas le présenter comme réussi avant une exécution consignée.'],
['M7','Reprise backend','node --test --test-isolation=none test/*.test.js','Depuis project_state_backend. Exécute la version actuelle, pas une version historique figée.'],
['M8','Reprise frontend','npm.cmd run test:run -- --pool=threads','Depuis project_state_frontend. Enregistrer la sortie, la date et la référence du code.'],
['M9','Contrôles de code','npm.cmd run lint ; npm.cmd run build','Lint dans chaque application ; build dans le frontend. Exclus du nombre de tests.'],
['M10','Limites','Audits et validation métier à compléter','Aucun taux de couverture, test de charge, audit Lighthouse/Axe complet ou test de production attesté.'],
...data.refs.map(x=>[x[0],x[1],x[2],'Référence relative à la racine du projet. Les sources précises de chaque cas figurent dans Backend et Frontend.'])];
grid(guide,['Réf.','Rubrique','Outil, commande ou source','Portée'],method,[13,36,76,90],'MethodeTests');
sum.getRange('B7:F7').values=[['Périmètre','Historique','Ajouts','Code inspecté','Interprétation']];sum.getRange('B7:F7').format.fill='#F2F2F2';sum.getRange('B7:F7').format.font.bold=true;sum.getRange('B7:F7').format.horizontalAlignment='center';
sum.getRange('B8').values=[['Backend']];sum.getRange('B9').values=[['Frontend']];
sum.getRange('C8:D9').formulas=[['=SUM(C15:C16)','=SUM(C17:C18)'],['=SUM(D15:D16)','=SUM(D17:D18)']];
sum.getRange('E8').formulas=[['=SUM(C8:D8)']];sum.getRange('E9').formulas=[['=SUM(C9:D9)']];
sum.getRange('F8:F9').values=[['Réussites rapportées : 23, puis 27, puis 31.','18 réussites initiales ; 8 ajouts sans bilan de réussite complet.']];
sum.getRange('B11').values=[['Total des cas inventoriés']];sum.getRange('E11').formulas=[['=SUM(E8:E9)']];sum.getRange('F11').values=[['Exclut les parcours navigateur, MySQL et les contrôles de code.']];
sum.getRange('B13').values=[['Décompte à partir des lignes du code inspecté']];sum.getRange('B13:F13').format.font.bold=true;
sum.getRange('B14:D18').values=[['Lot','Backend','Frontend'],['Historique',null,null],['Gestion initiale',null,null],['Comptes et images',null,null],['Catégories et profil',null,null]];
for(const [r,pattern] of [[15,'Historique inclus dans'],[16,'Gestion incluse dans'],[17,'Ajout comptes et images'],[18,'Ajout catégories et profil']]){
 sum.getRange(`C${r}:D${r}`).formulas=[[`=COUNTIFS(Backend!$C$7:$C$37,"${r<17?pattern+' 23':pattern}")`,`=COUNTIFS(Frontend!$C$7:$C$32,"${r<17?pattern+' 18':pattern}")`]];
}
sum.getRange('B20').values=[['Résultats initiaux consignés dans le rapport R1']];sum.getRange('B20:F20').format.font.bold=true;
sum.getRange('B21:D23').values=[['Mesure','Nombre','Source'],['Backend réussi',23,'R1'],['Frontend réussi',18,'R1']];
sum.getRange('B25').values=[['Les totaux successifs 23, 27 et 31 ne s’additionnent pas.']];
sum.getRange('B27').values=[['Sources : voir Méthode, ainsi que les colonnes de preuve de chaque inventaire.']];
sum.getRange('B8:F11').format.wrapText=true;sum.getRange('F8:F11').format.rowHeight=42;
sum.getRange('C8:E18').format.horizontalAlignment='right';sum.getRange('C8:E18').setNumberFormat('0');
sum.getRange('B14:D14').format.fill='#F2F2F2';sum.getRange('B14:D14').format.horizontalAlignment='center';sum.getRange('B21:D21').format.fill='#F2F2F2';sum.getRange('B21:D21').format.horizontalAlignment='center';
sum.getRange('B15:D18').format.rowHeight=14;sum.getRange('B22:D23').format.rowHeight=14;
wb.recalculate();
console.log((await wb.inspect({kind:'table',range:'Synthèse!B7:F18',include:'values,formulas',tableMaxRows:12,tableMaxCols:5,maxChars:3500})).ndjson);
const errors=await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!|#NULL!',options:{useRegex:true,maxResults:20},summary:'Erreurs de calcul'});console.log(errors.ndjson);
// Verify that the detail count drives its downstream total, then restore it.
const be=wb.worksheets.getItem('Backend');const original=be.getRange('C7').values;
be.getRange('C7').values=[['Autre lot']];wb.recalculate();
if(sum.getRange('E8').values[0][0]!==30)throw new Error('Le décompte backend ne réagit pas');
if(sum.getRange('E9').values[0][0]!==26)throw new Error('Le frontend a changé');
be.getRange('C7').values=original;wb.recalculate();
if(sum.getRange('E11').values[0][0]!==57)throw new Error('Total inattendu');
await(await SpreadsheetFile.exportXlsx(wb)).save(path.join(out,'Inventaire_tests_Lab_vivant_TVC22.xlsx'));
for(const s of sheets){const range=s.name==='Synthèse'?'A1:F27':s.name==='Méthode'?'A1:E11':s.name==='Parcours'?'A1:H10':'A1:I11';const b=await wb.render({sheetName:s.name,range,scale:1,format:'png'});await fs.writeFile(path.join(work,`${s.name}.png`),new Uint8Array(await b.arrayBuffer()));}
console.log('Classeur exporté et aperçus générés');
