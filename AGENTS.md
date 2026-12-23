# Optimeca : guide pour les agents

Site vitrine d'Optimeca (reprogrammation moteur à domicile), en ligne sur https://optimeca.org.
React, Vite et Tailwind, pages pré-rendues en HTML au build, hébergement Cloudflare Pages.

## Qui fait quoi

- **@Wieedze** : propriétaire du dépôt. Relit les pull requests et est le seul à merger sur `main`.
- **@optimeca81** : client et gérant d'Optimeca. Travaille sur des branches et propose ses changements en pull request.

`main` est la production : chaque merge met le site en ligne. GitHub refuse tout push et tout merge sur `main` venant d'un autre compte que @Wieedze. Un refus sur `main` est donc normal : passer par une branche et une pull request.

## Faire une modification

1. Partir d'un `main` à jour : `git checkout main && git pull`, puis `git checkout -b <sujet-court>` (ex. `prix-e85`).
2. Installer avec `npm ci` (Node 22), prévisualiser avec `npm run dev`.
3. Modifier. Une pull request traite un seul sujet.
4. Lancer `npm run build` : il doit finir sans erreur et afficher `✓ sitemap.xml`. Lancer `npm run lint` : seules les deux erreurs connues de `ui/badge.tsx` et `ui/button.tsx` sont tolérées.
5. Pousser la branche et ouvrir la pull request vers `main` : `git push -u origin <branche>` puis `gh pr create --base main`. Décrire en français ce qui change pour le visiteur du site.
6. Cloudflare publie un aperçu et poste son adresse en commentaire de la pull request. Donner ce lien à l'utilisateur pour qu'il vérifie sur mobile et ordinateur.
7. S'arrêter là : la pull request attend la relecture de @Wieedze. Ses corrections se poussent sur la même branche.

## Ce qui est modifiable

**Librement, en pull request** : textes, prix, FAQ, zones desservies, photos, mise en page et styles (`src/data/`, `src/components/`, `src/pages/`, `src/assets/`, `public/llms.txt`).

**Avec l'accord préalable de @Wieedze** (ouvrir une issue qui explique le besoin, attendre sa réponse) :

- `.github/`, `scripts/`, `public/_headers`, `public/robots.txt` et les fichiers de configuration à la racine ;
- ajout, retrait ou mise à jour de dépendances ;
- changement ou suppression de l'adresse d'une page existante (perte du référencement acquis) ;
- l'envoi du formulaire dans `src/components/Contact.tsx` (les demandes de devis passent par là) ;
- ce guide.

**Réservé à @Wieedze** : merge sur `main`, réglages GitHub et Cloudflare, clés et secrets.

## Une information, plusieurs fichiers

Après un changement, chercher l'ancienne valeur dans tout le dépôt (`git grep`) et la corriger partout.

- **Prix et services** : `src/data/services.ts` alimente les cartes et les données lues par Google. Les mêmes prix sont écrits en toutes lettres dans `faq.ts`, `cities.ts`, `servicePages.ts`, `public/llms.txt` et, pour le diagnostic, `src/components/Services.tsx`.
- **Téléphone, adresse, horaires** : `src/data/business.ts` alimente le site. Les horaires lus par Google sont à part, dans `src/routes.ts`. Copies à la main dans `index.html`, `public/llms.txt`, `public/carte-visite.html`, `public/optimeca.vcf` et `public/og-image.svg` ; `og-image.png` et `qr-code-contact.png` sont des images à régénérer. Ces informations doivent rester identiques à la fiche Google. Le site n'affiche que la ville (Rabastens) ; l'adresse complète figure uniquement dans les mentions légales (`src/pages/LegalPage.tsx`), où la loi l'impose.
- **Titre et description de l'accueil** : `src/routes.ts` et `index.html`.
- **Pages villes et services** : une entrée dans `cities.ts` ou `servicePages.ts` crée la page, ses balises et sa ligne de sitemap.

## Règles de contenu

- Le dépôt est **public** : tout ce qui est poussé est visible de tous et reste dans l'historique. Les clés vont dans `.env.local` (ignoré par git), les photos brutes dans `photos-originales/` (ignoré aussi).
- **Photos** : flouter les plaques d'immatriculation et retirer les métadonnées (position GPS) avant de les ajouter au dépôt.
- **Avis** : `google-reviews.json` et `google-photos.json` sont générés depuis la fiche Google. Le site n'affiche que de vrais avis, repris tels quels.
- **Prix, délais, garanties, zones** : écrire uniquement ce que le client a confirmé. En cas de doute, lui demander.
- **Vocabulaire** : les prestations FAP, EGR et AdBlue s'appellent « Solution FAP/EGR » et « Solution AdBlue ».
