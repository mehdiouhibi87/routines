# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 19 offres/pistes collectées manuellement |

---

## Option 1 — Script automatique dans Google Sheets (recommandé)

Le script interroge l'**API officielle France Travail** (ex Pôle Emploi) sur **18 départements** et **15 mots-clés** (restauration + domaines transposables).

### Étape 1 — Obtenir les identifiants API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io/data/api](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. Aller dans **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer les deux lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~3 min

### Résultat obtenu dans le Sheet

| Colonne | Contenu |
|---|---|
| Titre du poste | Intitulé exact |
| Entreprise | Nom ou "Non communiqué" |
| Ville | Lieu de travail |
| Département | Zone géographique (parmi les 18) |
| Contrat | CDI, CDD, Intérim... |
| Salaire Min / Max | Si renseigné |
| Publié le | Date |
| Voir l'offre | Lien cliquable direct |
| Description | Extrait 350 caractères |

**Fonctionnalités :**
- Filtres automatiques sur toutes les colonnes
- Lignes alternées pour la lisibilité
- Archivage automatique des résultats précédents
- Déduplication des offres (une seule fois par offre)
- Gestion des erreurs (rate limit, token expiré)
- Déclencheur hebdomadaire optionnel (chaque lundi 8h)

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

**15 mots-clés :** Restauration (cœur) + Hôtellerie + Retail + Services (transposable)

### Activer la recherche hebdomadaire automatique

Après avoir lancé une première recherche manuelle :
- Menu **Recherche Emploi** (en haut du Sheet) → **Activer la recherche automatique (lundi 8h)**
- Ou lancer `setupWeeklyTrigger` depuis Apps Script

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **19 offres/pistes** identifiées manuellement.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**
4. Cliquer sur les liens de la colonne **URL** pour accéder aux offres

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **Macarons Recrutement** | [Toutes les offres (spécialisé CHR)](https://www.macarons-recrutement.com/offres-demploi/) | Cabinet spécialisé restauration/hôtellerie |
| **LinkedIn** | [Dir. restauration France](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois) | 1 000+ offres |
| **Hellowork** | [Dir. opérations (toute France)](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html) | 250+ offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Indeed Bretagne** | [Directeur Bretagne](https://fr.indeed.com/q-directeur-l-bretagne-emplois.html) | 100+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **Restaff** | [restaff.fr](https://www.restaff.fr/) | Nantes, Bordeaux, Paris |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional ouest |
| **Hart Recrutement** | [hart-recrutement.com](https://hart-recrutement.com/) | Niort, Angoulême, Poitiers, La Rochelle |
| **ADEIS RH** | [adeis-rh.com/offres-emploi/offres](https://www.adeis-rh.com/offres-emploi/offres) | Nantes, Brest, Rennes, Angers |

---

## Offres directes identifiées à postuler maintenant

| Poste | Entreprise | Lieu | Lien |
|---|---|---|---|
| Directeur d'Exploitation Restaurant Étoilé & Multi-Activités | Non communiqué | Bretagne | [Macarons Recrutement](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |
| Directeur d'Exploitation - Moulin de Rosmadec | Moulin de Rosmadec | Bretagne (Finistère) | [Macarons Recrutement](https://www.macarons-recrutement.com/directeur-dexploitation-moulin-de-rosmadec-en-bretagne/) |
| Directeur des Opérations Restauration (H/F) | Groupe international franchisé | Le Mans / Ouest | [Talentup](https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html) |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement commercial) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**
- Animateur réseau — **franchises tous secteurs**

Ces termes sont déjà inclus dans les 15 mots-clés du script.
