# Notes de conception — exploitation de 21st.dev et taste-skill

Ce document trace l'exploration des deux ressources imposées par la mission
et la façon dont chacune a été **réellement exploitée** (pas seulement
installée) pour améliorer l'interface de Konsulting. La règle constante :
la cohérence globale prime sur la démonstration technique.

---

## 1. Catalogue communautaire 21st.dev — exploration

La page demandée `https://21st.dev/community/bookmarks/components/` exige
une connexion (elle affiche « Sign in to see your bookmarks »). L'exploration
a donc porté sur le **catalogue public**, équivalent en contenu, via ses
collections et pages de composants :

| Collection explorée | Volume constaté | Exemples étudiés |
|---|---|---|
| Hero sections | 1,5 k composants | Scroll media expansion hero (10,1 k), Scroll Morph Hero (5,8 k), Centered Serif Hero, Minimalist Hero (Kokonut UI), Cinematic landing Hero, Parallax Scrolling (4,6 k) |
| Liquid glass | 34–64 composants | Liquid Glass Button (6,2 k, Ali Imam/Pedro/designali-in), Liquid Glass Navbar, Liquid Glass Card, Apple Tahoe Liquid Glass Button |
| Navigation | 475–634 composants | Morphing Island Navbar, Floating Nav, Text roll navigation, Glide Pill Tabs, Underline Animation, Liquid Glass Navbar |
| CTA | 385–501 composants | CTA with Text Marquee, Call to Action (brijr), Glassmorphism CTA (Meng To), CTA with Glow |
| Text / animations | 558–663 composants | Number Ticker (Dillion Verma/Magic UI), Text Reveal (442), Blur Reveal (453), Apple Hello Effect (734), Count Up, Number Flow |
| Témoignages | 116–161 composants | Testimonials Columns (6,7 k) |

### Composants retenus et adaptation

| Composant retenu | Où | Adaptation réalisée |
|---|---|---|
| **Number Ticker** (compteurs animés) | Bandeau « repères » sous le hero | Composant `count-up.js` : montée 0 → valeur en 1,4 s, courbe expo-out, chiffres tabulaires, valeur finale rendue côté serveur (SEO + sans JS), une seule passe, coupé sous `prefers-reduced-motion`. |
| **Liquid Glass Button** (bouton verre liquide) | CTA final, sur fond espresso | Classe `.btn-glass` : translucidité ivoire, `backdrop-filter: blur(12px) saturate(1.45)`, liseré lumineux, reflet spéculaire traversant au survol, repli `@supports` pour les navigateurs sans backdrop-filter. Adapté à la palette chaude du site (pas de verre « tech » froid). |
| **Parallax Scrolling** | Grandes images des sections Conviction et À propos | Composant `parallax-img.js` : dérive ≈ 5,5 % de la hauteur du cadre, `translate3d` GPU, image surdimensionnée à 112 % pour ne jamais découvrir de bord, coupée sous 768 px et en mouvement réduit. Le hero en est volontairement exclu (voir règles taste-skill). |
| **Scroll-spy de navigation** (motif Navigation Menus) | En-tête | Le lien de la section visible garde son filet et passe à l'encre pleine, avec `aria-current="true"`. Un seul observateur, calcul en rAF. |

### Composants écartés — et pourquoi

- **Shaders WebGL, Aurora Background, Scroll Morph Hero, Liquid Chrome** :
  réservés aux pages tech/gaming (règle taste-skill), incompatibles avec
  l'identité éditoriale ivoire/espresso/bronze et avec les objectifs de
  performance (Lighthouse) et de sobriété du brief.
- **Testimonials Columns** : aucun témoignage authentique supplémentaire
  disponible ; les deux recommandations LinkedIn réelles existantes sont
  déjà publiées dans la section Preuves. Aucun témoignage fictif.
- **CTA with Text Marquee / marquee** : bruit visuel inutile sur un
  one-pager calme ; contredit la règle « un seul grand moment ».
- **Formulaire de contact** : le site est statique (sans backend) ; un
  formulaire ne pourrait pas fonctionner réellement, ce qui violerait
  l'exigence « tous les éléments interactifs fonctionnent ». Le contact se
  fait par e-mail avec sujets pré-remplis (mailto), fiable à 100 %.

---

## 2. taste-skill (Leonxlnx/taste-skill) — installation et exploitation

Dépôt cloné intégralement dans `resources/taste-skill` (licence MIT) et ses
guides lus : `SKILL.md`, `references/motion.md`, `references/writing.md`,
`assets/motion/motion.css` (timings, micro-interactions), `assets/motion/meta.json`.

### Règles appliquées à la lettre

| Règle taste-skill | Application dans le site |
|---|---|
| **Une seule courbe par page** — expo-out `cubic-bezier(.22,1,.36,1)` | Variable `--ease` unique, utilisée par le hero, les révélations, les survols, le reflet du bouton verre, les zooms d'images. |
| **Révélations calmes** : 600–900 ms, 14–18 px de déplacement, stagger 60–90 ms, ce qui arrive ensemble ≤ 240 ms d'écart | `reveal.js` : 650 ms, 18 px, cascades 75–90 ms. |
| **Les sorties sont plus rapides que les entrées** | Sortie 300 ms, délai de cascade annulé à la sortie (`transitionDelay: 0`). |
| **Hover par couleur et remplissage, pas de lift** (« aucun des 14 sites admirés ne soulève boutons ou cartes ») | Suppression de tous les `translateY(-4px)` des cartes et `translateY(-2px)` des boutons. Boutons : remplissage progressif depuis la base (motif `.m-fill`). Cartes : filet bronze renforcé + kicker coloré + zoom d'image conservé. |
| **Ne jamais compter une année** (`data-reveal="count"` : « never a year ») | « 2018 » reste posé, statique ; seuls 20, 4 et 185 sont animés. |
| **Le hero ne prend que son entrée** — pas de tilt ni de parallaxe sur sa composition | L'image du hero garde son cadre posé ; la parallaxe « drift » ne porte que sur les images de sections. |
| **Mouvement réduit = état fini, dans l'ordre de lecture** | Revérifié : révélations visibles, compteurs posés, drift désactivé, reflet du verre supprimé, animations d'entrée du hero coupées. |
| **Sans JavaScript = page complète** | La classe `js` n'est posée qu'avec JS ; les valeurs finales des compteurs sont rendues côté serveur. |

### Ce que taste-skill a confirmé du design existant

- L'absence de violet preset et de néon, le serif Fraunces réservé à
  l'identité fournie : déjà conformes. (La palette initiale
  ivoire/encre/bronze a depuis été remplacée par la bichromie du logo
  officiel — voir section 6.)
- L'entrée du hero « cascade rise » (image d'abord, titre, puis le reste
  en ordre de lecture) : conforme au deck d'entrées étudié
  (`data-enter="rise"`).

---

## 3. Cartographie des fichiers modifiés

| Fichier | Nature de la modification |
|---|---|
| `components/count-up.js` | **Nouveau** — compteur animé (Number Ticker, 21st.dev) |
| `components/parallax-img.js` | **Nouveau** — parallaxe drift (Parallax Scrolling, 21st.dev / taste-skill) |
| `components/reveal.js` | Bidirectionnel sans clignotement : hystérésis à deux seuils (apparition à 20 % de visibilité, disparition sous 2 %), sorties plus rapides, délai de cascade annulé à la sortie |
| `components/hero.js` | Bandeau repères : compteurs animés sur 20+, 4, 185 ; « 2018 » posé ; compléments d'unité séparés |
| `components/header.js` | Scroll-spy (motif Navigation Menus, 21st.dev) avec `aria-current` |
| `components/faq.js` | Second CTA en bouton verre liquide (`.btn-glass`) |
| `components/conviction.js`, `components/apropos.js` | Images des sections en parallaxe drift |
| `styles/globals.css` | Courbe unique `--ease` ; remplissages progressifs des boutons ; bouton verre ; survols sans lift ; révélations calmées (650 ms / 18 px) ; styles compteur + unités ; cadre drift ; `aria-current` nav ; `prefers-reduced-motion` étendu (drift, reflet, remplissages) |

---

## 4. Vérifications effectuées (build de production, Chrome)

- `next build` : succès, 107 kB de JS initial, 5 pages statiques.
- **Compteurs** : animation constatée en cours de montée (18+, 168) puis
  valeur finale (20+, 185) ; ne se rejoue pas ; valeur finale dans le HTML
  côté serveur.
- **Drift** : translation symétrique constatée (+4,1 px / −3,6 px), coupée
  sous 768 px et en mouvement réduit.
- **Scroll-spy** : lien actif + `aria-current="true"` sur la section visible.
- **Mouvement réduit** (émulation Playwright) : 0 élément caché, aucune
  animation de hero, compteurs posés, drift inactif.
- **Sans JavaScript** : contenu intégralement visible, valeurs posées.
- **Mobile 390 px** : `scrollWidth` = `clientWidth` = 390 (zéro débordement),
  menu burger fonctionnel.
- **Revue visuelle (VLM)** : hiérarchie nette, palette cohérente, bouton
  verre lisible (contraste ≈ 7–9:1), verdict « digne d'une agence premium ».

---

## 6. Réalignement chromatique sur le logo officiel (20 décembre 2026)

Le logo officiel LK Konsulting — monogramme **ΛK** blanc sur noir — a été
fourni par le client après la première mise en ligne. Analyse colorimétrique
(quantification + vérification pixel) : **blanc pur #FFFFFF sur noir pur
#000000, bichromie stricte, aucune teinte**. La première version du site
utilisait une palette ivoire/espresso/bronze interprétée du brief : elle a été
complètement retirée au profit de la palette réelle du logo.

### Correspondance appliquée

| Rôle | Avant (interprété) | Après (dérivé du logo) |
|---|---|---|
| Fond | ivoire `#f7f3ec` | blanc pur `#ffffff` |
| Fond alterné | `#f1eae0` | gris neutre `#f4f4f4` |
| Encre / texte | espresso `#23201b` | noir pur `#000000` |
| Texte secondaire | `#5d5548` / `#71675a` | gris neutres `#525252` / `#717171` |
| Filets | `#e2dacb` | `#e5e5e5` |
| Accents | bronzes `#7e5a24` / `#644715` / `#b3945e` | noir `#000000` et gris `#a3a3a3` |
| Sections sombres / pied de page | `#23201b` | noir pur `#000000` |
| Ombres | `rgba(35,32,27,…)` | `rgba(0,0,0,…)` |

Tous les gris sont des mélanges du noir et du blanc du logo : aucune teinte
chaude ou froide n'est réintroduite. La variable `--ease`, les révélations,
le drift, le verre liquide et le scroll-spy sont conservés à l'identique —
seule la chromie change.

### Logo intégré, pas seulement la palette

- `public/assets/images/logo-lk.png` — fichier client (200 × 200), utilisé
  tel quel dans l'en-tête (`.brand-logo`) et le pied de page
  (`.footer-logo-img`) ; l'ancien monogramme typographique « LK » est retiré.
- Favicons régénérés depuis le monogramme réel, proportions exactes
  préservées, marge 12 % sur noir pur : `favicon.ico` (16/32/48),
  `favicon-32.png`, `apple-touch-icon.png` (180), `favicon-512.png`.
  L'ancien `favicon.svg` artisanal est supprimé.
- Image Open Graph `og-image.jpg` recomposée : noir pur, monogramme ΛK,
  titres blancs et gris neutres.
- `theme-color` passe à `#000000`.

### Ajustements d'accessibilité induits par la bichromie

- Anneau de focus blanc sur les sections noires (CTA, pied de page),
  noir partout ailleurs.
- Bouton solide : retour de survol `#1a1a1a` (gris du noir) au lieu d'un
  bronze foncé.
- Questions FAQ : retour de survol par souligné (le bronze foncé n'existe
  plus comme signal).
- Liens des pages légales soulignés (en noir ils ne pouvaient plus se
  distinguer du texte par la seule couleur).

---

## 7. Identité provisoire — site de démonstration (20 décembre 2026)

Le site est une proposition présentée à un prospect : tant que son accord
sur les informations personnelles n'est pas donné, **aucune donnée réelle
n'est publiée**. La charte bichromie noir/blanc est conservée (elle reste
la base visuelle validée), mais toute l'identité devient provisoire :

| Élément | État provisoire |
|---|---|
| Logo | Monogramme fictif **« K »** — première lettre de « Konsulting » — composé dans la police du site (Fraunces 600), bichromie blanc sur noir. Le fichier client `logo-lk.png` est **retiré du dépôt**. Favicons et `og-image.jpg` régénérés. |
| Nom affiché | « Marc Durand » — fictif |
| E-mail | `contact@exemple.fr` — fictif |
| Localisation | Ramenée à « Côte d’Azur » : la commune précise n’est plus publiée |
| Réseaux | Liens LinkedIn (profil personnel et page société) et YouTube retirés : ce sont les comptes réels du prospect |
| Témoignages | Recommandations authentiques conservées ; seul le prénom du formateur est remplacé par celui de l’identité fictive, la formulation d’origine est inchangée |

`lib/brand.js` est la **source unique** de cette identité provisoire
(nom, e-mail, localisation, intitulé) : la mise au réel consistera à
modifier ce fichier et à régénérer les images de marque
(script d'atelier `gen_logo_fictif.py`). La section 6 ci-dessus reste
documentée à titre historique : elle décrit le logo officiel fourni par
le client, retiré dans l'attente de l'accord sur sa publication.

---

## 8. Crédits

- **21st.dev** (YC-backed) — catalogue communautaire exploré :
  composants Number Ticker (Dillion Verma / Magic UI), Liquid Glass Button
  (designali-in / Ali Imam), Parallax Scrolling, motif de scroll-spy
  (Navigation Menus). Aucun code copié tel quel : chaque motif a été
  ré-implémenté en React « vanilla » (aucune dépendance ajoutée) et adapté
  à l'identité du site.
- **taste-skill** (Leonxlnx, MIT) — règles de mouvement, timings et
  micro-interactions appliquées ; cloné dans `resources/taste-skill`.
  Le dépôt reste disponible pour les évolutions futures du site.

---

## 9. Système d'animation complet — template Varrow (25 décembre 2026)

Refonte du mouvement : le design (layout, palette, copywriting) est conservé,
l'intégralité du système d'animation du template Varrow
(jiro.build, « Business Consulting Website — Varrow ») est appliquée et
adaptée section par section. Méthode : inspection du template en direct
(progression de scène mesurée par sondage DOM : rotateX 3,38° → 0°,
rotateY −4,65° → 0°, rotateZ −2,96° → 0°, scale 0,9 → 1,14 ; entrées
`opacity 0 / translate(-40px, 60px) / blur(10px)` → état posé).

### Composants d'infrastructure

| Fichier | Rôle |
|---|---|
| `components/scene.js` | `useSceneProgress` : progression 0→1 en rAF, deux modes — `pin` (scène épinglée, hero) et `traverse` (sections compactes dont les jalons s'allument au passage). |
| `components/reveal.js` | Entrées/sorties bidirectionnelles au motif Varrow : diagonale + flou (`translate3d(-40px,60px,0) blur(10px)` → posé), 750 ms, sorties plus rapides (~320 ms, cascade annulée), hystérésis 6 % / 1,5 %. |
| `components/marquee.js` | Bandeau géant : translation indexée sur la progression de scène (réversible au remontée) + dérive d'ambiance permanente. |
| `components/star-burst.js` | Étoile à quatre branches (motif signature) : scale 3 → 1 et halo croissant pilotés par la scène. |

### Scène de hero épinglée (340 vh, 220 vh mobile)

1. **Ouverture** (0–34 %) : composition posée (titre à mot tournant, portrait,
   chip flottante), puis élévation + mise au flou + fondu.
2. **Traversée** (16–83 %) : bandeau de mots géants (les trois devises,
   séparateur étoile orange) qui traverse l'écran ; anneau de cartes 3D des
   cinq expertises (`perspective(1800px)`, cartes à `rotateY(n×72°)
   translateZ(360px)`) qui tourne (−144° sur la scène) en se redressant et
   grandissant ; étoile signature qui descend de scale(3) vers scale(1).
3. **État final** (85–100 %) : grand titre « Faire grandir les
   professionnels. » + bouton, anneaux et étoile estompés avant, pour
   laisser le final respirer.

Sans JS : scène repliée, mise en page statique équivalente à l'ancienne.
`prefers-reduced-motion` : scène court-circuitée, tout est posé.

### Sections

| Section | Animations appliquées |
|---|---|
| Collage | dérive d'ambiance par pièce (trajectoires et durées désynchronisées) + parallaxe au défilement (amplitudes hiérarchisées, pièces « gardées » plus mobiles). |
| Repères (dash) | entrée en perspective (rotateX 38° → 14°, montée), compteur 185, barres qui poussent en cascade (délais 60 ms), bascule Mois/Année qui relance la distribution, barre chaude qui respire. |
| Conviction (layers) | pile isométrique : les trois dalles s'allument séquentiellement au passage (bord orange, texte blanc), rail de progression à trois jalons synchronisé, texte d'objectif. |
| Expertises (folio) | carrousel à cartes empilées : précédente qui s'éloigne en zoom fantôme, suivante qui monte par-dessous ; avance automatique 6,5 s avec barre de progression (pause au survol/focus) ; pastilles, flèches, compteur. |
| Publics | entrées Varrow en cascade (90 ms). |
| Méthode | carrousel auto-avancé 5,5 s, barre de progression sur l'onglet actif, compteur « 01 / 04 », image en fondu-zoom et copie en montée défloutée à chaque étape, pause au survol/focus. |
| Marque blanche | entrées Varrow en cascade. |
| Parcours (process) | chronologie défilée : jalons allumés au passage (point pulsé, connecteur éclairé, titre renforcé), grand compteur 20+. |
| Références / Témoignages / Publications | entrées Varrow. |
| FAQ | ouverture animée (montée défloutée) + icône « + » qui tourne en « × ». |
| Contact | étoile signature en veille (rotation très lente) derrière le titre. |
| Pied de page | globe de particules (460 points, sphère de Fibonacci, deux anneaux orbitaux) + arcs de vols animés (naissance, trajet, extinction en boucle) + pastille de légende qui pulse. |

### Micro-interactions

- Navigation : « text roll » au survol (libellé qui glisse, remplaçant orange).
- Liens/flèches : décalage de flèche au survol.
- Points orange (kicker, légende globe) : pulsation douce.
- En-tête : pastille qui se resserre au défilement, voile mobile opaque (82 %).

### Vérifications (build de production, Chrome)

- `next build` : succès — 5 pages statiques, 112 kB de JS initial.
- Scène de hero : vérifiée image par image (VLM) — anneau multiplicité,
  étoile centrée, final propre. VERDICT : PASS.
- 18 points d'arrêt sur toute la page : 18/18 PASS.
- Interactions : folio (autoplay 05→01, progression, fantômes), méthode
  (04→01, progression), dash (barres 40 %/22 %, bascule), FAQ (ouverture),
  globe (rotation + arcs mesurés pixel à pixel).
- Mouvement réduit : 0 élément caché, 72/72 révélations posées, scène
  repliée (812 px), aucune couche décorative.
- Sans JS : SSR complet (contenu, h1 unique, couches aria-hidden absentes).
- Mobile 390 px : zéro débordement horizontal, scène 220 vh, burger
  fonctionnel, menu opaque.

---

## Vague 3 — retours utilisateur : CTAs orange, étoile, globe, FAQ (26 déc. 2026)

| Changement | Détail |
|---|---|
| **CTA orange partout** | `.btn-solid` passe au orange de la palette (`--accent` #ff5a1f, texte blanc, hover `--accent-deep`) : pilule d'en-tête, hero (ouverture + état final), méthode, marque blanche, carrousel expertises, contact final. Le CTA du menu mobile (`.nav-cta`) était déjà orange. |
| **Logo étoile** | L'étoile à quatre branches du template (déjà utilisée par les animations `StarBurst`) devient l'identité : composant SVG inline `star-logo.js` (en-tête, pied de page), favicons + `logo-etoile.png` + `og-image.jpg` régénérés par `scripts/gen_logo_fictif.py` → `gen_logo_etoile.py`. L'ancien monogramme K est retiré. |
| **Chip du hero responsive** | Chip épinglée du portrait repensée : nom et fonction empilés, chacun sur **une seule ligne** (`white-space: nowrap`, tailles `clamp()`), portrait élargi sur mobile (`min(78vw, …, 34vh)`), grille resserrée (`align-content: start`) et seuil de composition statique relevé à 700 px de haut pour les téléphones courts. |
| **Titre du hero** | `clamp(40px, 5.2vw, 62px)` + `.hero-line{white-space:nowrap}` : plus jamais de ligne orpheline « les ». Le glow orange du bas, d'abord posé sur le cadre (340 vh de haut, donc invisible), est déplacé sur la couche épinglée `.hero-pin` (exactement un écran) comme sur le template. |
| **Méthode alignée à gauche** | `.method-copy` et `.m-stats` quittent le centrage : tout le bloc à droite de l'image est aligné à gauche, à chaque changement d'étape. |
| **Témoignages** | Les quatre recommandations LinkedIn du fondateur (récupérées depuis sa présence en ligne), noms **anonymisés** (Patrick Lambert, Nathalie Vasseur, Camille Aubert, Élodie Mercier — vie privée préservée), en grille 2×2 **strictement identique** (`repeat(2,minmax(0,1fr))` + `grid-auto-rows:1fr`), auteurs ancrés en bas de carte. |
| **FAQ fluide** | Les `<details>` natifs (bascule brute) cèdent la place à un accordéon `button` + `grid-template-rows: 0fr → 1fr` : la hauteur s'interpole réellement, l'icône + tourne en ×, ouverture exclusive, sans JavaScript toutes les réponses restent affichées. |
| **Globe compact + mention en orbite** | Zone du globe réduite de moitié (380 px desktop / 250 px mobile, hauteur fixe — le canvas ne déborde plus en 16:9), globe recalibré (R = 0.38 × min(w,h)). La légende « Interventions dans toute la France » disparaît du dessous : la mention « INTERVENTION DANS TOUTE LA FRANCE » **circule en continu autour du globe sur la ligne orbitale** (placement caractère par caractère en longueur d'arc, lecture gauche→droite sur l'arc avant, deux copies diamétralement opposées pour ne jamais disparaître, fondu de profondeur derrière le globe). |
| **Réseaux sociaux** | Colonne Contact du pied de page : icônes LinkedIn / Instagram / Facebook (celles de la page Linktree du prospect), liens **par défaut** vers les plateformes — les vrais comptes ne sont pas publiés tant que rien n'est validé. |

---

## 11. Retours 29/12 (4ᵉ revue) — hero 4:5 partout, vraie étoile, carte 01, « Notre exigence » intégrée

| Changement | Détail |
|---|---|
| **Hero portrait 4:5 sur TOUS les desktops** | L'étirement flex écrasait le ratio en carré/paysage sur les écrans larges ou courts (2560×1080, ordinateurs bas). Désormais la HAUTEUR de la rangée pilote la largeur : `.hero-portrait{height:100%;width:auto;aspect-ratio:4/5;max-width:100%}` dans un `.hero-side` centré (`align-items:center`) — ratio mesuré 0,8 (4:5 exact) à 2560×1080, 1512×744 et 1024×700. Mobile/tablette (≤960 px) : largeur plafonnée comme avant. |
| **La carte hero DEVIENT la carte 01** | Rétablissement du gabarit `hero-card-01` (supprimé par erreur lors de la 3ᵉ revue) : la carte 01 de l'anneau se matérialise PAR-DESSUS la carte hero pendant la réduction (même gabarit 280×365 à l'échelle f = 1,2, centré, rayon interpolé 28 → 21,6 px). L'anneau ne tourne QU'À PARTIR de p = 0,18 (relève faite) : pendant le fondu final la carte 01 de l'anneau est exactement sous sa remplaçante — relève mesurée nette, sans fantôme. |
| **Le VRAI logo grandit** | L'étoile qui grandit après les cartes est désormais l'étoile ORANGE du site (`StarLogo`, celle de l'en-tête/favicon), plus la déformation blanche `StarBurst`. Croissance pilotée par le scroll jusqu'à ce que les pointes atteignent les bords du cadre (échelle calculée sur la taille mesurée de la carte au repos). |
| **Étoile → section finale, SANS blanc** | Plus aucun voile blanc plein écran : dès que l'étoile atteint les bords du padding (p ≈ 0,74), la carte finale « Faire grandir les professionnels » (même cadre, mêmes marges, même fond) se fond PAR-DESSUS pendant que l'étoile s'estompe — transformation directe et subtile, aucune scroll mort (scène 660 → 620 vh). |
| **« Notre exigence » INTÉGRÉE au collage** | L'image centrale du cercle grandit vers la boîte EXACTE d'une carte d'amorçage mesurée en direct, se voile aux couleurs exactes de la carte, puis la carte « Notre exigence » (contenu complet : kicker, titre, description, CTA, étoile) se matérialise PAR-DESSUS dans la MÊME scène — l'image SE TRANSFORME en la section, plus aucune session vide ni section « à part ». La section `start-card.js` reste le repli sans JS / mouvement réduit (`html:not(.js)` et `prefers-reduced-motion` l'affichent, `.js` la masque). |
| **Bouton « Démarrer » du collage** | Fond ORANGE (la deuxième couleur du site) au lieu du blanc invisible sur fond clair : `.collage-actions .btn-solid` en `--accent`, hover `--accent-deep`. |
| **About : entrée à MOITIÉ d'affichage** | La carte entre depuis l'angle inférieur droit uniquement quand la section atteint sa MOITIÉ d'affichage (`entry = 1 − rect.top/(vh/2)`), centrée à l'affichage complet, puis grandit en panneau. Panneau et cadre en GRIS neutre (`--about-panel: #dcdad7`, mesuré rgb(220,218,215)) au lieu du blanc. |
| **Pratiques : ouverture smooth** | La colonne s'élargit sur 0,95 s avec une courbe d'entrée/sortie douce (`cubic-bezier(.65,0,.35,1)`) au lieu de l'attaque brusque de l'expo-out ; le contenu se dévoile en cascade avec un délai de 0,26 s, fermeture plus rapide avec `visibility` retardée. |
| **Bande partenaires (nouvelle)** | `components/partners.js` entre « Notre conviction » et « Mes formations » : bande ORANGE pleine largeur, défilement continu droite → gauche (38 s/boucle, boucle sans couture par duplication de séquence et translation −50 %), libellé « Nos partenaires » + huit logos PAR DÉFAUT fictifs séparés par l'étoile signature blanche — aucun partenaire réel publié. |
| **Publics : pose de la page 2** | Segments recalés (pose 1 : 0 → 0,12 ; transition ; pose 2 : 0,44 → 0,66 ; transition ; pose 3) et scène 340 → 400 vh : la 2ᵉ page s'affiche ENTIÈREMENT (moitié image + moitié texte posées, compteur 02) avant de passer à la 3ᵉ. Compteur piloté par les milieux de segments. |
| **CTA des témoignages** | L'espace vide sous les cadres est occupé : « Votre équipe est la prochaine ? » + bouton orange « Démarrer votre projet de formation → » (`.quotes-cta`). |
| **Nav active** | Le lien de section visible passe au TEXTE ORANGE seul (`color: var(--accent); background: none`) — plus aucune pastille de fond gris. |
| **Zéro débordement** | `overflow-x: clip` sur `.folio` (cartes inclinées de la pile qui dépassaient de 6 px en tablette) et sur `.hero-star` (l'étoile agrandie) : `scrollWidth = clientWidth` mesuré à toutes les positions de scroll, en production, desktop / tablette / mobile. |

Vérifications : `next build` OK (5 pages statiques, 120 kB de JS initial) ; ratios du portrait mesurés 0,8 sur 2560×1080 / 1512×744 / 1024×700 ; relève carte 01 constatée nette (VLM) ; étoile orange → section finale sans blanc (VLM, production) ; carte « Notre exigence » complète en fin de collage (VLM, production) ; entrée About depuis l'angle à moitié d'affichage (VLM) ; panneau gris rgb(220,218,215) mesuré au pixel ; page 2 des publics posée avec compteur 02 ; nav active en orange sans fond ; replis sans JS et mouvement réduit vérifiés (startcard posée, hero statique, partenaires en rang).

---

## 12. Retours 29/12 (5ᵉ revue) — adresses propres, Parcours intégré, marque blanche

| Changement | Détail |
|---|---|
| **De VRAIES adresses sans dièse** | Nouveau routeur client (`components/route-provider.js`) + réécritures `next.config.js` : chaque section possède une adresse réelle (`/formations`, `/entreprises`, `/organismes`, `/ecoles`, `/temoignages`, `/apropos`, `/parcours`, `/methode`, `/marque-blanche`, `/faq`, `/contact`). Clic = `pushState` + défilement smooth rapide ; chargement direct = défilement jusqu'à la section ; en défilant, l'adresse suit la section visible. Pages légales réelles : `/mentions-legales`, `/confidentialite`, `/cookies`, `/conditions-generales`. |
| **Header : options renommées + Écoles** | « Pour les entreprises » → « Entreprise », « Pour les organismes de formation » → « Organismes », nouvelle option « Écoles » : chacune mène PAR LE SCROLL, précisément à SA page de « Publics accompagnés ». Scroll-spy adapté. |
| **Header : réduction d'un quart au premier scroll** | Dès le premier scroll (le hero décolle), la pilule passe à 75 % de sa taille et se rétablit au retour en haut. Le logo du header RECHARGE la page ; celui du pied ramène au TOP par le scroll. |
| **Hero (5ᵉ revue)** | Chip « Formateur indépendant certifié · Fondateur de Konsulting », rayon conforme à l'image (14 px). Bloc « 06 domaines » raccourci, fin alignée sur le padding droit. Description EXACTEMENT aussi large que l'ensemble des deux CTA (mesurée en direct). Portrait poussé à droite : espace droit RÉDUIT DE MOITIÉ ; survol = zoom léger smooth. Badge « +250 personnes formées » cliquable → témoignages. Transition RALENTIE (scène 620 → 700 vh). État final : « Développons vos compétences. » |
| **Anneau du hero** | Cartes PLUS PETITES (250 × 325) sur un cercle PLUS GRAND (rayon 380) ; l'image COUVRE la carte ENTIÈRE, texte en bas SUR l'image (dégradé de lisibilité) ; pilule « Explorer les expertises » ORANGE au design Arrow Fill Button. |
| **Tous les CTA principaux = « Arrow Fill Button »** | `components/ui/arrow-fill-button.js` (design @hyperiux/21st.dev, porté en JS vanilla). Réservation → CALENDLY (lien par défaut dans `lib/brand.js`, à remplacer à la mise au réel). |
| **Collage** | L'image centrale VIENT TOUT DROIT (cible = le CENTRE de la carte d'arrivée). À la MOITIÉ de sa taille : fondu TRÈS RAPIDE, la carte « Notre exigence » se DÉPLIE dans la même boîte. Le nom « Comment nous travaillons » est visible. |
| **À propos + Parcours (une seule scène)** | Entrée RALENTIE DE MOITIÉ. Arrondis conservés sur les QUATRE coins. Après la pose complète, le scroll suivant REFERME la section : le panneau se replie en carte qui glisse à GAUCHE ; sa photo devient l'IMAGE DE DÉPART du « Parcours » — timeline horizontale (design « Product Timeline » @hyperiux, adapté SANS GSAP), jalons haut/bas qui s'allument pendant que la piste défile. Ancienne section « Parcours » supprimée. |
| **Marque blanche (ex-« Services »)** | Les QUATRE PUCEs de l'ancienne section portent les quatre verticales, description adaptée, QUATRE NOUVELLES PHOTOS. Ouverture TRÈS SMOOTH (élargissement 1,25 s, zoom d'image lent, contenu révélé en place). Ancienne section supprimée ; l'onglet de la méthode mène à la nouvelle. |
| **Ordre des sections** | Hero → Comment nous travaillons/Notre exigence → Repères chiffrés → À propos + Parcours → Partenaires + Formations → Méthode → Marque blanche → Témoignages → Publics → FAQ → Parlons-en. « Notre conviction » supprimée. |
| **Publics : 2ᵉ page ENTIÈRE** | Segments recalés (pose 2 : 0,30 → 0,62 ; scène 460 vh). |
| **Témoignages** | Espace réduit DE MOITIÉ ; « Votre équipe est la prochaine ? » en texte SIMPLE. |
| **Globe : mention sur TOUTE la ligne** | Le texte PARCOURT LE CERCLE COMPLET — une copie par ligne orbitale, à peine atténuée derrière le globe. |
| **FAQ avec images** | Une photographie libre de droit choisie PAR QUESTION, en regard de la liste, en fondu enchaîné, avec compteur. |
| **Parlons-en : Devis / Rendez-vous** | « Demander un devis » (BLANC, GAUCHE) ouvre un MODAL DE DEVIS professionnel ; « Prendre rendez-vous » (ORANGE, DROITE) ouvre Calendly. |
| **Pied de page restructuré** | Colonne 1 : logo cliquable, ligne raccourcie, lieu, e-mail + téléphone, réseaux sociaux en COULEURS OFFICIELLES sous le numéro. « Contact » devient « Autres liens » (mentions légales, confidentialité, cookies, conditions générales). Espacement réduit DE MOITIÉ. Copyright CENTRÉ seul. |
| **Widget chat** | Icône épinglée en bas à droite : panneau « Laisser un message » façon assistant IA, avec mention légale RGPD. |
