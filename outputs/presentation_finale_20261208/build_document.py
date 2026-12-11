from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent.parent
doc = Document()
s = doc.sections[0]
s.page_width = Inches(8.5); s.page_height = Inches(11)
s.top_margin = s.bottom_margin = s.left_margin = s.right_margin = Inches(1)
for name, size in [('Normal',12),('Title',19),('Heading 1',15),('Heading 2',13),('Caption',10)]:
    st = doc.styles[name]; st.font.name='Times New Roman'; st.font.size=Pt(size); st.font.color.rgb=RGBColor(0,0,0)
    st.paragraph_format.space_after=Pt(6); st.paragraph_format.line_spacing=1.1
    if name.startswith('Heading'): st.paragraph_format.space_before=Pt(12)
    for fonts in st.element.xpath('.//w:rFonts'):
        for a in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:
            fonts.attrib.pop(qn('w:'+a),None)
for border in doc.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'): border.set(qn('w:val'),'nil')
doc.core_properties.title='Lab vivant TVC22 — Présentation du projet final'
doc.core_properties.subject='Projet universitaire : conception, démonstration et bilan technique'
doc.core_properties.author='Équipe du projet Lab vivant TVC22'
head=s.header.paragraphs[0]; head.text='LAB VIVANT TVC22 — PROJET FINAL'; head.style='Caption'
foot=s.footer.paragraphs[0]; foot.alignment=2
field=OxmlElement('w:fldSimple'); field.set(qn('w:instr'),'PAGE'); foot._p.append(field)
def p(t,style=None): return doc.add_paragraph(t,style)
def h(t): doc.add_heading(t,2)
def page(t): doc.add_page_break(); doc.add_heading(t,1)
def table(headers, rows, widths):
    t=doc.add_table(rows=1, cols=len(headers)); t.autofit=False
    for c,w in zip(t.columns,widths): c.width=Inches(w)
    for c,v in zip(t.rows[0].cells,headers): c.text=v
    rep=OxmlElement('w:tblHeader'); t.rows[0]._tr.get_or_add_trPr().append(rep)
    for row in rows:
        for c,v in zip(t.add_row().cells,row): c.text=v
    for i,row in enumerate(t.rows):
        for j,c in enumerate(row.cells):
            c.width=Inches(widths[j])
            pr=c._tc.get_or_add_tcPr(); shade=OxmlElement('w:shd'); shade.set(qn('w:fill'),'E8E8E8' if i==0 else 'FFFFFF'); pr.append(shade)
            borders=OxmlElement('w:tcBorders')
            for side in ['top','left','bottom','right']:
                e=OxmlElement('w:'+side); e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'D9D9D9');borders.append(e)
            pr.append(borders)
            for par in c.paragraphs:
                par.paragraph_format.space_after=Pt(5)
                for r in par.runs: r.font.size=Pt(11); r.bold=(i==0)
    return t

p('Lab vivant TVC22', 'Title')
p('Présentation du projet final', 'Subtitle')
p('Application web de présentation et de gestion des projets\nDocument de soutien à la présentation orale\n8 décembre 2026')
doc.add_heading('1. Le besoin et la solution',1)
p('Le Lab vivant TVC22 a besoin de rendre ses initiatives compréhensibles pour ses visiteurs et partenaires, tout en permettant à son équipe de maintenir les informations à jour. Le projet répond à ce besoin par une application web qui réunit un catalogue public et un espace de gestion réservé aux administrateurs. [S1, S2]')
p('Un visiteur peut découvrir les projets, rechercher une initiative et consulter son déroulement. L’équipe peut créer une fiche, préparer son contenu en brouillon, publier les informations choisies et suivre les étapes du projet. La valeur recherchée est une meilleure visibilité des activités et une plus grande autonomie éditoriale ; aucun gain chiffré ni impact communautaire mesuré n’est revendiqué.')
h('Les utilisateurs et la valeur attendue')
table(['Utilisateur','Besoin auquel répond l’application'],[
('Visiteur ou partenaire potentiel','Repérer les initiatives, comprendre leurs objectifs et consulter leurs résultats.'),
('Équipe administratrice','Actualiser les fiches, les images, les catégories et les étapes sans modifier le code.'),
('Responsable éditorial et technique','Choisir les informations publiques et disposer d’une installation documentée.')],[2,4.5])
h('Le périmètre livré')
p('Le catalogue propose les statuts À venir, En cours et Terminé. Les fiches regroupent résumé, description, objectifs, équipe, client, lieu, dates, résultats et avancement. L’administration comprend aussi les comptes et le profil personnel. Le budget est facultatif, exprimé en dollars canadiens et privé par défaut.')
p('La version décrite est locale. L’hébergement public, la facturation, un espace client privé et l’affectation de tâches individuelles ne font pas partie de la livraison attestée. Les exemples manioc, patate et banane sont fictifs. [S1]')

page('2. Une démarche progressive et centrée sur l’usage')
p('La réalisation est passée d’un catalogue en lecture seule à un outil de gestion. La documentation Scrum relie les besoins à 31 user stories, avec critères d’acceptation, tâches, preuves et réserves. Elle distingue trois sprints historiques de quatre regroupements rétrospectifs des évolutions ultérieures. Ces derniers ne constituent pas des sprints formellement planifiés. [S2]')
table(['Étape','Contribution au produit'],[
('S1 — Première consultation','Présenter les projets et une première API de lecture.'),
('S2 — Catalogue et navigation','Consulter les réalisations, gérer les états vide/erreur et améliorer les usages mobile et clavier.'),
('S3 — Recette et reprise','Documenter l’installation, les vérifications et les conditions de remise.'),
('Évolutions R4 à R7','Ajouter administration, publication, étapes, images, comptes, catégories et clarification de la création.')],[2.1,4.4])
h('Exemples de besoins exprimés en user stories')
p('« En tant que visiteur, je veux retrouver les projets terminés afin de comprendre les réalisations du Lab. » Le résultat attendu est une liste filtrée de projets publiés et terminés.')
p('« En tant qu’administrateur, je veux préparer une fiche en brouillon afin de la relire avant publication. » Une fiche non publiée doit rester absente du catalogue public.')
h('Un retour d’usage qui a conduit à une correction')
p('L’utilisateur a signalé avoir saisi plusieurs projets alors qu’une seule fiche était retrouvée. Le diagnostic probable était la réutilisation du formulaire de modification après une création. L’interface précise désormais le mode modification, affiche le numéro du projet et propose un bouton « Nouveau projet ». Une confirmation protège aussi les modifications non enregistrées. Le scénario initial n’est pas entièrement reconstituable, car il n’existe pas d’historique des versions. [S3]')
h('Ce que la démarche permet d’affirmer')
p('Les maquettes et le logo fournis ont guidé l’interface, et des retours d’usage ont entraîné des ajustements. En revanche, les pièces consultées ne prouvent pas une étude KANO, un Design Sprint complet ou une campagne formalisée de tests avec participants. Ces méthodes sont abordées dans le support de cours ; elles ne sont pas présentées ici comme des activités réalisées. [S4, S7]')

page('3. Démonstration : du brouillon au projet publié')
p('Scénario proposé : une membre de l’équipe prépare une initiative, puis un partenaire découvre la fiche publiée. Utiliser une base de démonstration dédiée et des données clairement fictives ; la gestion exige le mode API, MySQL et un compte administrateur. [S1]')
for t in [
'1. Ouvrir le catalogue et filtrer les projets « En cours ». Rechercher « manioc » et ouvrir sa fiche pour montrer objectifs, dates et avancement.',
'2. Se connecter à l’Espace équipe et choisir « Nouveau projet ». Saisir « Atelier de découverte — démonstration », un résumé, une catégorie et un budget fictif.',
'3. Enregistrer en brouillon. Vérifier depuis une fenêtre non connectée que la fiche est absente du catalogue et que son budget n’est pas exposé.',
'4. Ajouter une image et une étape, puis cocher « Publier dans le catalogue ». Revenir côté public et ouvrir la nouvelle fiche.',
'5. Modifier l’avancement et valider une étape. Expliquer que les étapes et le pourcentage sont distincts : hors statut Terminé, le pourcentage reste manuel.',
'6. Passer le projet à Terminé, puis vérifier son classement et son avancement à 100 %. Conclure sur l’autonomie obtenue par l’équipe.'
]: p(t)
h('Support visuel de secours')
pic=doc.add_picture(str(ROOT/'rapports/catalogue-desktop.png'),height=Inches(2.65)); pic._inline.docPr.set('descr','Capture historique du catalogue public et de ses projets fictifs.')
p('Catalogue public, capture du rapport de livraison du 7 décembre. Les captures complètes du catalogue, de la fiche et de l’administration restent disponibles dans le dossier rapports. Elles ne représentent pas nécessairement les derniers ajustements. [S4]', 'Caption')

page('4. Sous le capot : de l’écran aux données')
p('L’application sépare l’interface, les règles du serveur et le stockage. Ce découpage permet de faire évoluer les écrans tout en conservant les contrôles de publication et d’accès dans l’API. [S5, S6]')
table(['Couche','Rôle dans le projet'],[
('React et TypeScript','Afficher les écrans et typer les objets Project, Milestone et User. Vite prépare le serveur de développement et la compilation.'),
('Node.js et Express','Recevoir les requêtes HTTP, vérifier la session, valider les données et appliquer les règles métier.'),
('MySQL / MariaDB','Conserver les projets, étapes, catégories, utilisateurs et sessions ; protéger leurs relations.')],[1.75,4.75])
h('Le trajet d’une création')
p('Formulaire React → POST /api/admin/projects → contrôle de la session et validation → INSERT SQL paramétré → réponse JSON → affichage de la fiche enregistrée. La consultation publique utilise GET /api/projects ; le serveur limite les données aux projets publiés et masque le budget privé.')
h('Les relations de la base de données')
p('Un utilisateur peut avoir plusieurs sessions et être associé à plusieurs projets comme créateur. Un projet possède plusieurs étapes et référence une catégorie. Supprimer un projet supprime ses étapes. Renommer une catégorie met à jour les projets associés ; supprimer une catégorie utilisée est refusé. La table app_migrations assure le suivi des migrations. [S6]')
h('React, Redux et navigation : le choix réellement livré')
p('La version active est ManagementApp.tsx. Elle utilise surtout useState pour les données d’écran, les formulaires et la session, ainsi que useEffect pour les chargements. Le badge de statut illustre un composant recevant des props typées. Le Provider Redux et les anciens modules restent présents, mais il serait inexact d’attribuer toute la gestion actuelle à Redux.')
p('La navigation active repose sur le fragment de l’URL, par exemple #/admin, et sur l’événement hashchange. Elle n’utilise pas react-router-dom. Aucun custom hook métier dédié n’a été identifié dans les fichiers actifs inspectés. [S5]')
h('Protection des informations')
p('Les mots de passe sont hachés avec scrypt, les sessions utilisent des cookies HttpOnly d’une durée de huit heures et les requêtes SQL sont paramétrées. Les images PNG, JPEG et WebP sont limitées à 5 Mo. Tous les administrateurs disposent actuellement des mêmes droits. [S1, S5]')

page('5. Qualité : les preuves et leurs limites')
p('Les résultats ci-dessous proviennent des rapports du projet. Les tests n’ont pas été relancés pour rédiger cette présentation ; les nombres correspondent à des étapes documentées, pas à une nouvelle certification de la version actuelle.')
table(['Vérification documentée','Résultat et portée'],[
('Livraison initiale du 7 décembre','23 tests backend et 18 tests frontend réussis ; compilation TypeScript/Vite et lint réussis. [S4]'),
('Évolutions des comptes et catégories','Le journal rapporte ensuite 31 tests backend réussis et un contrôle MySQL des contraintes de catégories dans une transaction annulée. [S3]'),
('Parcours complet','Le rapport décrit connexion, création, publication, étapes, modification et suppression via API et navigateur Edge. [S4]'),
('Téléversement d’image','Parcours Edge vérifié avec fichier sauvegardé et aperçu, mais authentification et SQL simulés dans l’environnement isolé. [S3]')],[2,4.5])
h('Accessibilité et performance')
p('L’interface active contient une navigation nommée, un lien d’évitement, des boutons natifs et des annonces de statut ou d’erreur. Le rapport initial documente des captures à 1440 et 390 pixels, sans débordement horizontal sur mobile ni erreur JavaScript pendant le parcours observé. Cela ne constitue pas un audit complet d’accessibilité. [S4, S5]')
p('Aucun score Lighthouse, rapport Axe, comparatif avant/après de performance ou audit WCAG/AODA complet n’a été retrouvé dans les pièces consultées. Ces résultats restent à mesurer. Le support pédagogique suggère ces éléments ; il ne prouve pas leur réalisation dans ce projet. [S7]')
h('Un exemple de débogage')
p('Un échec de téléversement affichait « Failed to fetch ». La cause initiale n’a pas été reproduite. La correction a amélioré la lecture du fichier et distingué les erreurs de connexion, d’expiration de session et de taille. Des tests vérifient les messages et la possibilité de réessayer. Cette évolution améliore le diagnostic sans prétendre prouver la cause du premier incident. [S3]')
h('Les outils professionnels effectivement observés')
p('Le projet utilise Oxlint pour le lint. Aucun pipeline CI/CD ni fichier Docker n’a été identifié lors de l’examen du projet ; aucun déploiement Internet n’est attesté. On peut expliquer leur intérêt comme prolongement du travail, sans les présenter comme livrés. [S1, S5]')

page('6. Bilan, prochaines étapes et conclusion orale')
h('Les apprentissages que le projet permet d’illustrer')
p('Le projet montre comment traduire un besoin en parcours complet : afficher une information, la modifier dans une interface, la valider sur le serveur et la conserver en base. Il montre aussi que la qualité dépend de la compréhension de l’utilisateur : distinguer clairement création et modification est aussi important que réussir une requête SQL.')
p('Un autre apprentissage concerne les preuves. Une compilation réussie, un test avec base simulée et un parcours réel ne vérifient pas la même chose. Les rapports les distinguent pour éviter de présenter une fonctionnalité comme entièrement validée à partir d’un seul contrôle.')
h('Usage de l’assistance par IA')
p('Codex a assisté la production de code, de tests et de documentation. La compréhension des choix, la revue humaine et l’acceptation institutionnelle restent à la charge de l’équipe et des responsables concernés. À l’oral, chaque membre doit expliquer sa contribution réelle à partir de ses traces de travail, sans s’attribuer une réalisation non documentée. [S2]')
h('Les priorités proposées pour la suite')
for t in [
'1. Faire valider les contenus et les parcours par TVC22, puis consigner l’accord et les réserves ; la recette institutionnelle reste à formaliser.',
'2. Compléter la recette clavier des écrans d’administration, réaliser les audits d’accessibilité et de performance, puis mesurer les corrections.',
'3. Préparer l’hébergement HTTPS, un compte SQL dédié et les sauvegardes de la base et du dossier uploads ; vérifier la reprise sur l’environnement cible.',
'4. Étudier un historique des modifications, une restauration après suppression et un nettoyage contrôlé des images inutilisées.',
'5. Automatiser lint, tests et compilation dans une intégration continue ; envisager Docker si l’environnement de reprise le justifie.'
]: p(t)
h('Conclusion à prononcer')
p('« Notre application rend les projets du Lab vivant TVC22 plus faciles à découvrir et à maintenir. Elle relie un catalogue public à un espace de gestion, avec des règles de publication et de confidentialité. Le travail a aussi permis d’améliorer l’interface à partir de difficultés concrètes. La prochaine étape est de finaliser la validation avec l’organisme et de préparer une mise en service durable. »')

page('7. Préparation de l’oral et références')
h('Trame proposée pour dix minutes')
p('Besoin et utilisateurs : 1 min ; démarche et retour d’usage : 1 min 30 ; démonstration : 3 min ; architecture : 2 min ; qualité et limites : 1 min 30 ; conclusion : 1 min. Cette durée est une proposition de répétition, pas une durée imposée par le support. Répartir les interventions selon les contributions réelles de l’équipe.')
h('Questions à préparer')
table(['Question possible','Point à expliquer'],[
('Pourquoi séparer statut et publication ?','Un projet terminé peut rester privé tant que son contenu n’est pas validé.'),
('Pourquoi une base relationnelle ?','Projets, étapes et catégories ont des relations dont la cohérence doit être protégée.'),
('Pourquoi conserver le budget privé ?','La visibilité publique relève d’un choix explicite de l’équipe.'),
('Comment prouver que cela fonctionne ?','Montrer un test ciblé et un parcours réel, puis préciser leurs limites.'),
('Que reste-t-il avant la production ?','Validation métier, audits, hébergement, sauvegardes et vérification de reprise.')],[2.6,3.9])
h('Références utilisées')
for t in [
'[S1] README.md, sections Fonctionnalités, Installation, Mise en production et Gestion des catégories et du profil.',
'[S2] rapports/RETRO_INGENIERIE_SCRUM_USER_STORIES.md, sections 1 à 4 : méthode, acteurs, sprints et user stories.',
'[S3] rapports/JOURNAL_TRAVAIL_2026-11-24.md, ajouts du 7 décembre : images, comptes, catégories, profil et confusion création/modification. Le nom du fichier conserve sa date initiale.',
'[S4] rapports/IMPLEMENTATION_2026-12-07.md, vérifications et captures de la livraison initiale. Ses limites historiques sont à lire avec les évolutions de S3.',
'[S5] Code actif : frontend/src/ManagementApp.tsx, managementApi.ts et main.tsx ; backend/src/server.js, management.js, accounts.js et categories.js ; package.json des deux applications. Les dossiers frontend et backend portent le préfixe project_state_.',
'[S6] database/01-schema.sql et project_state_backend/src/categories.js : schéma relationnel et migration.',
'[S7] Révision du trimestre et préparation aux évaluations finales.pptx, diapositives 5 à 14 et 18 à 23 : thèmes du cours, structure de présentation et préparation de la démo.'
]:
    q=p(t); q.paragraph_format.space_after=Pt(4)
    for r in q.runs: r.font.size=Pt(10)
p('La présentation jointe sert de référence pédagogique. Ses consignes sont distinguées de la demande de rédaction et des preuves de réalisation du projet.', 'Caption')
target=OUT/'Presentation_projet_final_Lab_vivant_TVC22.docx'
doc.save(target)
print(target)
