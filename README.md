# CashPocket Web

Mini-site statique responsive de présentation et de distribution de CashPocket pour Windows, macOS, Linux et Android. Interface française, thèmes clair/sombre, navigation mobile, catalogue de téléchargements, guide, galerie, FAQ, historique des versions et page de confidentialité.

> **État initial :** aucun installateur ni capture officielle n'a été fourni. Le logo SVG inclus est provisoire, l'illustration de l'interface est une maquette et non une capture. Remplacez-les par les ressources originales. Les téléchargements sont désactivés tant qu'aucun fichier réel n'est présent. Les fonctionnalités et textes de présentation doivent être validés par le mainteneur de CashPocket avant publication.

## 1. Technologies

- Next.js (App Router, export statique) et React, JavaScript/JSX.
- Tailwind CSS 4, CSS personnalisé, Lucide React, Motion for React.
- Fichiers locaux dans `public/`, catalogue JSON généré à la compilation, SHA-256.
- Node.js et npm pour le développement et la compilation seulement. Aucun backend, API de téléchargement ni base de données en production.
- GitHub Actions pour la vérification et, en option, GitHub Pages. Configurations Netlify et Vercel incluses.

## 2. Prérequis et installation du site

Installez Node.js 22 LTS ou une version LTS plus récente compatible avec Next.js 16 (minimum 20.9), npm et Git si vous utilisez un dépôt. Vérifiez les versions :

```bash
node --version
npm --version
git --version
```

Décompressez l'archive ZIP, puis ouvrez un terminal dans le dossier qui contient `package.json` :

```bash
cd cashpocket-web
npm install
npm run dev
```

Ouvrez http://localhost:3000 dans votre navigateur. Pour arrêter le serveur, utilisez Ctrl+C. Le script `dev` génère le catalogue avant de démarrer Next.js. Relancez-le si vous ajoutez des fichiers, ou exécutez `npm run prepare:site` dans un autre terminal.

Le projet est livré sans `package-lock.json` (installation réseau indisponible pendant la création). Après le premier `npm install`, conservez et commitez le fichier de verrouillage généré. Ensuite utilisez `npm ci` pour des installations reproductibles. Les plages de versions du package sont intentionnellement non verrouillées ; vérifiez les mises à jour et les alertes de sécurité avant publication.

## 3. Compilation et prévisualisation

```bash
npm test
npm run lint
npm run build
npm run preview
```

Ouvrez http://127.0.0.1:4173. `out/` contient le site statique complet. `npm run preview` sert uniquement ce dossier, à des fins de test local. N'utilisez pas `next start` pour l'export statique. Pour un hébergement sous un sous-chemin, définissez `NEXT_PUBLIC_BASE_PATH` de manière identique à la compilation et à la prévisualisation (voir section 7).

## 4. Ajouter les vrais installateurs

Copiez les fichiers signés/vérifiés provenant des builds officiels de CashPocket dans les dossiers appropriés. Exemples de noms (non fournis) :

```text
public/downloads/
├── windows/
│   ├── CashPocket-x64.exe
│   └── CashPocket-x64.msi
├── macos/
│   ├── CashPocket-x64.dmg
│   └── CashPocket-arm64.pkg
├── linux/
│   ├── CashPocket-x64.deb
│   ├── CashPocket-x64.rpm
│   └── CashPocket-x64.AppImage
└── android/
    └── CashPocket-universal.apk
```

Formats acceptés : EXE/MSI, DMG/PKG, DEB/RPM/AppImage, APK. Les fichiers doivent être directement dans le sous-dossier du système, non vides et nommés sans caractères problématiques pour votre hébergeur. Indiquez `x64`, `arm64`, `universal`, etc. dans les noms quand c'est exact ; sinon l'architecture sera « Non précisée ». Le catalogue calcule automatiquement le nom, la taille et le SHA-256. Il n'authentifie pas l'éditeur ni le format binaire : vérifiez les signatures et testez les installateurs sur chaque OS avant de les déposer. Ne mettez aucun installateur confidentiel dans `public/`.

Dans `src/data/site.json`, renseignez les informations réelles de la publication (exemple fictif à adapter) :

```json
{
  "name": "CashPocket",
  "version": "1.0.0",
  "releaseDate": "2026-11-30",
  "supportEmail": null,
  "releaseNotes": ["Première publication"],
  "archive": []
}
```

`archive` contient, si nécessaire, des objets `{"version":"...","date":"...","notes":["..."]}`. L'historique est informatif : il ne fournit pas automatiquement d'anciens installateurs. Le catalogue principal est destiné aux fichiers de la version courante. Ne mélangez pas plusieurs versions dans ces dossiers.

Puis :

```bash
npm run build
npm run preview
```

Vérifiez qu'un téléchargement fonctionne et que son empreinte correspond. Exemples : Windows PowerShell `Get-FileHash .\CashPocket-x64.exe -Algorithm SHA256` ; Linux `sha256sum CashPocket-x64.deb` ; macOS `shasum -a 256 CashPocket-x64.dmg`. Remplacez les noms par les noms réels. Le site détecte approximativement le système du navigateur, mais ne présume pas l'architecture de l'appareil.

## 5. Remplacer le logo, les captures et les textes

- Remplacez `public/brand/logo.svg` et `public/favicon.svg` par le véritable logo et son icône (SVG de préférence). Si vous avez un PNG, modifiez le chemin dans `src/components/Brand.jsx` et dans `src/app/layout.jsx`.
- Ajoutez vos captures PNG, JPEG, WebP ou AVIF dans `public/screenshots/desktop/`, `public/screenshots/tablet/` et `public/screenshots/android/`. Les noms de fichiers servent de légendes. La galerie et sa fenêtre plein écran sont alimentées automatiquement à chaque compilation.
- La maquette du héros est dans `src/components/DashboardPreview.jsx`. Remplacez-la par une capture officielle si souhaité et retirez le libellé « Illustration » uniquement si c'est bien une vraie capture.
- Les textes sont dans les composants et les pages. `src/app/globals.css` contient les variables de couleurs, les thèmes et les points de rupture. Ajustez-les selon la charte de CashPocket.
- Renseignez un email d'assistance réel dans `src/data/site.json` pour afficher le contact. Révisez la page de confidentialité selon le fournisseur et vos pratiques avant publication.

## 6. Structure du projet

```text
cashpocket-web/
├── .github/workflows/       # CI et déploiement GitHub Pages optionnel
├── public/                  # logo, captures, installateurs
├── scripts/                 # génération du manifeste + aperçu local
├── src/
│   ├── app/                 # pages, layout et styles globaux
│   │   ├── download/
│   │   ├── guide/
│   │   ├── changelog/
│   │   └── privacy/
│   ├── components/          # navigation, héros, cartes, galerie, FAQ, téléchargements…
│   ├── data/                # site.json et generated.json (automatique)
│   └── lib/                 # fonctions de plateforme et chemins publics
├── tests/                   # tests Node natifs
├── next.config.mjs
├── netlify.toml
├── vercel.json
├── package.json
└── README.md
```

Routes : `/`, `/download/`, `/guide/`, `/changelog/`, `/privacy/`, page 404. Les fonctionnalités et captures sont des sections de l'accueil. Pas de compte ni de backend.

## 7. Déploiement

### Préparer un dépôt GitHub

Créez un dépôt vide, puis depuis la racine du projet (remplacez `UTILISATEUR` et `DEPOT` par vos valeurs) :

```bash
 git init
 git add .
 git commit -m "Initialisation de CashPocket Web"
 git branch -M main
 git remote add origin https://github.com/UTILISATEUR/DEPOT.git
 git push -u origin main
```

Si les installateurs sont volumineux, ne les commitez pas sans vérifier les limites Git et de l'hébergeur ; voir section 8. Vous pouvez les injecter dans le dossier `public/downloads/` depuis votre pipeline avant `npm run build`.

### GitHub Pages

1. Dans le dépôt, ouvrez Settings → Pages et choisissez **GitHub Actions** comme source.
2. Dans Settings → Secrets and variables → Actions → Variables, créez `ENABLE_GITHUB_PAGES` avec la valeur `true`.
3. Dans Actions, exécutez le workflow « Déployer sur GitHub Pages », ou poussez un commit sur `main`.
4. Le workflow récupère le `base_path` via `configure-pages`, compile puis publie `out/`. Aucun lien absolu vers la racine ne doit être écrit sans `asset()` pour les ressources publiques ; utilisez `next/link` pour les pages.
5. L'URL sera celle indiquée dans l'environnement `github-pages`. Pour désactiver la publication automatique, retirez la variable d'activation.

Pour tester localement un site projet sous `/DEPOT` :

```bash
# Bash / macOS / Linux / Git Bash
NEXT_PUBLIC_BASE_PATH=/DEPOT npm run build
NEXT_PUBLIC_BASE_PATH=/DEPOT npm run preview
```

```powershell
# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH='/DEPOT'
npm run build
npm run preview
# Après arrêt du serveur :
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

Ouvrez http://127.0.0.1:4173/DEPOT/. Pour un domaine racine, laissez la variable vide.

### Netlify

1. Connectez le dépôt dans Netlify via l'import Git.
2. Choisissez `main`, dossier de base racine, commande `npm run build`, dossier publié `out`, Node 22. `netlify.toml` fournit ces paramètres.
3. Utilisez un déploiement statique, sans adaptation serveur Next.js ; si une intégration Next.js automatique est activée, configurez le projet comme site statique avec le dossier `out`.
4. Déployez et vérifiez la navigation, les liens et les limites de fichiers. Vous pouvez aussi déposer `out/` via un déploiement manuel si les limites le permettent.

### Vercel

1. Importez le dépôt, sélectionnez le préréglage **Other** pour un export purement statique.
2. Configurez Node 22, commande `npm run build`, sortie `out`, installation `npm install` ou `npm ci` avec lockfile. `vercel.json` prévoit la compilation et la sortie statique.
3. Laissez `NEXT_PUBLIC_BASE_PATH` vide. Déployez et testez les ressources publiques.

Netlify et Vercel peuvent déployer automatiquement via leur intégration Git. Le workflow CI vérifie le code indépendamment ; si vous voulez bloquer un déploiement sur échec CI, configurez les règles de branche/déploiement de votre hébergeur. Le workflow Pages reste inactif sauf activation explicite. Aucun déploiement n'est lancé par la livraison du ZIP.

## 8. Stockage interne et limites

Les fichiers sont servis depuis le même site, sans GitHub Releases. Le stockage des gros installateurs sur un hébergement statique est néanmoins soumis aux limites de taille par fichier, de dépôt, de déploiement et de bande passante. GitHub impose notamment une limite de 100 Mio par fichier Git normal et de 1 Go pour un site Pages publié. GitHub Pages limite certains usages commerciaux ; vérifiez aussi les conditions et limites Netlify/Vercel. Si le poids réel dépasse ces limites, choisissez un hébergement autorisant les binaires ou un stockage d'objets sur votre domaine ; cette dernière solution modifierait l'architecture souhaitée. Git LFS ne rend pas automatiquement les fichiers disponibles sur tous les hébergeurs.

Pour automatiser les builds de l'application : récupérez les installateurs validés des workflows CashPocket, copiez-les par plateforme dans `public/downloads/`, renseignez la version, compilez le site et publiez uniquement si les builds et les vérifications réussissent. L'intégration avec les workflows de l'application n'est pas incluse car leur code et leurs artefacts ne sont pas fournis. Ne publiez jamais un fichier factice ou non vérifié.

## 9. Vérifications avant publication

- `npm test`, `npm run lint`, `npm run build`.
- Tester à 360, 768, 1024 et 1440 px : aucun débordement, menus, boutons, thèmes et navigation clavier.
- Tester les filtres de téléchargement, recherche, copie SHA-256 et galerie (après ajout des captures).
- Vérifier tous les liens, notamment sous le sous-chemin GitHub Pages.
- Télécharger un vrai fichier par plateforme, vérifier l'empreinte, la signature et effectuer l'installation sur un appareil compatible.
- Vérifier que la confidentialité, les fonctionnalités, les exigences système et les conditions d'hébergement correspondent au projet réel.

Tests automatiques inclus : détection des systèmes, architecture, tailles, génération du catalogue, SHA-256 et refus des fichiers vides. Ils ne remplacent pas les tests navigateur et les tests d'installation réels.

## 10. Références

- Next.js : https://nextjs.org/docs/app/guides/static-exports
- Tailwind CSS : https://tailwindcss.com/docs/installation/framework-guides/nextjs
- Lucide : https://lucide.dev/guide/packages/lucide-react
- Motion : https://motion.dev/docs/react
- GitHub Pages : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## 11. Publication Android 32 bits et 64 bits

Dans le dépôt source `CashPocket` (distinct de ce site), ouvrir Actions → Cash Pocket - Android APK → Run workflow, branche main. Choisir `mode: release` et `architecture: armv7` pour ARM 32 bits, puis relancer avec `architecture: aarch64` pour ARM 64 bits. Utiliser la même clé de signature de production. Récupérer les APK des deux artefacts, tester sur les appareils cibles et les déposer dans `public/downloads/android/` (noms explicites : Cash-Pocket-2.9.1-armv7-release.apk et Cash-Pocket-2.9.1-aarch64-release.apk). Ne conserver l'ancien APK que si son utilité et sa compatibilité sont vérifiées. Le catalogue examine les bibliothèques natives contenues dans l'APK pour indiquer les ABI ARM/x86, sans se fier au nom. Ce contrôle ne remplace pas la vérification des signatures ou un essai d'installation.

Pour Netlify, configurer dans l'interface du projet les variables `GIT_LFS_ENABLED=true` et `GIT_LFS_FETCH_INCLUDE=*.apk,*.dmg` (ou ajouter ces extensions à la liste existante). Redéployer et vérifier les tailles et SHA-256 des fichiers servis. Le site ne propose pas de téléchargement pour un pointeur Git LFS ou un APK dont le répertoire ZIP ne peut pas être analysé. Les limites d'hébergement doivent être respectées.
