# 2 Guigné en 4L — Site officiel 4L Trophy

Site vitrine statique de l'équipage **2 Guigné en 4L** (Anatole & Gustave de Guigné, étudiants à l'ENSAM en Gironde), engagé dans le **4L Trophy** à bord d'une **Renault 4L TL de 1983 (boîte 5 vitesses)** : un rallye-raid étudiant et solidaire de ~6 000 km de Biarritz jusqu'au désert marocain (Merzouga & Marrakech), en soutien aux associations **Enfants du Désert** et **Croix-Rouge française**.

Conçu en **HTML5, CSS3 et JavaScript vanilla** (zéro dépendance, zéro étape de build), le site est prêt à être hébergé gratuitement sur **GitHub Pages**.

---

## Structure du projet

```text
.
├── index.html                   # Accueil (hero, compte à rebours, chiffres clés, accès rapide aux rubriques)
├── aventure.html                # L'Aventure 4L Trophy
├── equipage.html                # L'Équipage (Anatole & Gustave de Guigné, ENSAM) & Notre Renault 4L TL 1983
├── parcours.html                # Le Parcours interactif en 6 étapes & carte illustrée
├── solidarite.html              # Mission solidaire (Enfants du Désert & Croix-Rouge française)
├── sponsoring.html              # Budget, zones de la 4L (dont zones réservées orga), packs sponsors & partenariat nature
├── galerie.html                 # Galerie photos de la 4L avec lightbox interactive
├── faq.html                     # Questions fréquentes (accordéon)
├── contact.html                 # Contact & formulaire de soutien (pré-remplissage ?pack=...)
├── 404.html                     # Page d'erreur 404 personnalisée
├── assets/
│   ├── logo-4l.jpg              # Logo officiel de l'équipage « 2 Guigné en 4L »
│   ├── favicon.svg              # Icône de l'onglet navigateur
│   ├── route-map.svg            # Carte illustrée du parcours France → Espagne → Maroc
│   ├── renault-4l-zones.svg     # Schéma des zones de sponsoring sur la Renault 4L
│   └── photos/
│       └── photo-1.jpg..5.jpg   # Photos optimisées pour le web de la Renault 4L TL
├── styles/
│   ├── tokens.css               # Palette de couleurs, typographies et variables CSS
│   ├── main.css                 # Mise en page responsive desktop & mobile
│   └── animations.css           # Transitions et animations au défilement
├── scripts/
│   └── main.js                  # Compte à rebours, menu mobile, parcours, packs sponsors, galerie lightbox, FAQ, formulaire
├── .github/
│   └── workflows/
│       └── deploy.yml           # Workflow GitHub Actions de déploiement automatique sur GitHub Pages
└── README.md
```

> Les photos originales haute résolution (`.HEIC`) placées dans `Photos/` sont ignorées par Git (`.gitignore`) ; seules les versions web optimisées dans `assets/photos/` sont publiées sur GitHub Pages.

---

## Personnaliser le site

Toutes les modifications se font directement dans les fichiers statiques, sans compilation :

1. **Présentation de l'équipage et de la 4L**
   - Ouvrez `equipage.html` pour ajuster la présentation d'Anatole & Gustave de Guigné ou l'avancement de la préparation de la Renault 4L TL 1983.

2. **Ajouter des photos à la galerie**
   - Convertissez vos photos en `.jpg` ou `.webp` optimisés (max ~1600 px, idéalement < 300 Ko) dans `assets/photos/`.
   - Ajoutez une carte dans `galerie.html` avec un **chemin relatif** (`./assets/photos/...`) afin que le site fonctionne aussi bien sur `https://<utilisateur>.github.io/<depot>/` que sur un nom de domaine personnalisé.

3. **Contact et réseaux sociaux**
   - Coordonnées actuelles : **4l@deguigne.fr** et Instagram **[@2_guigne_en_4l](https://www.instagram.com/2_guigne_en_4l/)** (Gironde).
   - Pour les modifier, mettez à jour `contact.html`, les pieds de page (`<footer>`) des pages HTML et la cible `mailto:` dans `scripts/main.js`.

4. **Budget, packs sponsoring et partenaires**
   - Mettez à jour les montants collectés et les paliers dans `sponsoring.html`.
   - La section `#partenaires` (« Nos Partenaires ») est temporairement masquée via l'attribut HTML `hidden` : retirez simplement `hidden` dès que vos premiers sponsors souhaitent apparaître sur le site.

5. **Date du compte à rebours**
   - Modifiez la date cible du départ du 4L Trophy dans `scripts/main.js`.

---

## Prévisualisation en local

Depuis le dossier du projet, lancez un serveur HTTP local avec Python 3 :

```bash
python3 -m http.server 8000
```

Puis ouvrez [http://localhost:8000](http://localhost:8000) dans votre navigateur.

---

## Hébergement & Déploiement sur GitHub Pages

Le dépôt inclut un workflow GitHub Actions prêt à l'emploi : [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

### Mise en ligne initiale

1. Créez un dépôt public sur GitHub (par exemple `2guigne-en-4l`).
2. Reliez votre dépôt local et poussez la branche `main` :
   ```bash
   git remote add origin https://github.com/<votre-utilisateur>/2guigne-en-4l.git
   git push -u origin main
   ```
3. Sur GitHub, ouvrez **Settings → Pages**.
4. Dans **Build and deployment → Source**, sélectionnez **GitHub Actions**.
5. Le workflow `Deploy static site to GitHub Pages` s'exécute automatiquement à chaque `git push` sur `main` (ou manuellement depuis l'onglet **Actions**).
6. Après ~1 minute, votre site est en ligne à l'adresse :
   ```text
   https://<votre-utilisateur>.github.io/2guigne-en-4l/
   ```

### Nom de domaine personnalisé (optionnel)

Si vous utilisez un domaine personnalisé (ex. `deguigne.fr` ou `4l.deguigne.fr`), renseignez-le dans **Settings → Pages → Custom domain** et configurez les enregistrements DNS chez votre registrar selon la documentation GitHub Pages.
