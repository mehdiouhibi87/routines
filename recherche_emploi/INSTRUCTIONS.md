# 🔍 Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & domaines transposables

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | ⭐ Script Google Sheets — **recommandé** |
| `offres_trouvees_manuellement.csv` | 20 offres collectées lors de la veille initiale |
| `cabinets_recrutement.csv` | 12 cabinets spécialisés à contacter directement |

---

## 🚀 Option 1 — Google Sheets automatique (recommandé)

Le script génère **3 onglets** dans votre Google Sheet :

| Onglet | Contenu |
|---|---|
| 📋 **Offres API** | Offres fraîches via France Travail (18 depts, 9 critères de recherche) |
| 📌 **Offres Manuelles** | 20 offres trouvées lors de la veille initiale |
| 🏢 **Cabinets** | 12 cabinets de recrutement spécialisés |

### Étape 1 — Créer des identifiants API France Travail (5 min, gratuit)

1. Aller sur **[francetravail.io/data/api](https://francetravail.io/data/api)**
2. Créer un compte (gratuit, immédiat)
3. Aller dans **Mes applications** → **Créer une application**
4. Nommer l'application (ex: "Recherche emploi")
5. Ajouter l'API : **"Offres d'emploi v2"**
6. Copier le `CLIENT_ID` et le `CLIENT_SECRET` générés

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet** : [sheets.new](https://sheets.new)
2. Menu **Extensions** → **Apps Script**
3. Effacer tout le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer en haut du script :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';      ← remplacer
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  ← remplacer
   ```
6. Cliquer sur **▶ Exécuter** → choisir `lancer`
7. Autoriser les permissions (une seule fois)
8. Attendre ~3 minutes

### Résultat attendu

- **Onglet "📋 Offres API"** : toutes les offres France Travail en cours dans les 18 départements (Finistère → Gironde), filtrées sur vos mots-clés
- **Onglet "📌 Offres Manuelles"** : 20 offres trouvées lors de la veille avec liens directs
- **Onglet "🏢 Cabinets"** : 12 cabinets spécialisés avec liens et notes

> 💡 **Astuce** : Ajoutez un déclencheur temporel (menu Apps Script → Déclencheurs → Chaque semaine) pour actualiser automatiquement les offres.

---

## 📥 Option 2 — Importation CSV directe

1. Ouvrir [Google Sheets](https://sheets.new)
2. **Fichier** → **Importer** → sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule** | Importer
4. Répéter pour `cabinets_recrutement.csv` dans un 2ème onglet

---

## 🗺️ Zones couvertes (18 départements)

| Bretagne | Pays de la Loire | Charentes / Poitou | Nouvelle-Aquitaine |
|---|---|---|---|
| 29 — Finistère (Brest) | 44 — Loire-Atlantique (Nantes) | 17 — Charente-Maritime (La Rochelle) | 33 — Gironde (Bordeaux) |
| 22 — Côtes-d'Armor (St-Brieuc) | 85 — Vendée | 16 — Charente (Angoulême) | 24 — Dordogne |
| 56 — Morbihan (Vannes) | 49 — Maine-et-Loire (Angers) | 86 — Vienne (Poitiers) | 47 — Lot-et-Garonne |
| 35 — Ille-et-Vilaine (Rennes) | 72 — Sarthe (Le Mans) | 79 — Deux-Sèvres (Niort) | 19 — Corrèze (Brive) |
| | 53 — Mayenne (Laval) | 87 — Haute-Vienne (Limoges) | |

---

## 🎯 Offres phares identifiées lors de la veille

| Entreprise | Poste | Zone | Lien |
|---|---|---|---|
| **CRESCENDO RESTAURATION** | Directeur Régional | Bordeaux (33) | [bordeaux-emplois.com](https://www.bordeaux-emplois.com/emplois/78719614.html) |
| **CRESCENDO RESTAURATION** | Directeur de Restaurant | Dordogne (24) | [hellowork.com](https://www.hellowork.com/fr-fr/emplois/65044949.html) |
| **IZEE Restaurants** | Directeur Restaurant (14 établissements) | Brest (29) | [brest-emplois.com](https://www.brest-emplois.com/emplois/72716383.html) |
| **Confidentiel** | Directeur Régional RHF | Blanquefort (33) | [Indeed](https://fr.indeed.com/q-directeur-r%C3%A9gional-l-pessac-(33)-emplois.html) |
| **LeaderIA (Cabinet)** | Directeur des Opérations Restauration | National | [leaderia.com](https://leaderia.com/offres-emploi/job/354-SC/) |
| **Via BFI Partners** | Directeur de Région | Bordeaux (33) | [bordeaux-emplois.com](https://www.bordeaux-emplois.com/emplois/69827116.html) |
| **CROUS Nantes** | Directeur Unité Restauration | Nantes (44) | [service-public.fr](https://choisirleservicepublic.gouv.fr/offre-emploi/-directeur-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2025-2055868/) |
| **Macarons Recrutement** | Directeur Exploitation Restaurant Étoilé | Bretagne | [macarons-recrutement.com](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |

---

## 🏢 Cabinets à contacter en priorité

1. **[Lobster Recrutement](https://www.lobster-recrutement.com/cabinet/nantes)** — Nantes — N°1 CHR France
2. **[Macarons Recrutement](https://www.macarons-recrutement.com)** — Bretagne — Spécialisé CHR Bretagne
3. **[LeaderIA](https://leaderia.com)** — Paris — 100% restauration
4. **[Michael Page HRT](https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme)** — National
5. **[Hunteo](http://www.hunteo.fr/offres-emplois/)** — Pays-Loire / Bretagne
6. **[Signature Hospitality](https://signature-hospitality.fr)** — National confidentiel

---

## 🔗 Plateformes à surveiller régulièrement

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 21-35 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **Glassdoor** | [Dir. opérations restauration](https://www.glassdoor.fr/Emploi/directeur-g%C3%A9n%C3%A9ral-des-op%C3%A9rations-de-restauration-emplois-SRCH_KO0%2C48.htm) | + données salaires |

---

## 💡 Domaines transposables — mots-clés à ajouter

Votre profil (management, multi-sites, développement) s'adapte à :

| Secteur | Mots-clés à ajouter dans le script |
|---|---|
| **Hôtellerie** | `directeur exploitation hôtel`, `directeur régional hôtellerie` |
| **Retail / Distribution** | `directeur régional retail`, `directeur exploitation magasins` |
| **Services à la personne / Santé** | `directeur multi-sites services`, `directeur exploitation EHPAD` |
| **Coiffure / Beauté / Fitness** | `directeur régional réseau franchises`, `directeur développement franchises` |
| **Restauration collective** | `directeur restauration collective`, `responsable multi-sites restauration` |

---

*Généré le 27 mai 2026 — Zones : Bretagne, Pays de la Loire, Poitou-Charentes, Nouvelle-Aquitaine*
