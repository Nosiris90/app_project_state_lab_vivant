from pathlib import Path
import json, re
from xml.sax.saxutils import escape
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

OUT=Path(__file__).resolve().parent; ROOT=OUT.parent.parent; WORK=OUT/'_work'; WORK.mkdir(exist_ok=True)
rows=[]
def group(prefix,layer,file,lot,items,status='Réussite rapportée par lot',evidence='R1'):
    raw=(ROOT/file).read_text(encoding='utf-8').splitlines()
    for i,(title,expected,kind,needle) in enumerate(items,1):
        line=next((n for n,t in enumerate(raw,1) if needle in t),1)
        rows.append(dict(id=f'{prefix}{i:02}',layer=layer,lot=lot,title=title,expected=expected,kind=kind,
          tool='Node Test Runner, assert, Supertest' if layer=='Backend' else 'Vitest, Testing Library, user-event, jsdom',
          env='Modèle ou SQL simulé ; fonctions réelles' if layer=='Backend' else 'DOM jsdom ; fetch simulé ou données de démonstration',
          status=status,evidence=evidence,source=f'{file}:{line}',newrun='Non relancé'))
old=[]
for state in ['en_cours','termine']:
    old.append((f'Lecture du statut {state}','HTTP 200, liste attendue, filtre transmis et contrat à quatre champs.','Route HTTP simulée','HTTP 200 ${status}'))
old.append(('Liste vide','HTTP 200 avec projects vide.','Route HTTP simulée','HTTP 200 vide'))
for value in ['absent','vide','inconnu','répété identique','répété différent','tableau','majuscules','tentative SQL']:
    old.append((f'Statut invalide : {value}','HTTP 400, message présent, aucun appel au modèle.','Validation HTTP','HTTP 400 sans appel'))
old += [
('Panne du modèle','HTTP 503, message public sans détails techniques.','Erreur HTTP','HTTP 503 — panne'),
('Base non configurée','HTTP 503 sans connexion à MySQL.','Configuration','HTTP 503 — configuration'),
('Contrat du modèle SQL','SELECT paramétré, tri, quatre champs et identifiant numérique.','Unitaire modèle','modèle : SELECT'),
('Identifiant hors précision JS','Rejet d’un identifiant supérieur à la précision sûre de JavaScript.','Unitaire modèle','modèle : refuse'),
('Catalogue historique en lecture seule','POST /api/projects renvoie 404 dans l’ancienne application.','Route historique','aucune route'),
('Reclassement, vide et reprise','Changement simulé de statut, liste vide, panne puis reprise, cache désactivé.','Route HTTP simulée','reclassement, vide')]
group('BH','Backend','project_state_backend/test/projects.test.js','Historique inclus dans 23',old)
group('BG','Backend','project_state_backend/test/management.test.js','Gestion incluse dans 23',[
('Validation du projet','Rejet des dates, statuts, budgets, URL et types invalides ; Terminé impose 100 %.','Unitaire métier','validation des dates'),
('Hachage du mot de passe','Le mot de passe correct est accepté et un incorrect refusé.','Unitaire authentification','hachage salé'),
('Écriture non autorisée','403 sans en-tête attendu, 401 sans session ; aucun accès DB.','Accès HTTP','écriture anonyme'),
('Budget privé et publication','Budget masqué, créateur absent et filtre published=1 dans la requête.','Confidentialité HTTP','budget privé masqué'),
('Panne de base','503 et absence du détail secret dans la réponse.','Erreur HTTP','panne DB'),
('Création authentifiée','201, identifiant renvoyé et valeurs passées comme paramètres SQL.','Route HTTP simulée','création authentifiée')])
group('BC','Backend','project_state_backend/test/accounts.test.js','Ajout comptes et images',[
('Accès aux comptes et images','401 pour un visiteur anonyme sur les écritures protégées.','Accès HTTP','comptes et images interdits'),
('Création du compte','201, nom/courriel normalisés, hachage vérifié, données invalides et doublon refusés.','Route HTTP simulée','création de compte'),
('Changement de mot de passe','Ancien secret requis, nouveau hachage, suppression des sessions et cookie expiré.','Authentification HTTP','changement :'),
('Téléversement et lecture','PNG stocké dans un dossier temporaire, lecture privée, SVG et plus de 5 Mo refusés.','HTTP et disque réel','image : stockage')],evidence='R2, section Images et gestion des comptes (27 backend)')
group('BK','Backend','project_state_backend/test/categories.test.js','Ajout catégories et profil',[
('Accès aux catégories','401 sans connexion.','Accès HTTP','catégories : accès'),
('Création et renommage','Libellé vide refusé, nom normalisé et requêtes paramétrées.','Route HTTP simulée','création et renommage'),
('Doublon et catégorie utilisée','409 et message explicite pour les deux refus simulés.','Intégrité simulée','doublon et catégorie'),
('Modification du profil','Mot de passe requis et seul le compte connecté est modifié, même si un autre id est envoyé.','Accès HTTP','profil :')],evidence='R2, section Catégories et profil (31 backend)')
group('FR','Frontend','project_state_frontend/src/projectsSlice.test.ts','Historique inclus dans 18',[
('Chargement, succès, filtre et tri','Les transitions et le sélecteur produisent les projets attendus.','Unitaire Redux','initial →'),
('Échec puis reprise','La reprise efface l’erreur de la catégorie concernée.','Unitaire Redux','échec puis'),
('Réponse ancienne ignorée','Un ancien succès ou échec ne remplace pas la réponse récente.','Unitaire Redux','ignore succès'),
('Sélection préservée','La réponse d’une autre catégorie ne change pas la sélection.','Unitaire Redux','une réponse')])
group('FH','Frontend','project_state_frontend/src/App.test.tsx','Historique inclus dans 18',[
('Catalogue démo','Affichage des actifs, sélection perceptible et aucun appel réseau.','Composant','TR01'),
('Chargement puis succès HTTP','Message de chargement puis projet reçu via fetch simulé.','Intégration UI/Redux','TI01'),
('Liste vide','Message de liste vide distinct d’une alerte d’erreur.','Composant','TI02'),
('503 puis réessai','Erreur visible, aucun repli fictif et reprise après clic.','Interaction','TI03'),
('Erreur réseau','Alerte sans afficher les projets fictifs.','Erreur simulée',"it.each(['network'"),
('Réponse au contrat invalide','Alerte si les données reçues ne respectent pas le contrat attendu.','Erreur simulée',"it.each(['network'"),
('Navigation clavier','Tab et Entrée sélectionnent Terminés, puis retour aux actifs.','Interaction clavier','navigation au clavier'),
('Actualisation et focus','Liste vide correcte et focus conservé sur Actualiser.','Interaction','catégorie terminée'),
('Bascules rapides','La réponse récente reste affichée malgré les réponses tardives.','Concurrence UI','deux bascules'),
('Mauvais statut reçu','Le contrat incohérent produit une alerte.','Validation UI',"it.each(['mauvais statut'"),
('Identifiant dupliqué','Le contrat incohérent produit une alerte.','Validation UI',"it.each(['mauvais statut'")])
group('FG','Frontend','project_state_frontend/src/ManagementApp.test.tsx','Gestion incluse dans 18',[
('Recherche sans résultat','Le projet apparaît puis une recherche sans correspondance affiche Aucun projet trouvé.','Interaction','catalogue : recherche'),
('Panne API','L’erreur 503 est visible sans remplacement par des données fictives.','Erreur simulée','panne API'),
('Accès anonyme à l’administration','Formulaire de connexion présent, lien Nouveau projet absent.','Composant','administration anonyme')])
group('FC','Frontend','project_state_frontend/src/Accounts.test.tsx','Ajout comptes et images',[
('Création administrateur','POST attendu et confirmation de création affichée.','Interaction','création administrateur'),
('Confirmation du mot de passe','Confirmation différente refusée, puis rappel de reconnexion après succès simulé.','Interaction','changement :'),
('Image locale','URL reçue transmise au composant parent et état occupé réinitialisé.','Interaction','image locale'),
('Échec réseau du téléversement','Message français et champ de fichier réactivé pour réessayer.','Erreur simulée','échec réseau'),
('Session expirée','Un HTTP 401 affiche une demande de reconnexion.','Erreur simulée','session expirée')],status='Présent ; réussite individuelle non attestée',evidence='Code actuel ; R2 mentionne des scénarios ajoutés, sans bilan frontend complet')
group('FK','Frontend','project_state_frontend/src/Categories.test.tsx','Ajout catégories et profil',[
('Liste dynamique des catégories','Options reçues du serveur simulé et changement transmis au parent.','Composant','liste des catégories'),
('Création et suppression protégée','POST de création confirmé, suppression désactivée pour une catégorie utilisée.','Interaction','création de catégorie'),
('Mise à jour du profil','Le parent reçoit le profil modifié et le champ mot de passe est vidé.','Interaction','profil :')],status='Présent ; réussite individuelle non attestée',evidence='Code actuel ; aucun bilan frontend complet retrouvé dans R2')
checks=[
['V01','Intégration MySQL historique','Node Test Runner, Supertest, mysql2','GET comparés aux SELECT pour les deux statuts et leur ordre.','Réussite rapportée, 24 novembre','Base réelle, lecture seule ; ancien catalogue.','R4 ; project_state_backend/test/integration/mysql.integration.js'],
['V02','Navigateur historique : démo et API simulée','Playwright, Edge','4 cas : démo/clavier et vide/panne/reprise à 375 et 1440 px.','Réussite rapportée, 24 novembre','Navigateur réel ; API simulée pour 2 cas.','R3 ; browser-tests/layout.spec.ts et api.spec.ts'],
['V03','Navigateur historique : API réelle','Playwright, Edge, MySQL','2 cas à 375 et 1440 px ; contenu rendu comparé aux réponses HTTP.','Réussite rapportée, 24 novembre','Ancien catalogue ; lecture sans mutation.','R3 ; browser-tests/live.spec.ts'],
['V04','Parcours API de gestion','Supertest, mysql2, MariaDB XAMPP','Connexion, création, brouillon, publication, budget privé/public, étapes, 100 %, cascade et déconnexion.','Réussite rapportée, 7 décembre','Serveur isolé au port 33316 ; import et écritures de test.','R1 ; project_state_backend/scripts/verify-isolated.mjs'],
['V05','Parcours navigateur de gestion','Playwright, Edge','Recherche, fiche, connexion, création, étape, statut, suppression et déconnexion.','Réussite rapportée, 7 décembre','API et base réelles isolées ; aucun débordement à 390 px ni erreur JS observée.','R1 ; project_state_frontend/scripts/verify-management.mjs'],
['V06','Téléversement et favicon','Playwright, Edge, Vite, Express','PNG du disque au serveur, aperçu chargé et favicon HTTP 200.','Réussite rapportée dans le journal','Disque et navigateur réels ; authentification et SQL simulés.','R2 ; project_state_frontend/scripts/verify-image-upload.mjs'],
['V07','Contraintes des catégories','Node assert, mysql2, MySQL','Renommage en cascade, suppression utilisée refusée et suppression après réaffectation.','Réussite rapportée dans le journal','Données de test annulées par ROLLBACK ; migration préalable et séquences non annulées.','R2 ; project_state_backend/scripts/verify-categories.mjs'],
['Q01','Analyse statique backend','Oxlint','Aucun avertissement au contrôle final initial.','Réussite rapportée, 7 décembre','Contrôle de code, exclu des 23 tests.','R1 ; project_state_backend/package.json'],
['Q02','Analyse statique frontend','Oxlint','Aucun avertissement au contrôle final initial.','Réussite rapportée, 7 décembre','Contrôle de code, exclu des 18 tests.','R1 ; project_state_frontend/package.json'],
['Q03','Compilation frontend','TypeScript et Vite','Vérification des types et production du bundle.','Réussite rapportée, 7 décembre','Compilation, distincte d’un test fonctionnel.','R1 ; project_state_frontend/package.json']]
refs=[['R1','Livraison du 7 décembre','rapports/IMPLEMENTATION_2026-12-07.md, Vérifications réalisées'],['R2','Journal des évolutions','rapports/JOURNAL_TRAVAIL_2026-11-24.md, ajouts Images/comptes, Failed to fetch, Catégories/profil'],['R3','Recette frontend S3','rapports/S3-FE.md, Validation'],['R4','Recette backend S3','rapports/S3-BE.md, Résultats et critères'],['R5','Guide actuel','README.md, Vérifications et limites'],['R6','Recette métier','rapports/RECETTE_S3.md, décisions en attente']]
data={'rows':rows,'checks':checks,'refs':refs}
(WORK/'data.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
assert len(rows)==57 and sum(r['layer']=='Backend' for r in rows)==31

# Both report formats use the same authored content and tables.
doc=Document();sec=doc.sections[0];sec.page_width=Inches(8.5);sec.page_height=Inches(11)
sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
for n,sz in [('Normal',12),('Title',18),('Heading 1',15),('Heading 2',13),('Caption',10)]:
 st=doc.styles[n];st.font.name='Times New Roman';st.font.size=Pt(sz);st.font.color.rgb=RGBColor(0,0,0);st.paragraph_format.line_spacing=1.1;st.paragraph_format.space_after=Pt(6)
 for e in st.element.xpath('.//w:rFonts'):
  for a in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:e.attrib.pop(qn('w:'+a),None)
for b in doc.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
sec.header.paragraphs[0].text='LAB VIVANT TVC22 - RAPPORT DES TESTS'
sec.header.paragraphs[0].style='Caption';f=sec.footer.paragraphs[0];f.alignment=1
field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE');f._p.append(field)
doc.core_properties.title='Lab vivant TVC22 - Rapport des tests effectués';doc.core_properties.author='Équipe du projet Lab vivant TVC22'
pdfmetrics.registerFont(TTFont('TimesLocal','C:/Windows/Fonts/times.ttf'));pdfmetrics.registerFont(TTFont('TimesLocalBold','C:/Windows/Fonts/timesbd.ttf'))
styles={k:ParagraphStyle(k,fontName='TimesLocalBold' if k in ['Title','Heading 1','Heading 2'] else 'TimesLocal',fontSize=z,leading=z*1.1,spaceAfter=6) for k,z in [('Normal',12),('Title',18),('Heading 1',15),('Heading 2',13),('Caption',10),('Cell',10)]}
story=[]
def para(t,style='Normal'):
 doc.add_paragraph(t,style);story.append(Paragraph(escape(t).replace('\n','<br/>'),styles[style]))
def page(title):
 doc.add_page_break();story.append(PageBreak());para(title,'Heading 1')
def table(headers,values,widths):
 t=doc.add_table(rows=1,cols=len(headers));t.autofit=False
 for c,w in zip(t.columns,widths):c.width=Inches(w)
 for c,v in zip(t.rows[0].cells,headers):c.text=str(v)
 repeat=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(repeat)
 for row in values:
  for c,v in zip(t.add_row().cells,row):c.text=str(v)
 for i,r in enumerate(t.rows):
  r._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
  for j,c in enumerate(r.cells):
   c.width=Inches(widths[j]);pr=c._tc.get_or_add_tcPr()
   sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'E8E8E8' if i==0 else 'FFFFFF');pr.append(sh)
   bd=OxmlElement('w:tcBorders')
   for side in ['top','left','bottom','right']:
    e=OxmlElement('w:'+side);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'D9D9D9');bd.append(e)
   pr.append(bd)
   for p in c.paragraphs:
    p.paragraph_format.space_after=Pt(3);p.paragraph_format.line_spacing=1
    for rr in p.runs:rr.font.size=Pt(10);rr.bold=i==0
 cells=[[Paragraph(escape(str(x)),styles['Cell']) for x in row] for row in [headers,*values]]
 pt=Table(cells,colWidths=[w*72 for w in widths],repeatRows=1,hAlign='LEFT')
 pt.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#E8E8E8')),('GRID',(0,0),(-1,-1),.3,colors.HexColor('#D9D9D9')),('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)]));story.extend([pt,Spacer(1,8)])
def testtable(selected):table(['ID','Scénario','Résultat attendu'],[[r['id'],r['title'],r['expected']] for r in selected],[.55,2.15,3.8])

para('Rapport des tests effectués','Title');para('Lab vivant TVC22\nÉtat documentaire au 8 décembre 2026')
para('1. Résultats et périmètre','Heading 1')
para('Le rapport de livraison du 7 décembre indique 23 tests backend et 18 tests frontend réussis. Le journal rapporte ensuite 27, puis 31 tests backend réussis. Ces nombres décrivent des états successifs et ne s’additionnent pas. [R1, R2]')
table(['Périmètre','Nombre','Interprétation'],[['Backend initial',23,'17 historiques + 6 de gestion, réussite rapportée.'],['Frontend initial',18,'15 historiques + 3 de gestion, réussite rapportée.'],['Backend après ajouts',31,'23 initiaux + 4 comptes/images + 4 catégories/profil.'],['Frontend présent dans le code',26,'18 initiaux + 8 ajouts ; pas de bilan de réussite complet attesté.']],[2.1,.65,3.75])
para('Ce document constitue une reconstitution à partir des rapports et du code. Aucun test applicatif n’a été relancé pour cette rédaction. Une réussite rapportée par lot ne remplace pas un journal brut d’exécution daté pour chaque cas. Les identifiants BH, BG, BC, BK, FR, FH, FG, FC et FK sont créés pour ce rapport.')
para('Les 57 cas inventoriés correspondent aux suites unitaires et HTTP/DOM actuelles : 31 backend et 26 frontend. Les contrôles navigateur, MySQL, lint et compilation sont présentés séparément. Le nombre de cas ne mesure ni le nombre d’assertions ni la couverture du code.')
para('2. Outils et types de tests','Heading 1')
table(['Outil','Utilisation'],[['Node Test Runner et assert','Exécuter les tests JavaScript et comparer le résultat obtenu au résultat attendu.'],['Supertest','Appeler les routes Express et vérifier statuts HTTP, réponses et cookies.'],['Vitest et Testing Library','Tester Redux, le rendu React et les interactions dans jsdom.'],['Playwright et Edge','Exécuter des parcours dans un navigateur réel.'],['mysql2 et MariaDB/MySQL','Vérifier les lectures, écritures et contraintes sur une base réelle.']],[2.2,4.3])

page('3. Backend historique : 17 cas')
para('BH01 à BH17 : réussite rapportée dans les 23 tests initiaux, avec un succès antérieur des 17 cas documenté au S3. Modèle ou pool SQL simulé, sauf logique de configuration sans connexion. [R1, R4]')
testtable(rows[:17]);para('Source des scénarios : project_state_backend/test/projects.test.js. BH16 concerne l’ancienne application de lecture seule et ne signifie pas que l’administration actuelle interdit la création.','Caption')

page('4. Backend de gestion : 6 cas')
para('BG01 à BG06 complètent les 17 cas historiques pour former les 23 tests initiaux. La suite utilise Node Test Runner, assert et Supertest. Le pool SQL est simulé. [R1]')
testtable(rows[17:23]);para('Source : project_state_backend/test/management.test.js.','Caption')
para('Exemple expliqué : création authentifiée','Heading 2')
para('Préparer : fournir une application avec un pool simulé qui reconnaît la session et renvoie un identifiant d’insertion. Agir : envoyer un POST contenant un titre avec apostrophe. Vérifier : obtenir HTTP 201, l’identifiant attendu et une requête contenant des paramètres plutôt qu’une concaténation du titre.')
para('Ce test établit la construction paramétrée de la requête dans le scénario observé. Il ne constitue pas un audit de sécurité complet et ne prouve pas à lui seul une insertion dans MySQL.')
para('Exemple expliqué : confidentialité du budget','Heading 2')
para('Le pool simulé renvoie un projet publié dont le budget est privé. Le test vérifie le filtre published=1 dans la requête et l’absence d’exposition du budget et du créateur dans la réponse publique. Le filtrage réel de lignes non publiées est vérifié séparément par le parcours API sur base isolée.')

page('5. Backend après livraison : 8 cas ajoutés')
para('BC01 à BC04 portent le total à 27 dans l’entrée Images et gestion des comptes. BK01 à BK04 portent ensuite le total à 31 dans l’entrée Catégories et profil. Les succès sont rapportés par lot dans le journal. [R2]')
testtable(rows[23:31]);para('Sources : project_state_backend/test/accounts.test.js et test/categories.test.js. SQL et authentification de session simulés ; hachage réel et écriture d’image réelle dans un dossier temporaire pour BC04.','Caption')
para('Limites de ces scénarios','Heading 2')
para('Les erreurs de doublon et de clé étrangère sont injectées dans ces tests HTTP. Le contrôle des contraintes exécutées par MySQL relève de V07. BC04 vérifie un PNG valide et le refus d’un SVG ; sa réussite ne prouve pas un test exhaustif de tous les formats d’image autorisés.')

page('6. Frontend historique : 15 cas')
para('FR01 à FR04 testent Redux ; FH01 à FH11 testent l’ancien catalogue React et ses interactions. Vitest exécute ces cas dans jsdom. Les appels fetch sont simulés ou absents en mode démo. Réussite rapportée au S3 et incluse dans les 18 tests initiaux. [R1, R3]')
testtable(rows[31:46]);para('Sources : project_state_frontend/src/projectsSlice.test.ts et App.test.tsx. Les cas paramétrés it.each comptent séparément. La validation clavier dans jsdom ne remplace pas une recette d’accessibilité complète dans le navigateur.','Caption')

page('7. Frontend actif et ajouts : 11 cas')
para('FG01 à FG03 sont les trois ajouts inclus dans les 18 réussites initiales. FC01 à FC05 et FK01 à FK03 existent dans le code actuel, mais aucune réussite individuelle ou campagne frontend complète de 26 cas n’est attestée dans les rapports consultés. [R1, R2]')
testtable(rows[46:]);para('Sources : project_state_frontend/src/ManagementApp.test.tsx, Accounts.test.tsx et Categories.test.tsx. Les requêtes réseau sont simulées.','Caption')
para('Exemple expliqué : panne API','Heading 2')
para('Le test remplace fetch par une réponse HTTP 503, rend ManagementApp et attend une alerte contenant le message serveur. Il vérifie également que le projet fictif manioc n’apparaît pas. Il couvre le comportement de l’interface en erreur, pas la disponibilité d’un serveur réel.')

page('8. Parcours réels et contrôles complémentaires')
para('Ces contrôles sont distincts des nombres 23 et 18. V02 regroupe quatre tests navigateur et V03 en regroupe deux. Les autres lignes décrivent des parcours ou commandes, sans les convertir artificiellement en nombre de tests unitaires.')
table(['ID','Contrôle','Résultat rapporté et portée'],[[x[0],x[1],x[4]+'. '+x[5]] for x in checks],[.55,2.1,3.85])
para('Sources : R1 à R4. Les noms de scripts et les scénarios détaillés figurent dans l’onglet « Parcours » du classeur Excel. Les captures du dossier rapports corroborent l’apparence de certains écrans, mais ne prouvent pas toutes les assertions.','Caption')

page('9. Reproduire les suites et interpréter les résultats')
para('Commandes à lancer depuis les dossiers indiqués','Heading 2')
table(['Dossier','Commande'],[['project_state_backend','node --test --test-isolation=none test/*.test.js'],['project_state_backend','npm.cmd run lint'],['project_state_frontend','npm.cmd run test:run -- --pool=threads'],['project_state_frontend','npm.cmd run lint'],['project_state_frontend','npm.cmd run build']],[2.05,4.45])
para('Ces commandes exécutent les fichiers présents aujourd’hui : elles ne rejouent pas une version figée du 7 décembre. Node sans isolation et les threads Vitest répondent aux restrictions Windows rapportées. Pour conserver les preuves, enregistrer la sortie, la date, la référence du code et les versions de Node/npm. [R1, R5]')
para('Précautions propres aux parcours réels','Heading 2')
para('verify-isolated.mjs importe le schéma, les exemples et un compte de vérification sur le serveur dédié au port 33316. verify-management.mjs crée et supprime des données de démonstration. Ne pas les diriger vers une base de travail. Les anciens tests navigateur ciblent l’ancien catalogue : leurs sélecteurs et leur configuration doivent être réévalués avant une nouvelle campagne.')
para('verify-categories.mjs appelle une migration avant d’ouvrir sa transaction. Le ROLLBACK annule les lignes de test, mais pas une migration déjà appliquée ni nécessairement les numéros auto-incrémentés. Le test MySQL historique est opt-in avec RUN_MYSQL_INTEGRATION=1 et attend des données préparées.')
para('Limites et validations restantes','Heading 2')
para('Aucun rapport de couverture chiffrée, test de charge, audit Lighthouse/Axe complet ou certification d’accessibilité n’est établi par ces résultats. La reprise par le webmaster, la validation des contenus par TVC22 et le retest du parcours création/modification restent à confirmer. Aucun test de production n’est attesté. [R5, R6]')
para('Les vérifications de génération des fichiers Word, PDF et Excel sont des contrôles documentaires. Elles ne sont pas comptées comme tests de l’application.')

page('10. Traçabilité des résultats')
table(['Réf.','Source et emplacement'],[[x[0],x[1]+' : '+x[2]] for x in refs],[.55,5.95])
para('Le classeur Excel contient une ligne par cas automatisé, avec son identifiant, sa famille, son lot, le résultat attendu, le niveau de preuve et le fichier source avec numéro de ligne. Les numéros de ligne désignent l’état inspecté le 8 décembre et peuvent changer lors de modifications ultérieures.')
para('Lecture des statuts','Heading 2')
table(['Statut','Signification'],[['Réussite rapportée par lot','Un rapport annonce le succès de la suite correspondante. Le détail est reconstitué à partir du code, sans journal individuel joint.'],['Présent ; réussite individuelle non attestée','Le scénario existe dans le code inspecté. Aucun succès précis n’est ajouté sans preuve.'],['Non relancé','Aucune nouvelle exécution applicative pendant cette tâche documentaire.']],[2.6,3.9])
para('Formulation proposée pour l’oral','Heading 2')
para('« Le rapport de livraison indique 23 tests backend avec Node Test Runner et Supertest, et 18 tests frontend avec Vitest et React Testing Library. Ils couvrent la logique, les routes et les interactions, souvent avec des dépendances simulées. Des parcours MySQL et Playwright/Edge complètent ces résultats. Les évolutions ultérieures sont distinguées et la réussite de tous les tests actuels reste à confirmer par une nouvelle campagne. »')

doc.save(OUT/'Rapport_tests_Lab_vivant_TVC22.docx')
def footer(c,d):
 c.setFont('TimesLocal',9);c.drawString(72,756,'LAB VIVANT TVC22 - RAPPORT DES TESTS');c.drawCentredString(306,36,str(d.page))
SimpleDocTemplate(str(OUT/'Rapport_tests_Lab_vivant_TVC22.pdf'),pagesize=(612,792),rightMargin=72,leftMargin=72,topMargin=72,bottomMargin=60,title='Rapport des tests - Lab vivant TVC22',author='Équipe du projet').build(story,onFirstPage=footer,onLaterPages=footer)
print(json.dumps({'cas':len(rows),'backend':31,'frontend':26,'controles':len(checks)},ensure_ascii=False))
