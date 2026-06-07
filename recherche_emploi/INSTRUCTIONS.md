# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | 18 départements | Restauration + transposable

---

## Ce qui est fourni

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script auto Google Sheets — API France Travail officielle |
| `offres_trouvees_manuellement.csv` | 23 offres & sources collectées manuellement |

---

## Option 1 — Script automatique Google Sheets (recommandé)

> Recherche automatique sur **France Travail** (API officielle, gratuite) dans **18 départements**.
> Se relance automatiquement chaque matin à 8h si activé.

### Étape 1 — Identifiants API France Travail (5 min, 100% gratuit)

1. Aller sur **[francetravail.io/data/api](https://francetravail.io/data/api)**
2. Créer un compte (email + mot de passe)
3. Aller dans **Mes applications** → **Créer une application**
4. Cocher l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET` générés

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer tout le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Aux lignes 20-21, remplacer :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **Enregistrer** (Ctrl+S)

### Étape 3 — Lancer la recherche

1. Retourner dans le Google Sheet
2. Rafraîchir la page → un menu **🔍 Recherche Emploi** apparaît
3. Cliquer **▶ Lancer la recherche maintenant**
4. Accepter les permissions Google → patienter ~2-3 min
5. Les offres apparaissent dans l'onglet **🔍 Offres Emploi**

### Ce que tu obtiens

**Onglet 🔍 Offres Emploi :**
- Titre du poste, Entreprise, Ville, Département
- Type de contrat (CDI / CDD)
- Salaire Min / Max (quand communiqué)
- Date de publication, Lien cliquable vers l'offre
- Extrait de description, Secteur (Restauration / Transposable)
- Filtres automatiques sur toutes les colonnes

**Onglet 📊 Tableau de bord :**
- Stats de recherche
- Liens directs vers toutes les plateformes majeures
- Liens vers les groupes recruteurs (Elior, Sodexo, Bertrand, etc.)
- Mots-clés pour tes candidatures

### Mise à jour automatique quotidienne

Menu **🔍 Recherche Emploi** → **⏰ Activer mise à jour quotidienne (8h)**
→ Chaque matin, le sheet se met à jour sans intervention.

---

## Option 2 — Import CSV immédiat (sans API)

Le fichier `offres_trouvees_manuellement.csv` contient **23 offres et sources** prêtes.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule** — Remplacer la feuille actuelle

---

## Départements couverts (18)

| Région | Départements |
|---|---|
| **Bretagne** | Finistère (29), Côtes-d'Armor (22), Morbihan (56), Ille-et-Vilaine (35) |
| **Pays de la Loire** | Loire-Atlantique (44), Vendée (85), Maine-et-Loire (49), Sarthe (72), Mayenne (53) |
| **Poitou-Charentes** | Deux-Sèvres (79), Vienne (86), Charente-Maritime (17), Charente (16) |
| **Nouvelle-Aquitaine** | Haute-Vienne (87), Corrèze (19), Dordogne (24), Lot-et-Garonne (47), Gironde (33) |

---

## Plateformes à consulter manuellement (anti-scraping)

Ces sites ont des protections anti-robots mais sont très actifs :

| Plateforme | Lien direct | Volume estimé |
|---|---|---|
| **LinkedIn** | [Dir. restaurant Nantes](https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes) | 21 actives |
| **LinkedIn** | [Dir. opérations France](https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois) | 1 000+ |
| **Hellowork** | [Dir. restaurant Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html) | 100+ |
| **Hellowork** | [Dir. restaurant Bordeaux](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-ville_bordeaux-33000.html) | 250+ |
| **Indeed** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Indeed** | [Dir. restaurant Nantes](https://fr.indeed.com/q-directeur-de-restaurant-l-nantes-(44)-emplois.html) | 200+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |
| **France Travail** | [Dir. restaurant](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) | National |
| **Macarons Recrutement** | [macarons-recrutement.com](https://www.macarons-recrutement.com) | Cabinet spé. CHR |
| **Carrière Restauration** | [carriere-restauration.com](https://www.carriere-restauration.com/Res/home) | Spécialisé |
| **Welcome to the Jungle** | [Hôtellerie Bretagne CDI](https://www.welcometothejungle.com/fr/pages/emploi-cdi-hotellerie-restauration-bretagne) | CDI uniquement |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |

---

## Groupes recruteurs actifs dans ta zone

| Groupe | Secteur | Lien recrutement |
|---|---|---|
| **Elior** | Restauration collective | [elior.fr/rejoignez-nous/offres-emploi](https://www.elior.fr/rejoignez-nous/offres-emploi) |
| **Sodexo** | Restauration collective | [sodexo-recrute.talent-soft.com](https://sodexo-recrute.talent-soft.com/) |
| **Compass Group** | Restauration collective | [recrute.compass-group.fr](https://recrute.compass-group.fr/fr/annonces) |
| **Bertrand Hospitality** | Brasseries / Hôtels | [recrutement.bertrand-hospitality.com](https://recrutement.bertrand-hospitality.com/fr/annonces) |
| **McDonald's** | Restauration rapide | [mcdonalds-recrute.fr](https://www.mcdonalds-recrute.fr/offres-emploi-mcdonalds) |
| **Burger King** | Restauration rapide | [emploi.burgerking.fr](https://emploi.burgerking.fr/) |
| **KFC** | Restauration rapide | [kfcrecrute.postule.fr](https://kfcrecrute.postule.fr/) |
| **SEG Holding** | O'Tacos / G La Dalle (Nantes) | Via LinkedIn |

---

## Profil transposable hors restauration

Ton profil (management multi-sites, développement, opérations) correspond aussi à :

| Secteur | Intitulés ciblés |
|---|---|
| Hôtellerie / Tourisme | Directeur d'exploitation, Directeur multi-hôtels |
| Retail / Grande distribution | Directeur régional, Directeur de zone |
| Services à la personne / Santé | Directeur opérationnel, Directeur multi-établissements |
| Coiffure / Beauté / Fitness | Directeur de réseau, Directeur multi-franchises |
| Enseignes franchise | Directeur des opérations réseau |

Activer `INCLURE_SECTEURS_TRANSPOSABLES = true` dans le script pour élargir.

---

## Fourchettes salariales indicatives (cadres / direction)

| Niveau | Périmètre | Salaire brut annuel |
|---|---|---|
| Directeur de restaurant | 1 établissement | 35 000 – 50 000 € |
| Directeur multi-sites | 3-8 établissements | 50 000 – 75 000 € |
| Directeur des opérations | 8-20 établissements | 70 000 – 110 000 € |
| Directeur régional | 20-40 établissements | 90 000 – 140 000 € |

*Source : estimations marché 2025-2026, variables et avantages en nature non compris.*
