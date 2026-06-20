# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable
## Mise à jour : 20 juin 2026

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 24 offres collectées — juin 2026 |

---

## Option 1 — Script automatique Google Sheets (recommandé)

> Recherche sur **France Travail** (18 départements) + **offres manuelles** (cabinets, groupes, agrégateurs).
> Crée **2 onglets** dans le sheet : offres automatiques + sources externes.

### Étape 1 — Identifiants API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Installer dans Google Sheets

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~2 min

### Ce que ça produit

**Onglet 🤖 France Travail (auto)** :
- Titre, Entreprise, Ville, Département, Contrat, Salaire Min/Max, Date, Lien cliquable, Description

**Onglet 🔍 Sources externes** :
- 8 offres ciblées juin 2026 : Crescendo Restauration, Sodexo, Elior, RESO, Macarons, APEC, PVG Group...

### Option bonus — Relance automatique hebdomadaire

Dans le menu **🔍 Recherche Emploi** → **Activer relance auto (lundi 8h)**
→ Le sheet se met à jour tout seul chaque semaine.

**18 départements couverts :** Finistère · Côtes-d'Armor · Morbihan · Ille-et-Vilaine · Loire-Atlantique · Vendée · Maine-et-Loire · Sarthe · Mayenne · Deux-Sèvres · Vienne · Charente-Maritime · Charente · Haute-Vienne · Corrèze · Dordogne · Lot-et-Garonne · Gironde

**12 critères de recherche :** directeur opérations restauration · multi-sites · exploitation · régional · restauration collective · groupe · hôtellerie · multi-établissements · retail...

---

## Option 2 — Importation CSV immédiate (sans API)

Le fichier `offres_trouvees_manuellement.csv` contient **24 offres** collectées en juin 2026.

1. Ouvrir Google Sheets → **Fichier** → **Importer**
2. Choisir `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**

---

## Offres clés identifiées (juin 2026)

| Poste | Entreprise | Zone | Lien |
|---|---|---|---|
| **Directeur Régional** (Jules & John) | Crescendo Restauration | Bordeaux | [Voir](https://www.jobintree.com/emplois/80164573.html) |
| **Directeur Exploitation** Cuisine Centrale | Sodexo | Bordeaux / Nantes | [Indeed](https://fr.indeed.com/q-directeur-site-sodexo-emplois.html) |
| **Directeur de Site** | Elior Groupe | Nantes (44) | [Indeed](https://fr.indeed.com/q-elior-groupe-l-nantes-(44)-emplois.html) |
| **Directeur Restaurant/Hôtel** (CHR haut-de-gamme) | Macarons Recrutement | Bretagne | [Macarons](https://www.macarons-recrutement.com/en/offres-demploi/) |
| **Dir. Exploitation** (cabinet CHR Rennes) | RESO 35 | Rennes (35) | [RESO](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) |
| **Dir. Exploitation** (cabinet CHR Nantes) | RESO 44 | Nantes (44) | [RESO](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) |
| **Dir. Multi-établissements** | PVG Group | Ouest France | [L'HR](https://www.lhotellerie-restauration.fr/emploi-directeur-regional) |

---

## Plateformes à consulter régulièrement

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. restaurant Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html) | 148+ |
| **Hellowork** | [Dir. opérations France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html) | 150+ |
| **Indeed Nantes** | [Dir. opérations Nantes](https://fr.indeed.com/Nantes-(44)-Emplois-Directeur-Des-Op%C3%A9rations) | 200+ |
| **Indeed Bordeaux** | [Dir. multi-sites Bordeaux](https://fr.indeed.com/q-directeur-multi-sites-l-bordeaux-(33)-emplois.html) | 25+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |
| **France Travail** | [Dir. restaurant national](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) | National |
| **L'Hôtellerie-Restauration** | [Dir. régional](https://www.lhotellerie-restauration.fr/emploi-directeur-regional) | Spécialisé |
| **Macarons Recrutement** | [Cabinet CHR](https://www.macarons-recrutement.com/en/offres-demploi/) | CHR haut-de-gamme |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- **Directeur régional** — retail / grande distribution
- **Directeur des opérations** — hôtellerie / tourisme / wellness
- **Directeur d'exploitation** — services à la personne / santé
- **Directeur multi-sites** — coiffure / beauté / fitness / pharmacie

Pour élargir la recherche, ajoutez ces termes dans le script (`MOTS_CLES`) :
```
'directeur régional retail multi-sites',
'directeur exploitation services',
'directeur d\'unités hôtellerie',
```
