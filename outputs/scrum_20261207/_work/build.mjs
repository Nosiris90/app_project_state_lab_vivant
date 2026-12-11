import fs from 'node:fs/promises';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
const dir=new URL('../',import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1');
const data=JSON.parse(await fs.readFile(new URL('./data.json',import.meta.url),'utf8'));
const wb=Workbook.create();let index=0;const sheets=[];
const col=n=>String.fromCharCode(65+n);
function sheet(name,headers,rows,widths){
 const s=wb.worksheets.add(name);s.showGridLines=false;sheets.push(s);const last=col(headers.length);const end=6+rows.length;
 s.getRange(`A1:${last}${end}`).format.font={name:'Helvetica Neue',size:10};s.getRange(`A1:A${end}`).format.columnWidth=2.83203125;
 s.getRange('B2').values=[['Lab vivant TVC22 — Scrum']];s.getRange(`B2:${last}2`).format.font={name:'Helvetica Neue',size:14,bold:true};s.getRange(`B2:${last}2`).format.borders={bottom:{style:'thin',color:'#183E60'}};
 s.getRange('B3').values=[[name]];s.getRange('B5').values=[['Version du 7 décembre 2026 • Reconstitution documentaire']];
 s.getRange(`B6:${last}${end}`).values=[headers,...rows];
 s.getRange(`B6:${last}${end}`).format.wrapText=true;s.getRange(`B6:${last}${end}`).format.verticalAlignment='center';
 widths.forEach((w,i)=>s.getRange(`${col(i+1)}1:${col(i+1)}${end}`).format.columnWidth=w);
 const head=s.getRange(`B6:${last}6`);head.format.fill='#183E60';head.format.font={name:'Helvetica Neue',size:10,bold:true,color:'#FFFFFF'};head.format.horizontalAlignment='center';head.format.rowHeight=30;
 for(let i=0;i<rows.length;i++){
  const lines=Math.max(...rows[i].map((v,j)=>String(v).split('\n').reduce((n,x)=>n+Math.max(1,Math.ceil(x.length/(widths[j]*0.87))),0)));
  s.getRange(`B${i+7}:${last}${i+7}`).format.rowHeight=Math.min(400,Math.max(30,lines*15+14));
  if(i%2===0)s.getRange(`B${i+7}:${last}${i+7}`).format.fill='#F0F4F8';
 }
 s.tables.add(`B6:${last}${end}`,true,`Scrum${++index}`);s.freezePanes.freezeRows(6);s.freezePanes.freezeColumns(2);
 return s;
}
const st=data.stories;
sheet('User stories',['ID','Lot','Intitulé','User story','État'],st.map(x=>[x.id,x.lot,x.title,x.story,x.state]),[10,9,38,90,10]);
sheet('Acceptation',['ID','Intitulé','Critères d’acceptation','Valeur et origine'],st.map(x=>[x.id,x.title,x.fields['Critères']||x.fields['Critères d’acceptation'],x.fields['Valeur / origine']||'Voir la valeur exprimée dans la user story.']),[10,35,100,48]);
sheet('Réalisation',['ID','Tâches réalisées','Dépendances','État, preuves et réserves'],st.map(x=>[x.id,x.fields['Tâches']||x.fields['Tâches réalisées'],x.fields['Dépendances'],x.fields['État / preuves']]),[10,65,45,90]);
const names=['Méthode et sources','Vision et règles','Sprints et états',null,'Traçabilité','DoD et revues','Rétrospective','Backlog restant','Présentation'];
data.sections.forEach((x,i)=>{if(i!==3)sheet(names[i],['Rubrique','Contenu intégral'],x.rows,[45,120]);});
wb.recalculate();
await (await SpreadsheetFile.exportXlsx(wb)).save(`${dir}Retro_ingenierie_Scrum_Lab_vivant.xlsx`);
for(const s of sheets){const b=await wb.render({sheetName:s.name,range:'A1:F10',scale:1,format:'png'});await fs.writeFile(`${dir}_work/${s.name}.png`,new Uint8Array(await b.arrayBuffer()));}
console.log(await wb.inspect({kind:'sheet',include:'id,name',maxChars:3000}));

