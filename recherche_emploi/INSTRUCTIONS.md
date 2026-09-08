# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé — flux continu via API France Travail) |
| `offres_trouvees_manuellement.csv` | Première salve d'offres collectées |
| `offres_2026-09-08.csv` | **Refresh du 8 sept. 2026** — 30 offres/pistes concrètes (Brest → Bordeaux) |

> ⚠️ Note technique : la routine planifiée ne peut **pas écrire directement dans Google Sheets** (aucun connecteur OAuth Google Sheets côté serveur). Elle fournit des CSV horodatés à importer + le script Apps Script pour l'automatisation côté ton compte Google.

---

## Option 1 — Script automatique (Google Apps Script)

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements**.

### Étape 1 — Obtenir les identifiants API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. Aller dans **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer les lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~2 min

### Résultat obtenu

Le sheet se remplira automatiquement avec :
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

---

## Option 2 — Importation CSV immédiate (rapide, sans compte API)

Deux fichiers CSV sont prêts à importer :
- `offres_2026-09-08.csv` — refresh du 8 sept. 2026 (30 offres/pistes concrètes)
- `offres_trouvees_manuellement.csv` — recherche initiale

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → sélectionner le CSV
3. Séparateur : virgule
4. Emplacement : **Créer une nouvelle feuille** (pour garder les 2 CSV côte à côte)

### Top offres du refresh 2026-09-08 à examiner en priorité
- **Sodexo — Directeur d'Exploitation Multisites Brest** (Réf 2026-52669, publiée 04/09/2026)
- **Crescendo Restauration — Directeur régional Jules & John Bordeaux** (10 restos)
- **Elior — Directeur du développement Nouvelle-Aquitaine** (~75 k€ + primes)
- **Rosmadec — Directeur d'Exploitation Restaurant Étoilé + Expansion multi-activités Pont-Aven**
- **Le Village Gourmand — Directeur des Opérations 3 restaurants Nantes** (~60 collab.)
- **Workyn — Directeur de restaurant Brest** (3 200 – 3 400 € fixe + primes)

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé restauration |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche.
