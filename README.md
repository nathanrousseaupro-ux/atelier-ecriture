# Atelier d'Écriture

Éditeur d'écriture par chapitres et par phases, avec une Bible de règles d'écriture et des corrections à valider. Le site s'installe comme une appli sur ordinateur, tablette et téléphone, et fonctionne sans internet.

## Mettre le site en ligne

1. Sur GitHub, crée un dépôt nommé par exemple `atelier-ecriture`, en **Public**. La publication gratuite avec GitHub Pages demande un dépôt public. Seul le code de l'appli est public, jamais tes textes, qui restent sur tes appareils.
2. Dans le dépôt vide, clique sur **uploading an existing file**, puis glisse tout le contenu de ce dossier, dossier `icons` compris. Valide avec **Commit changes**.
3. Va dans **Settings**, puis **Pages**. Sous **Build and deployment**, choisis **Deploy from a branch**, puis la branche **main** et le dossier **/ (root)**. Clique sur **Save**.
4. Après une ou deux minutes, le site est à l'adresse `https://TON-PSEUDO.github.io/atelier-ecriture/`. Le lien s'affiche en haut de la page **Pages**.

## Installer l'appli

- **Ordinateur** (Chrome ou Edge). Ouvre le site, puis clique sur l'icône d'installation à droite de la barre d'adresse.
- **Android** (Chrome). Menu ⋮, puis **Installer l'application** ou **Ajouter à l'écran d'accueil**.
- **iPhone et iPad** (Safari). Bouton Partager, puis **Sur l'écran d'accueil**. Ensuite, ouvre toujours l'appli par son icône. Sur iPhone et iPad, l'appli installée garde ses projets à part de Safari, et Safari peut effacer les données d'un site non installé après 7 jours sans visite.

Une fois ouverte une première fois avec internet, l'appli s'ouvre aussi hors ligne.

## Tes données

- Chaque appareil, et chaque navigateur, garde ses propres projets. Rien n'est envoyé sur GitHub.
- Pour passer d'un appareil à l'autre, ou pour te protéger d'une perte, clique sur **Tout sauvegarder** sur l'accueil, puis sur **Importer** sur l'autre appareil. Fais-le régulièrement.
- Le stockage du navigateur est limité à quelques mégaoctets. Les images de l'onglet Plans le remplissent vite. L'appli te prévient s'il est plein.

## L'IA

Trois façons, à choisir dans l'onglet Corrections.

- **IA sur ton ordinateur** (Ollama ou LM Studio). Gratuite, sans internet, seulement sur l'ordinateur où tourne le logiciel. Pour Ollama, la variable `OLLAMA_ORIGINS` prend l'adresse du site sans le chemin, par exemple `https://ton-pseudo.github.io`. L'aide pas à pas est dans l'appli.
- **Clé API Anthropic**. Payante à l'usage, sur tous tes appareils. La clé reste dans le navigateur de chaque appareil. Les autres sites publiés sur ton compte GitHub Pages partagent ce stockage et pourraient la lire.
- **Compte Claude**, sans clé. Impossible sur ce site, seulement dans la page claude.ai de l'appli.

Sans IA, les contrôles hors ligne restent actifs.

## Mettre à jour

Remplace `index.html` et `sw.js` dans le dépôt par les nouvelles versions (**Add file**, puis **Upload files**). Chaque appareil prend la nouvelle version au prochain chargement avec internet.

## Contenu

- `index.html`, l'appli entière
- `sw.js`, qui garde l'appli sur l'appareil pour le hors ligne
- `manifest.webmanifest` et `icons`, pour l'installation
