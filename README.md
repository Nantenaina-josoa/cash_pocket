# CashPocket Web

Site public de présentation et de téléchargement de Cash Pocket (Next.js, export statique, Netlify). Le dépôt source privé CashPocket reste distinct.

## Distribution via GitHub Releases

Le catalogue interroge l'API publique GitHub au chargement et affiche les installateurs de la dernière publication stable (pas de brouillons ni de préversions). Les boutons ouvrent les URL réelles des assets. Les tailles, compteurs et empreintes SHA-256 disponibles proviennent de GitHub. Aucun jeton n'est envoyé au navigateur. Si GitHub est indisponible, le site propose un lien vers les publications.

Le dépôt de publication est défini par `releaseRepository` dans `src/data/site.json` : `Nantenaina-josoa/cash_pocket` par défaut. Un dépôt de releases séparé peut être utilisé ultérieurement, à condition d'être public.

### Migration terminée

La version v2.9.1 a été publiée sur GitHub Releases. Les six assets ont été comparés aux tailles et SHA-256 du catalogue local précédent : correspondance exacte. Les anciens binaires et les pointeurs Git LFS ont été retirés de la branche main, sans réécriture de l'historique. Le dépôt source privé reste inchangé.

La version Android actuellement publiée contient uniquement ARM64. Une version ARMv7 signée et testée doit être compilée avant d'être ajoutée à cette release. Ne pas confondre vérification de signature et certificat de production.

### Nouvelles versions

1. Compiler et tester les installateurs signés dans le dépôt source privé.
2. Créer une release stable (ex. v2.9.2) dans le dépôt public, et joindre les installateurs en assets.
3. Pour Android, nommer les fichiers selon les ABI effectivement vérifiées : `CashPocket-2.9.2-armv7.apk` (32 bits), `CashPocket-2.9.2-arm64.apk` (64 bits), ou un nom contenant les deux ABI pour un APK multi-architecture. Les architectures affichées par le site sont déclarées par le nom du fichier et ne prouvent pas la compatibilité.
4. Publier la release et la marquer Latest. Les visiteurs verront la nouvelle version sans redéploiement Netlify. En cas de problème, le lien Toutes les versions reste disponible.

Le workflow source Android offre les options release/armv7 et release/aarch64. Garder le même certificat de production. Ne jamais publier une clé privée ni les sources privées.

## Développement et déploiement

Node.js 22 recommandé. Installer les dépendances, puis :

```bash
npm ci
npm test
npm run lint
npm run dev
npm run build
npm run preview
```

Le build génère les métadonnées de galerie et exporte out. Le postbuild empêche toute distribution accidentelle de fichiers locaux dans out/downloads. Netlify : branche main, commande npm run build, sortie out. Aucun Git LFS n'est nécessaire au déploiement du site. Les captures restent dans public/screenshots/{desktop,tablet,android}. Les pages et les textes sont dans src/app et src/components ; la configuration d'assistance est dans src/data/site.json.

## Vérifications

Tester les téléchargements réels, les signatures, les SHA-256, les architectures et l'installation sur appareils cibles. Le catalogue ne garantit ni la compatibilité des systèmes ni l'authenticité du certificat. Tester les erreurs API, les filtres et le rendu sur mobile/desktop. Les tests automatisés couvrent notamment le catalogue GitHub et l'inspection du répertoire ZIP des APK.
