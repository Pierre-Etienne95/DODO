# Le Dodo du Seigneur · site vitrine et e-commerce de démonstration

Projet étudiant MDC 2026-2028. C'est un site statique (HTML, CSS, JavaScript) : il n'y a ni installation ni compilation, et il se publie tel quel sur Vercel.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : promesse, collection, histoire vosgienne, avis, newsletter |
| `produit.html?id=…` | Fiche produit avec choix de taille et de coloris, et passeport numérique |
| `diagnostic.html` | Diagnostic du sommeil en 4 questions qui débouche sur une recommandation (zero-party data) |
| `panier.html` | Panier et précommande (démo, sans paiement) |
| `js/app.js` | Catalogue, panier, suivi des événements, cookies, configuration analytics |
| `css/style.css` | Charte graphique (prune, or, écru, Playfair Display et Plus Jakarta Sans) |

## Mettre le site en ligne (GitHub puis Vercel)

1. **GitHub** : créez un dépôt (bouton *New repository*), par exemple `le-dodo-du-seigneur`, en public.
2. Sur la page du dépôt, cliquez sur *uploading an existing file*. Glissez **le contenu** du dossier (les fichiers et tous les fichiers (structure à plat)), puis cliquez sur *Commit changes*.
3. **Vercel** : connectez-vous sur vercel.com avec votre compte GitHub, puis cliquez sur *Add New… > Project*.
4. Choisissez le dépôt et cliquez sur *Import*. Laissez *Framework Preset* sur **Other** et ne remplissez aucune commande de build. Cliquez sur **Deploy**.
5. Vous obtenez une adresse en `https://le-dodo-du-seigneur.vercel.app`. À chaque modification sur GitHub, Vercel republie le site automatiquement.

## Brancher les outils d'analyse

Dans `js/app.js`, en haut du fichier :

```js
const CONFIG = {
  GA4_ID: "G-XXXXXXXXXX",    // Google Analytics 4
  CLARITY_ID: "xxxxxxxxxx"   // Microsoft Clarity (cartes de chaleur, enregistrements)
};
```

- **GA4** : sur analytics.google.com, créez une propriété puis un flux de données Web avec l'URL Vercel, et copiez l'ID `G-…`.
- **Clarity** : sur clarity.microsoft.com, créez un projet avec l'URL Vercel, puis ouvrez *Settings* et copiez l'ID du projet.
- **Search Console** : sur search.google.com/search-console, ajoutez l'URL Vercel. La vérification peut se faire par le compte GA4.
- **Looker Studio** : reliez GA4 et Search Console pour construire le tableau de bord.

Les outils ne se chargent qu'après acceptation du bandeau cookies (RGPD).

## Événements suivis (stratégie data)

Ouvrez la console du navigateur (F12) pour voir chaque événement s'afficher en direct (`[data] …`).

| Événement | Quand | Usage |
|---|---|---|
| `page_view` | Chaque page, avec la source du visiteur | Savoir d'où viennent les visiteurs |
| `cta_clic` | Clic sur un bouton clé | Mesurer quel message fonctionne |
| `view_item_list`, `select_item`, `view_item` | Collection et fiches produits | Produits les plus regardés |
| `diagnostic_debut`, `diagnostic_reponse`, `diagnostic_termine` | Diagnostic du sommeil | Profils de dormeurs, segmentation CRM |
| `diagnostic_email`, `newsletter_inscription` | Saisie d'un e-mail | Constitution de la base clients |
| `add_to_cart`, `remove_from_cart`, `begin_checkout` | Panier | Taux d'abandon |
| `purchase` | Précommande confirmée (avec le département) | Chiffre d'affaires, panier moyen, carte des clients |
| `consentement_cookies` | Choix du bandeau | Taux d'acceptation |

Les noms suivent les événements e-commerce recommandés par GA4 : ils remontent directement dans les rapports *Monétisation*.

## À compléter

- Les vraies photos produits, qui remplaceront les visuels en dégradé (`.visuel` dans le CSS).
- Le nom du musée dans la légende de la photo, sur `index.html`.
- Les avis clients, après les 3 tests.
- Les ateliers partenaires et le pays d'origine du coton dans le passeport (`produit.html`).
