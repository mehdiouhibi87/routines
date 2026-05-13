# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 19 offres collectées + classées par priorité |

---

## Option 1 — Offres prioritaires SANS API (immédiat, 2 min)

> Pas besoin d'API. Juste copier-coller le script et cliquer.

1. Ouvrir un **nouveau Google Sheet**
2. **Extensions** → **Apps Script** → Coller le contenu de `google_apps_script.js`
3. Cliquer sur ▶ **`addManualOffers`**
4. Autoriser → l'onglet **🎯 Offres Prioritaires** se remplit automatiquement

Vous obtenez immédiatement les **8 offres les plus pertinentes** identifiées, avec liens cliquables.

---

## Option 2 — Recherche automatique complète (avec API France Travail)

> Recherche dans **18 départements** sur France Travail (ex Pôle Emploi).

### Étape 1 — Obtenir les identifiants API (5 min, gratuit)

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. **Extensions** → **Apps Script** → Coller `google_apps_script.js`
3. Remplacer dans le script :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
4. **▶ Exécuter** → `searchAll` (ou via le menu 🔍 qui apparaît)
5. Autoriser les permissions → Attendre ~3-4 min

### Résultat : 3 onglets créés automatiquement

| Onglet | Contenu |
|---|---|
| 🎯 **Offres Prioritaires** | 8 offres identifiées manuellement, liens directs |
| 🍽️ **Offres Emploi** | Toutes les offres restauration France Travail (18 depts) |
| 🔄 **Postes Transposables** | Directeur régional retail / services / tourisme |

**18 départements couverts :** Finistère (29), Côtes-d'Armor (22), Morbihan (56), Ille-et-Vilaine (35), Loire-Atlantique (44), Vendée (85), Maine-et-Loire (49), Sarthe (72), Mayenne (53), Deux-Sèvres (79), Vienne (86), Charente-Maritime (17), Charente (16), Haute-Vienne (87), Corrèze (19), Dordogne (24), Lot-et-Garonne (47), Gironde (33)

---

## Offres identifiées — Top Priorités

| Entreprise | Poste | Zone | Lien |
|---|---|---|---|
| **CRESCENDO RESTAURATION** | Directeur Régional CDI | Bordeaux (33) | [bordeaux-emplois.com](https://www.bordeaux-emplois.com/emplois/78719614.html) |
| **SODEXO** | Management Opérationnel (x17) | Ouest France | [sodexo-recrute.talent-soft.com](https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612) |
| **ELIOR** | Directeur Régional Restauration Collective | Bretagne/PDL | [elior-coll.profils.org](https://elior-coll.profils.org/) |
| **Macarons Recrutement** | Dir. Exploitation Restaurant Étoilé | Bretagne | [macarons-recrutement.com](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |
| **APEC** | Responsable Régional Bretagne+PDL+Normandie | Multi-régions | [apec.fr](https://cadres.apec.fr/offres-emploi-cadres/0_0_0_161672377W__________offre-d-emploi-responsable-regional-e-bretagne-pays-de-loire-et-normandie-h-f-.html) |
| **Groupe international** | Dir. Opérations Restauration | Le Mans/Ouest | [talentup.com](https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html) |

---

## Cabinets de recrutement spécialisés à contacter

| Cabinet | Spécialité | Zone | Contact |
|---|---|---|---|
| **Lobster Recrutement** | CHR (Cafés-Hôtels-Restaurants) | Nantes + Grand Ouest | [lobster-recrutement.com](https://www.lobster-recrutement.com/cabinet/nantes) |
| **Macarons Recrutement** | Restauration gastronomique | France | [macarons-recrutement.com](https://www.macarons-recrutement.com) |
| **RESO 44** | Hôtellerie-Restauration | Nantes | [resofrance.fr](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) |
| **RESO 35** | Hôtellerie-Restauration | Rennes | [resofrance.fr](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) |
| **Restaff** | Restauration (tous postes) | Nantes/Bordeaux | [restaff.fr](https://www.restaff.fr/) |
| **Michael Page** | Direction / Cadres CHR | Grand Ouest | [michaelpage.fr](https://www.michaelpage.fr/recrutement/h%C3%B4tellerie-restauration-tourisme) |
| **Hays** | Direction générale | Bordeaux/Nantes | [hays.fr](https://www.hays.fr/recherche-emploi/bordeaux-offre) |
| **Sarthou & Associés** | Executive Search | Bordeaux | [sarthouassocies-executive.com](https://www.sarthouassocies-executive.com) |

---

## Plateformes à surveiller (alertes à activer)

| Plateforme | Lien direct | Nb offres |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14-50 actives |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Hellowork** | [Dir. opérations France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html) | 250+ |
| **L'Hôtellerie-Restauration** | [Direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé |
| **APEC** | [Dir. ops restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional |

---

## Profil transposable hors restauration

Votre profil (management multi-sites, développement, gestion P&L) correspond aussi à :

- **Directeur régional** — retail / grande distribution (Décathlon, Fnac, Carrefour...)
- **Directeur des opérations** — hôtellerie / tourisme
- **Directeur d'exploitation** — services à la personne / santé / EHPAD
- **Directeur multi-sites** — coiffure / beauté / fitness (René Furterer, Basic Fit...)
- **Directeur régional** — franchise / réseau de points de vente

Le script recherche aussi ces postes dans l'onglet **🔄 Postes Transposables**.
