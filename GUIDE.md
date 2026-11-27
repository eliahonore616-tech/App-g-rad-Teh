# Mise en ligne du site Gérard Tech

Contenu du dossier :
- index.html : le site
- images/logo.png : le logo (le dossier images doit rester à côté de index.html)
- google-apps-script.gs : le code à coller dans Google Sheets

## 1. Google Sheets (recevoir les inscriptions, en privé)
1. sheets.google.com > feuille vide « Inscriptions Gérard Tech ».
2. Ligne 1 : Date, Nom, Postnom, Prénom, Naissance, Sexe, Téléphone, E-mail, Adresse, Filière, Niveau, Message.
3. Extensions > Apps Script : efface tout, colle google-apps-script.gs, enregistre.
4. Déployer > Nouveau déploiement > roue dentée > Application Web.
   - Exécuter en tant que : Moi
   - Qui a accès : Tout le monde
5. Déployer > Autoriser > Paramètres avancés > Accéder au projet > Autoriser.
6. Copie le lien qui finit par /exec et envoie-le à Claude : il l'intègre dans index.html.
7. Ne partage jamais la feuille. Active la validation en deux étapes sur ton compte Google.
8. Si tu modifies le script plus tard : Déployer > Gérer les déploiements > Modifier > Nouvelle version.

## 2A. Netlify (le plus simple)
1. app.netlify.com/drop, compte gratuit.
2. Glisse le dossier (index.html + images). Le site est en ligne en 30 secondes.
3. Site configuration > Change site name pour choisir l'adresse.

## 2B. GitHub Pages
1. github.com > + > New repository > nom « gerardtech » > Public > Create.
2. Add file > Upload files : index.html, puis le dossier images (avec logo.png). Commit changes.
3. Settings > Pages > Branch : main, dossier / (root) > Save.
4. Après 1 à 2 minutes : https://ton-pseudo.github.io/gerardtech/

## 3. Test
Remplis le formulaire depuis ton téléphone : une ligne doit apparaître dans la feuille.

## 4. Application web (installable)
Le site est une application web (PWA) : une fois en ligne en HTTPS (Netlify ou GitHub Pages),
- Android (Chrome) : menu ⋮ > « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- iPhone (Safari) : bouton Partager > « Sur l'écran d'accueil ».
Elle s'ouvre en plein écran avec le logo. Elle ne fonctionne pas en ouvrant le fichier directement sur l'appareil : il faut l'adresse en ligne.
Garde ensemble : index.html, manifest.webmanifest, sw.js et le dossier images.
