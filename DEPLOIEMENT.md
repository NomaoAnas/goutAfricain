# Guide de déploiement

Ce guide s'adresse à qui veut lancer GoûtAfricain sur sa machine, l'adapter à un vrai restaurant ou le mettre en ligne. Pour une présentation du projet, voir le [README](README.md).

## Sommaire

1. [Architecture](#architecture)
2. [Organisation du dépôt](#organisation-du-dépôt)
3. [Lancer en local](#lancer-en-local)
4. [Personnaliser le site](#personnaliser-le-site)
5. [Avant une vraie mise en service](#avant-une-vraie-mise-en-service)
6. [Mise en ligne sur Vercel](#mise-en-ligne-sur-vercel)
7. [Vérifications](#vérifications)

## Architecture

Le site est entièrement statique : des pages HTML, une seule feuille de style et trois scripts en JavaScript natif. Il n'y a ni étape de build, ni dépendance à installer, ni serveur, ni variable d'environnement.

Seules ressources externes, chargées par les pages :

- Google Fonts (Nunito, Heebo, Pacifico)
- Font Awesome 5.15 via cdnjs
- une carte Google Maps intégrée sur la page Contact

L'en-tête et le pied de page sont communs à toutes les pages : `js/main.js` les insère au chargement, à partir de l'attribut `data-page` de la balise `<body>`.

## Organisation du dépôt

| Chemin | Rôle |
| --- | --- |
| `index.html` | Accueil : présentation, plats phares, étapes de réservation, avis, FAQ |
| `menu.html` | Carte du restaurant, remplie par `js/menu.js` |
| `reservation.html` | Réservation en quatre étapes |
| `a_propos.html`, `contact.html`, `politique_conditions.html` | Pages secondaires |
| `css/style.css` | Feuille de style unique |
| `js/main.js` | En-tête, pied de page, écran de chargement, animations, formulaire de contact |
| `js/menu.js` | Données de la carte et onglets des catégories |
| `js/reservation.js` | Logique de réservation : créneaux, récapitulatif, acompte, confirmation |
| `images/` | Photos du site ; `images/menu/` contient celles des plats, par catégorie |
| `docs/captures/` | Captures d'écran du README |

## Lancer en local

Il suffit d'un serveur de fichiers statiques à la racine du dépôt. Par exemple :

```bash
git clone https://github.com/NomaoAnas/goutAfricain.git
cd goutAfricain
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000. Avec Node.js, `npx serve .` fonctionne aussi, de même que l'extension Live Server de VS Code (port 5502, réglé dans `.vscode/settings.json`).

Ouvrir directement `index.html` depuis le disque marche en grande partie, mais un serveur évite les blocages de certains navigateurs sur les fichiers locaux.

## Personnaliser le site

| Pour changer | Où |
| --- | --- |
| Les plats, prix et catégories | La liste `MENU` en haut de `js/menu.js`. Chaque plat s'écrit `[image, nom, pays ou région, prix, description]`, l'image étant cherchée dans le dossier `dir` de sa catégorie. |
| L'adresse, le téléphone, l'email, les horaires et les réseaux sociaux | La fonction `renderLayout()` de `js/main.js` (pied de page commun) |
| Les liens du menu de navigation | La constante `NAV` de `js/main.js` |
| L'acompte par personne, le nombre maximal de convives, les jours réservables | `DEPOSIT_PER_GUEST`, `MAX_GUESTS` et `DAYS_AHEAD` en haut de `js/reservation.js` |
| Les créneaux du déjeuner et du dîner | `js/reservation.js` |
| Les couleurs et polices | Les variables CSS au début de `css/style.css` |
| Le plan d'accès | L'`iframe` Google Maps de `contact.html` |

Les animations respectent le réglage « réduire les animations » du système, et l'écran de chargement ne s'affiche qu'une fois par session.

## Avant une vraie mise en service

Le site est une démonstration. Trois points sont à brancher avant de l'utiliser pour un vrai restaurant :

1. **Paiement de l'acompte** : il est simulé dans `js/reservation.js`. Il faut le relier à un prestataire de paiement (Stripe, CinetPay, PayDunya…) et vérifier le paiement côté serveur, par exemple avec une fonction serverless Vercel.
2. **Enregistrement des réservations** : rien n'est envoyé ni stocké, et le code de réservation est tiré au hasard dans le navigateur. Les créneaux « complets » sont simulés. Il faut une base de données et une API pour enregistrer les réservations, prévenir le restaurant et calculer les vraies disponibilités.
3. **Formulaire de contact** : il affiche un message de remerciement sans rien envoyer. On peut le relier à un service d'email (Resend, Formspree…) ou à la même API.

Ces ajouts demanderont des clés d'API, à placer dans les variables d'environnement Vercel et jamais dans le dépôt.

## Mise en ligne sur Vercel

Le site en ligne est le projet Vercel `gout-africain`, relié au dépôt GitHub. Chaque push sur `main` publie la production ; chaque autre branche reçoit une adresse d'aperçu.

Pour recréer le projet sur un autre compte :

1. Sur Vercel, **Add New → Project**, puis importer le dépôt GitHub.
2. Garder les réglages par défaut : Framework Preset **Other**, Root Directory à la racine, aucune commande de build ni d'installation, Output Directory par défaut.
3. Aucune variable d'environnement n'est nécessaire.
4. **Deploy**.

Le site peut aussi être servi tel quel par n'importe quel hébergement statique (GitHub Pages, Netlify, Cloudflare Pages, un serveur Nginx), en publiant la racine du dépôt.

## Vérifications

Après chaque mise en ligne :

- l'accueil, la carte, la réservation, À propos, Contact et la politique de confidentialité s'ouvrent sans erreur dans la console ;
- les six onglets de la carte affichent leurs plats et leurs photos ;
- une réservation va jusqu'à la confirmation et affiche un code ;
- le menu mobile s'ouvre et se ferme sur un écran étroit ;
- les polices et les icônes se chargent (sinon, vérifier l'accès à Google Fonts et cdnjs).
