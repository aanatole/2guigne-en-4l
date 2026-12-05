# 2Guigné en 4L — Site officiel 4L Trophy

Site vitrine statique de l'équipage **2Guigné en 4L**, engagé dans le **4L Trophy** : un rallye-raid étudiant et solidaire de ~6 000 km en Renault 4L, de Biarritz jusqu'au désert marocain (Merzouga & Marrakech), en soutien aux associations **Enfants du Désert** et **Croix-Rouge française**.

Conçu en **HTML5, CSS3 et JavaScript vanilla** (zéro dépendance, zéro étape de build), le site est prêt à être hébergé gratuitement sur **GitHub Pages**.

---

## Structure du projet

```text
.
├── index.html                   # Page principale (navigation, présentation, équipage, parcours, sponsoring, FAQ, contact)
├── 404.html                     # Page d'erreur 404 personnalisée
├── assets/
│   ├── logo-4l.jpg              # Logo officiel de l'équipage « 2Guigné en 4L »
│   ├── favicon.svg              # Icône de l'onglet navigateur
│   ├── route-map.svg            # Carte illustrée du parcours France → Espagne → Maroc
│   └── renault-4l-zones.svg     # Schéma des zones de sponsoring sur la Renault 4L
├── styles/
│   ├── tokens.css               # Palette de couleurs, typographies et variables CSS
│   ├── main.css                 # Mise en page responsive desktop & mobile
│   └── animations.css           # Transitions et animations au défilement
├── scripts/
│   └── main.js                  # Compte à rebours, menu mobile, parcours interactif, packs sponsors, FAQ, formulaire
├── .github/
│   └── workflows/
│       └── deploy.yml           # Workflow GitHub Actions de déploiement automatique sur GitHub Pages
└── README.md
```

---

## Personnaliser le site

Toutes les modifications se font directement dans les fichiers statiques, sans compilation :

1. **Prénoms, écoles, rôles et présentation de l'équipage**
   - Ouvrez `index.html` et recherchez la section `#equipage` (L'Équipage & Notre 4L).
   - Remplacez les textes de présentation des deux équipiers ainsi que les caractéristiques de votre Renault 4L.

2. **Photos de l'équipage et de la 4L**
   - Ajoutez vos images dans le dossier `assets/` (privilégiez des fichiers optimisés en `.jpg` ou `.webp`, idéalement < 300 Ko).
   - Référencez-les dans `index.html` avec des **chemins relatifs** commençant par `./assets/...` (par exemple `./assets/equipage.jpg`) afin que le site fonctionne aussi bien sur `https://<utilisateur>.github.io/<depot>/` que sur un nom de domaine personnalisé.

3. **Adresse e-mail, téléphone et réseaux sociaux**
   - Dans `index.html` (section `#contact` et pied de page `<footer>`) ainsi que dans `scripts/main.js` (configuration `mailto:` du formulaire), remplacez l'adresse e-mail de contact et les liens Instagram / LinkedIn / Facebook / cagnotte par les vôtres.

4. **Budget, jauge de financement et partenaires**
   - Mettez à jour les montants collectés, les paliers de sponsoring et les logos/noms de vos partenaires dans la section `#sponsoring` de `index.html`.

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

Si vous achetez un domaine (ex. `2guigneen4l.fr`), renseignez-le dans **Settings → Pages → Custom domain** et configurez les enregistrements DNS chez votre registrar selon la documentation GitHub Pages.
