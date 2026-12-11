from pathlib import Path
import re,json
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

root=Path(__file__).resolve().parents[3]
out=Path(__file__).resolve().parent.parent
source=root/'rapports/RETRO_INGENIERIE_SCRUM_USER_STORIES.md'
raw=source.read_text(encoding='utf-8')
def clean(s):
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)',r'\1 (\2)',s).replace('**','').replace('`','')
doc=Document()
sec=doc.sections[0]
sec.page_width=Inches(8.5); sec.page_height=Inches(11)
sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
for name,size in [('Normal',12),('Title',18),('Heading 1',15),('Heading 2',13),('Heading 3',12)]:
    st=doc.styles[name];st.font.name='Times New Roman';st.font.size=Pt(size);st.font.color.rgb=RGBColor(0,0,0)
    st.paragraph_format.space_after=Pt(6);st.paragraph_format.line_spacing=1.1
    if name!='Normal':st.paragraph_format.keep_with_next=True
def para(text,style=None):
    p=doc.add_paragraph(style=style)
    for i,t in enumerate(re.split(r'\*\*(.*?)\*\*',text)):
        run=p.add_run(clean(t));run.bold=bool(i%2)
    return p
lines=raw.splitlines();i=0;sections=[];section=None
while i<len(lines):
    line=lines[i].strip();i+=1
    if not line:continue
    if line.startswith('## '):
        section={'title':clean(line[3:]),'rows':[]};sections.append(section)
    if line.startswith('|'):
        tablelines=[line]
        while i<len(lines) and lines[i].startswith('|'):tablelines.append(lines[i]);i+=1
        rows=[[clean(c.strip()) for c in l.strip('|').split('|')] for l in tablelines if not re.match(r'^\|[\s:|-]+\|$',l)]
        # Wide tables become labeled records to keep all prose comfortably readable.
        if len(rows[0])>3:
            for row in rows[1:]:
                para(row[0],'Heading 3')
                for label,val in zip(rows[0][1:],row[1:]):para('**'+label+' :** '+val)
        else:
            t=doc.add_table(rows=1,cols=len(rows[0]));t.style='Table Grid';t.autofit=False
            widths=([0.7,2.2,3.6] if rows[0][0]=='Réf.' else [1.35,2.25,2.9])[:len(rows[0])]
            for c,w in zip(t.columns,widths):c.width=Inches(w)
            for j,row in enumerate(rows):
                cells=t.rows[0].cells if j==0 else t.add_row().cells
                for c,txt in zip(cells,row):
                    c.text=txt
                    for p in c.paragraphs:
                        for r in p.runs:r.font.size=Pt(10);r.bold=j==0
                    if j==0:
                        shade=OxmlElement('w:shd');shade.set(qn('w:fill'),'E8EEF4');c._tc.get_or_add_tcPr().append(shade)
                trpr=t.rows[j]._tr.get_or_add_trPr();keep=OxmlElement('w:cantSplit');trpr.append(keep)
            repeat=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(repeat)
            doc.add_paragraph()
        if section:
            for row in rows[1:]:section['rows'].append([row[0],'\n'.join(f'{k} : {v}' for k,v in zip(rows[0][1:],row[1:]))])
    elif line.startswith('#'):
        n=len(line)-len(line.lstrip('#'));title=line[n:].strip()
        doc.add_heading(clean(title),0 if n==1 else min(n-1,3))
        if section and n>2:section['rows'].append([clean(title),''])
    else:
        p=para(re.sub(r'^(- |\d+\. )','',line),'List Bullet' if line.startswith('- ') else None)
        if section:section['rows'].append(['Texte',clean(line)])
footer=sec.footer.paragraphs[0];footer.alignment=1
fld=OxmlElement('w:fldSimple');fld.set(qn('w:instr'),'PAGE');footer._p.append(fld)
doc.core_properties.title='Lab vivant TVC22 — Rétro-ingénierie Scrum et user stories'
doc.save(out/'Retro_ingenierie_Scrum_Lab_vivant.docx')
stories=[];lot=''
for part in re.split(r'(?=^### |^#### US)',raw,flags=re.M):
    if part.startswith('### '):lot=part.splitlines()[0][4:].split(' — ')[0]
    if not part.startswith('#### US'):continue
    title=part.splitlines()[0][5:];identifier,title=title.split(' — ',1)
    fields={clean(k).rstrip(' :'):clean(v) for k,v in re.findall(r'^- \*\*(.*?)\*\*\s*(.*)$',part,re.M)}
    state=fields.get('État / preuves','')
    stories.append({'id':identifier,'lot':lot,'title':title,'story':clean(re.search(r'^\*\*(En tant qu.*?)\*\*',part,re.M).group(1)),
      'state':state[:1],'fields':fields})
assert len(stories)==31
(out/'_work/data.json').write_text(json.dumps({'sections':sections,'stories':stories},ensure_ascii=False),encoding='utf-8')
print('Word et données : 31 stories,',len(sections),'sections')

