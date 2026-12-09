# FORMORA : de l'idée d'un espace à sa réalisation

Projet de Marketing Digital et IA · Yosr Barhoumi · ESSECT 2026 · Démo en ligne : formora-tn.vercel.app

> **FORMORA = FORM + AURA.** *Form* pour la structure et l'organisation de l'espace, *Aura* pour l'ambiance et l'identité du lieu. Slogan : **« From imagination to reality »**. Principe directeur : **l'IA propose, l'utilisateur décide.**

## Étape 1 : du problème à l'idée

| Élément | Réponse |
|---|---|
| Problème | Aménager un salon, un café ou une salle de mariage, c'est passer des semaines entre Pinterest, Instagram, Marketplace, les magasins et les artisans. L'inspiration est partout, mais **rien ne relie l'idée au budget, aux produits disponibles en Tunisie et aux personnes capables de réaliser le projet**. Résultat : achats incohérents, dépassement de budget, déception. |
| Cible principale | Particuliers (jeunes couples, étudiants, familles qui emménagent ou rénovent). |
| Cibles secondaires | Professionnels qui ouvrent ou rénovent un lieu (cafés, restaurants, boutiques, bureaux, cabinets) et organisateurs d'événements (mariages, fiançailles, anniversaires, séminaires). |
| Solution | Une plateforme IA qui accompagne l'utilisateur **de l'idée jusqu'au dossier de réalisation** : conversation adaptative, moodboard personnalisé, deux simulations visuelles, puis liste d'achats chiffrée, magasins proches et artisans qualifiés. |
| Nom | **FORMORA** (FORM + AURA). |
| Format | Site vitrine + application web (PWA installable sur mobile). |

## Étape 2 : fonctionnalités et originalité

### Trois fonctionnalités clés

1. **Un brief conversationnel avec mémoire.** L'assistant pose une question à la fois (usage, surface, style, ambiance, budget, éléments à garder, gouvernorat). S'il comprend déjà une information dans une phrase libre (« mon salon de 18 m² à Sousse, je garde mon canapé gris »), il la note et **ne repose pas la question**. Il réagit aux contraintes : petit espace → meubles multifonctions ; café trop dense → banquettes murales.
2. **Moodboard puis deux simulations, avec validation humaine.** L'IA compose une planche (palette, matériaux, textures, mobilier, lumière). L'utilisateur l'approuve ou demande une modification (« plus chaleureux », « plus économique », « autre style ») : une version v2, v3… est générée. Ensuite deux visuels : **version A fidèle** au moodboard, **version B variation créative**. L'utilisateur choisit.
3. **Un dossier de réalisation local.** À partir de la simulation choisie : liste des produits et matériaux avec quantités et fourchettes de prix, **« Where to Buy »** (magasins tunisiens filtrés par gouvernorat, catégorie, distance) et **« Find a Professional »** (peintre, électricien, menuisier… avec zone d'intervention et demande de devis). Chaque information porte un **statut de fiabilité**.

### Originalité (valeur ajoutée)

- Les outils existants s'arrêtent à l'image (générateurs de déco IA) ou au produit (sites de meubles). FORMORA **relie les deux** : on ne repart pas avec une jolie image, mais avec un plan d'action chiffré.
- **Ancrage tunisien** : gouvernorats, dinars, artisans locaux, matériaux disponibles ici (zellige, chaux, terre cuite, bois).
- **Les éléments conservés** (canapé, comptoir, machine à café) sont intégrés au projet et retirés de la liste d'achats : on rénove au lieu de tout remplacer.
- **Transparence** : aucun prix ou magasin n'est présenté comme vérifié s'il ne l'est pas.

## Étape 3 : choisir et justifier l'approche IA

**Choix : combinaison Multi-agents + RAG + outils**, avec un orchestrateur et une validation humaine à deux moments clés.

| Agent | Rôle | Pourquoi un agent séparé |
|---|---|---|
| Orchestrateur | Suit l'avancement, passe le relais, garde le brief en mémoire | Le parcours a 6 étapes avec des retours en arrière |
| Analyste | Mène la conversation, extrait les données, repère les contraintes | Compétence de dialogue et de structuration |
| Design | Compose le moodboard et l'ajuste selon les retours | Compétence esthétique (styles, palettes, matières) |
| Visualisation | Génère les deux simulations A et B | Outil de génération d'images |
| Shopping | Extrait les produits, chiffre, cherche les points de vente | RAG sur catalogues et annuaires locaux |
| Professionnels | Identifie les métiers nécessaires et les artisans par zone | Base différente, règles de confidentialité propres |
| Vérification | Contrôle sources, dates, prix, disponibilités ; attribue les statuts | Garde-fou contre l'invention d'informations |

**Pourquoi pas un seul agent ?** Les tâches sont très différentes (dialogue, création visuelle, recherche factuelle, contrôle). Les séparer permet de vérifier chaque sortie et d'éviter qu'un modèle « créatif » invente un magasin.

**Pourquoi le RAG ?** Les prix, magasins et artisans changent : ils ne doivent pas venir de la mémoire du modèle mais d'une **base documentaire à jour**, citée avec sa source et sa date.

**Pourquoi pas de fine-tuning au départ ?** Le prototype fonctionne avec **prompting + RAG + outils**. Le fine-tuning n'aura de sens qu'avec un grand volume de projets validés par les utilisateurs.

## Étape 4 : données, connaissances et outils

| Catégorie | Contenu | Source |
|---|---|---|
| Données utilisateur | Type d'espace, usage, surface, style, ambiance, budget, éléments conservés, gouvernorat, photos de la pièce (optionnel) | Conversation et formulaire |
| Connaissances design | Styles (méditerranéen, scandinave, bohème, industriel, classique chic, moderne), harmonies de couleurs, règles d'ergonomie (m² par place, circulation, lux) | Base RAG rédigée et validée |
| Catalogue produits | Produits, matériaux, fourchettes de prix en DT, date de mise à jour | Partenaires, sites officiels, relevés |
| Annuaire magasins | Nom, catégorie, gouvernorat, adresse publique, horaires, statut de vérification | Sites officiels, annuaires pros, partenaires |
| Annuaire professionnels | Métier, zone d'intervention, type (artisan mobile / entreprise), contact professionnel | Inscription volontaire avec consentement |
| Retours utilisateurs | Moodboards validés ou modifiés, version choisie | Historique anonymisé |

**Outils :** LLM conversationnel (Analyste, Design), générateur d'images (Visualisation), moteur de recherche vectoriel (RAG), géolocalisation et calcul de distances, calculateur de budget, export PDF du dossier, formulaire de demande de devis.

**Statuts de fiabilité affichés :** *vérifiée récemment* · *publiée, non reconfirmée* · *prix estimatif* · *disponibilité non confirmée* · *indisponible*.

## Étape 5 : schéma de fonctionnement

```
Utilisateur ──► [1] Choix de l'espace (maison, café, boutique, événement, bureau, autre)
                     │
                     ▼
              [2] Agent Analyste : questions une par une + mémoire du brief
                     │  brief structuré (surface, style, budget, gouvernorat…)
                     ▼
              [3] Agent Design : moodboard v1 (palette, matériaux, mobilier, lumière)
                     │
                     ▼
              [4] VALIDATION HUMAINE ── « Modifier » ──► moodboard v2, v3…
                     │ « J'approuve »
                     ▼
              [5] Agent Visualisation : simulation A (fidèle) + B (variation)
                     │ l'utilisateur choisit
                     ▼
              [6] Agent Shopping ◄── RAG catalogues ──► Agent Professionnels ◄── RAG annuaire
                     │                                        │
                     └──────────────► Agent Vérification ◄────┘
                                      (sources, dates, statuts)
                                            │
                                            ▼
                           Dossier de réalisation (PDF) : produits, budget,
                           magasins proches, artisans, prochaines étapes
```

L'**Orchestrateur** supervise toutes les étapes et garde le brief en mémoire ; l'utilisateur peut revenir en arrière à tout moment.

## Étape 6 : scénario concret d'utilisation

**Salma, 27 ans, Sousse.** Elle veut refaire son salon de 18 m² avec 6 000 DT et garder son canapé gris.

1. Elle choisit **Maison / Appartement** et écrit : *« Je veux aménager mon salon de 18 m² à Sousse, je garde mon canapé gris. »*
2. L'Analyste note d'un coup **surface, gouvernorat et canapé conservé**, puis signale : « 18 m², c'est un petit espace : meubles multifonctions et rangement vertical. » Il ne pose que les questions manquantes : style (**méditerranéen**), ambiance (**calme**), budget (**6 000 DT**).
3. L'agent Design propose un **moodboard v1** : chaux, sable, bleu Sidi Bou Saïd, olive ; bois clair, zellige, lin, fer forgé ; lumière 3000K. Le canapé gris devient la base neutre.
4. Salma clique **« Modifier » → « Plus chaleureux »** : la v2 passe à un ambre cuivré, ajoute de la laine et une lumière 2700K. Elle **approuve**.
5. Deux simulations : **A** fidèle, **B** avec une niche en arche et une disposition inversée. Elle choisit **B**.
6. Le dossier liste peinture, suspension, lampadaire, rideaux, tapis, coussins, table basse, étagères murales… **Total estimé environ 3 500 DT, dans le budget.** Le canapé est marqué « conservé ».
7. Onglet **Where to Buy** : magasins à Sousse et Monastir, filtrés à 15 km, triés par distance et statut. Onglet **Find a Professional** : peintre et électricien avec leur zone d'intervention ; elle demande un devis au peintre.
8. Elle télécharge le **dossier final en PDF** et l'ordre conseillé des travaux : électricité → peinture → mobilier → textiles.

**Variante professionnelle :** un coffee shop étudiant de 50 m² à Sfax avec 60 places. L'Analyste alerte : 0,8 m² par place, il faut plutôt 1,3 à 1,6 m² ; il propose des banquettes murales. Le budget de 20 000 DT est dépassé : l'agent Shopping propose **trois alternatives moins chères** sur les postes les plus coûteux.

## Étape 7 : contraintes et responsabilité

### Contraintes techniques et économiques

- **Données locales difficiles à obtenir** : beaucoup de magasins tunisiens n'ont pas de catalogue en ligne. Démarrage avec des partenaires volontaires dans 2 ou 3 gouvernorats (Tunis, Sousse, Sfax), puis extension.
- **Mise à jour des prix** : l'inflation rend les prix vite obsolètes. D'où les fourchettes, les dates et les statuts.
- **Coût de génération d'images** : limité à 2 simulations par validation en offre gratuite.
- **Les visuels sont conceptuels** : ils ne remplacent ni un relevé de mesures, ni un plan d'architecte, ni une validation technique (électricité, normes des établissements recevant du public).

### Enjeux éthiques

| Risque | Réponse de FORMORA |
|---|---|
| Inventer un magasin, un prix, un avis | **Règle absolue** : jamais de magasin, adresse, téléphone, prix, disponibilité, professionnel, avis, certification ou partenariat inventés. Sans source, l'information n'apparaît pas. |
| Vie privée des artisans | Un artisan mobile affiche une **zone d'intervention**, jamais son adresse personnelle. Contact professionnel uniquement, avec consentement. |
| Données de l'utilisateur | Photos et plans du logement stockés avec consentement, supprimables, jamais revendus. |
| Publicité déguisée | Les contenus sponsorisés sont **clairement étiquetés** et ne modifient pas le classement par distance et fiabilité. |
| Dépendance à l'IA | L'utilisateur valide le moodboard et choisit la simulation : **l'IA propose, l'humain décide.** |
| Biais de style | Plusieurs styles proposés, y compris locaux (méditerranéen, artisanal tunisien), pas seulement les tendances occidentales. |

## Stratégie marketing digital

| Levier | Action |
|---|---|
| Positionnement | « De l'inspiration au chantier, sans se perdre. » Le seul outil qui relie idée, budget et artisans en Tunisie. |
| Instagram & Pinterest | Avant / après, moodboards par style, carrousels « 3 idées pour un salon de 15 m² ». |
| TikTok | Vidéos « je transforme ma chambre avec 3 000 DT » et transformations en accéléré. |
| Facebook | Groupes déco et immobilier ; communauté d'artisans. |
| SEO / GEO | Mots-clés : *décoration salon Tunisie*, *aménagement café Sousse*, *idée déco petit appartement*, *artisan peintre Tunis*. Pages par gouvernorat et par style, rédigées pour être citées par les moteurs IA. |
| Publicité | Google Ads sur les recherches « déco / aménagement + ville », Meta Ads ciblant les nouveaux mariés et les déménagements, **retargeting** des visiteurs qui ont créé un moodboard sans finir. |
| Partenariats | Magasins de déco, quincailleries, loueurs événementiels, influenceurs déco tunisiens. |

**Tunnel :** Awareness (vidéos avant/après) → Consideration (moodboard gratuit) → Conversion (création de compte) → Activation (premier dossier complet) → Action (devis demandé, achat en magasin) → Retention (nouvelle pièce, nouvel événement) → Referral (partage du moodboard, parrainage).

**KPI :** visiteurs uniques, taux de démarrage du chat, taux de moodboards validés, nombre de dossiers terminés, demandes de devis envoyées, taux de conversion gratuit → premium, CAC, rétention à 30 jours, NPS.

**Modèle économique :** freemium (1 projet, 2 simulations) ; **Premium** pour les particuliers (projets illimités, plus de variations, export HD) ; **offre Pro** pour cafés, boutiques et organisateurs (plusieurs espaces, plans de capacité) ; **partenariats** magasins et artisans (mise en avant **étiquetée « sponsorisé »**, commission sur devis).

## Checklist finale

- [x] Problème réel et cible claire (particuliers, professionnels, événements)
- [x] Trois fonctionnalités et une originalité défendable
- [x] Approche IA justifiée : multi-agents + RAG + outils, validation humaine
- [x] Données, connaissances et outils listés avec leurs sources
- [x] Schéma de fonctionnement complet
- [x] Scénario concret (Salma, Sousse) et variante pro (café à Sfax)
- [x] Contraintes, éthique et règle de non-invention
- [x] Stratégie marketing, tunnel, KPI, modèle économique
- [x] Démo interactive en ligne : formora-tn.vercel.app

## Préparation à l'oral : réponses courtes

**« En une phrase, c'est quoi FORMORA ? »** Une plateforme IA qui transforme une idée d'aménagement en dossier concret : moodboard, simulation, liste d'achats, magasins proches et artisans.

**« Pourquoi plusieurs agents et pas un seul chatbot ? »** Parce que dialoguer, créer une image, chercher un prix et vérifier une source sont des métiers différents. Un agent Vérification séparé empêche l'agent créatif d'inventer un magasin.

**« Pourquoi le RAG ? »** Les prix et les magasins changent. Ils doivent venir d'une base à jour, avec une source et une date, pas de la mémoire du modèle.

**« Et si l'information n'existe pas ? »** Elle n'est pas affichée, ou elle est marquée « prix estimatif » ou « disponibilité non confirmée ». Dans la démo, les magasins sont volontairement étiquetés « exemple fictif ».

**« Où est l'humain ? »** À deux moments : il valide (ou modifie) le moodboard, et il choisit entre les simulations A et B. L'IA propose, l'utilisateur décide.

**« Quelle différence avec Pinterest ou un générateur d'images ? »** Pinterest inspire, le générateur dessine. FORMORA va jusqu'au budget, aux magasins et aux artisans de votre gouvernorat.

**« Comment gagnez-vous de l'argent ? »** Freemium, premium, offre pro et partenariats clairement étiquetés comme sponsorisés.

**« Le plus grand risque ? »** La qualité des données locales. On commence petit, avec des partenaires vérifiés dans 2 ou 3 gouvernorats.

**« Montrez-nous. »** Sur la démo, bouton **« ▶ Scénario : un salon à Sousse »** : tout le parcours se joue en une minute.
