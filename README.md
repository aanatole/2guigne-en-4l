# 2 Guigné en 4L — Site officiel 4L Trophy (30ᵉ édition)

Site vitrine statique de l'équipage **2 Guigné en 4L** (Anatole & Gustave de Guigné, étudiants à l'ENSAM en Gironde, portés par une **association loi 1901**), engagé dans la **30ᵉ édition du 4L Trophy (février 2027)** à bord d'une **Renault 4L TL de 1983 (boîte 5 vitesses)** : un rallye-raid étudiant et solidaire de ~6 000 km de Biarritz jusqu'au désert marocain (Merzouga & Marrakech), en soutien aux associations **Enfants du Désert** et **Croix-Rouge française**.

Conçu en **HTML5, CSS3 et JavaScript vanilla** (zéro dépendance, zéro étape de build), le site est prêt à être hébergé gratuitement sur **GitHub Pages**.

---

## Structure du projet

```text
.
├── index.html                   # Accueil (hero 30ᵉ édition, compte à rebours, chiffres clés, accès aux rubriques)
├── aventure.html                # L'Aventure 4L Trophy (30ᵉ édition, photos désert, retombées médias, parcours en 6 étapes)
├── equipage.html                # L'Équipage (Anatole & Gustave de Guigné, ENSAM), Renault 4L TL 1983, galerie photos & sponsors actifs
├── solidarite.html              # Mission solidaire (Enfants du Désert & Croix-Rouge française)
├── sponsoring.html              # Budget, zones de la 4L (dont zones réservées orga), packs sponsors & partenariat nature
├── newsletter.html              # Inscription à la newsletter (préparation, sponsors, carnet de bord)
├── faq.html                     # Questions fréquentes (accordéon)
├── contact.html                 # Contact & formulaire de soutien (pré-remplissage ?pack=...)
├── 404.html                     # Page d'erreur 404 personnalisée
├── assets/
│   ├── logo-4l.jpg              # Logo officiel de l'équipage « 2 Guigné en 4L »
│   ├── favicon.svg              # Icône de l'onglet navigateur
│   ├── route-map.svg            # Carte illustrée du parcours France → Espagne → Maroc
│   ├── renault-4l-zones.svg     # Schéma des zones de sponsoring sur la Renault 4L
│   └── photos/
│       ├── photo-1.jpg..5.jpg   # Photos réelles optimisées de la Renault 4L TL (affichées sur equipage.html)
│       ├── aventure-dunes.jpg   # Paysage dunes de Merzouga (affiché sur aventure.html)
│       ├── aventure-pistes.jpg  # Paysage pistes de l'Atlas & palmeraie (affiché sur aventure.html)
│       └── aventure-bivouac.jpg # Ambiance bivouac dans le désert marocain (affiché sur aventure.html)
├── styles/
│   ├── tokens.css               # Palette de couleurs, typographies et variables CSS
│   ├── main.css                 # Mise en page responsive desktop & mobile
│   └── animations.css           # Transitions et animations au défilement
├── scripts/
│   └── main.js                  # Compte à rebours, menu mobile, parcours, packs sponsors, lightbox, newsletter, FAQ, formulaire
├── .github/
│   └── workflows/
│       └── deploy.yml           # Workflow GitHub Actions de déploiement automatique sur GitHub Pages
└── README.md
```

> Les photos originales haute résolution (`.HEIC`) placées dans `/Photos/` sont ignorées par Git (`.gitignore`) ; seules les versions web optimisées dans `assets/photos/` sont publiées sur GitHub Pages.

---

## Personnaliser le site

Toutes les modifications se font directement dans les fichiers statiques, sans compilation :

1. **Présentation de l'équipage, photos de la 4L et sponsors actifs**
   - Ouvrez `equipage.html` pour ajuster la présentation d'Anatole & Gustave de Guigné, l'avancement de la préparation de la Renault 4L TL 1983 ou ajouter des photos dans `assets/photos/` (avec des **chemins relatifs** `./assets/photos/...`).
   - La section `#partenaires` (« Sponsors actifs ») sur `equipage.html` est temporairement masquée via l'attribut HTML `hidden` : retirez simplement `hidden` dès l'arrivée de vos premiers sponsors.

2. **Contact, newsletter et réseaux sociaux**
   - Coordonnées actuelles : **4l@deguigne.fr** et Instagram **[@2_guigne_en_4l](https://www.instagram.com/2_guigne_en_4l/)** (Gironde).
   - Le projet est porté par une **association loi 1901** (sponsoring de visibilité ; pas de garantie de déduction fiscale / reçu fiscal sur les dons à ce stade).
   - Pour modifier les coordonnées, mettez à jour `contact.html`, `newsletter.html`, les pieds de page (`<footer>`) et la cible `mailto:` dans `scripts/main.js`.

3. **Budget et packs sponsoring**
   - Mettez à jour les montants collectés et les paliers dans `sponsoring.html`.

4. **Date du compte à rebours**
   - Modifiez la date cible du départ de la 30ᵉ édition du 4L Trophy dans `scripts/main.js`.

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
