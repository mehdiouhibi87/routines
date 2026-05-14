# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable
## Dernière mise à jour : 14 mai 2026

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script Google Sheets (recommandé) — chargement immédiat + API France Travail |
| `offres_trouvees_manuellement.csv` | 18 offres & pistes collectées |

---

## Offres prioritaires identifiées (À postuler maintenant)

| Entreprise | Poste | Ville | Lien | Contact |
|---|---|---|---|---|
| **Crescendo Restauration** | Directeur Régional (Jules & John) | Bordeaux | [Postuler](https://www.crescendo-restauration.fr/offre-emploi-directeur-regional-jules-john-region-sud-3454.html) | Via site |
| **Crescendo Restauration** | Directeur de Restaurant (JJ Thouaré) | Thouaré-sur-Loire (44) | [Postuler](https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-jj-thouare/) | Via site |
| **Ferre Hotels** | Directeur des Opérations Multi-sites | Rennes (siège) | [Voir sur Adzuna](https://www.adzuna.fr/details/5670464466) | rh-hotellerie@ferre-hotels.fr |
| **API Restauration** | Directeur de Restauration H/F | Charente Limousine | [Voir offres](https://www.apirecrute.com/jobs) | Via site |
| **Macarons Recrutement** | Directeur d'Exploitation Restaurant Étoilé | Bretagne | [Postuler](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) | Cabinet CHR |
| **Talentup** | Directeur des Opérations Restauration H/F | Le Mans / Ouest | [Postuler](https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html) | Via site |

---

## Option 1 — Google Apps Script (Recommandé, 5 min)

### Sans API France Travail (immédiat)

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant, coller `google_apps_script.js`
4. Cliquer **▶ Exécuter** → `loadManualOffers`
5. Autoriser → **12 offres pré-identifiées chargées en 10 secondes**

### Avec API France Travail (18 départements, 2 min de setup)

1. Aller sur [francetravail.io](https://francetravail.io/data/api) → compte gratuit
2. **Mes applications** → **Créer une application** → ajouter "Offres d'emploi v2"
3. Copier `CLIENT_ID` et `CLIENT_SECRET`
4. Dans le script, remplacer :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
5. Cliquer **▶ Exécuter** → `runAll`
6. Résultat : 2 onglets — offres pré-chargées + offres API en temps réel

### Ce que vous obtenez dans le Google Sheet

- Poste, Entreprise, Enseigne, Ville, Département, Région
- Type de contrat, Salaire, Date de publication
- Lien cliquable vers l'offre
- Contact direct si disponible
- **Code couleur par statut** : vert (à postuler) / jaune (à vérifier) / bleu (à explorer)
- Filtres sur toutes les colonnes

---

## Option 2 — Import CSV immédiat

1. Ouvrir Google Sheets → **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
2. Séparateur : **virgule**
3. Toutes les offres s'affichent instantanément

---

## Offres à explorer activement

| Entreprise | Action recommandée | Lien |
|---|---|---|
| **Sodexo** | Filtrer "Directeur Régional" → Région Ouest | [Sodexo Carrières](https://sodexo-recrute.talent-soft.com/) |
| **Elior** | Filtrer sur Bretagne / Pays de Loire / Nouvelle-Aquitaine | [Elior Recrutement](https://www.elior.fr/rejoignez-nous/offres-emploi) |
| **Autogrill** | Contacter DRH région Ouest | [Autogrill Jobs](https://www.autogrill.fr/fr/content/autogrill-recrute) |
| **Compass Group** | Directeur de Secteur restauration collective | [Compass Careers](https://www.compass-group.fr/recrutement) |
| **Adalios Hospitalité** | Directeur établissement Bordeaux → multi-sites 2027 | [Indeed Adalios](https://fr.indeed.com/cmp/Adalios) |
| **Michael Page** | Réf JN-012025-6633671 — à confirmer | [Michael Page](https://www.michaelpage.fr/job-detail/directeur-de-la-restauration-hf/ref/jn-012025-6633671) |

---

## Cabinets de recrutement spécialisés à contacter

| Cabinet | Spécialité | Contact |
|---|---|---|
| **RESO 35** (Rennes) | CHR Bretagne | [resofrance.fr](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) |
| **RESO 44** (Nantes) | CHR Loire-Atlantique | [resofrance.fr](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) |
| **Macarons Recrutement** | CHR haut de gamme | [macarons-recrutement.com](https://www.macarons-recrutement.com) |
| **Michael Page** | Cadres hôtellerie-restauration | [michaelpage.fr](https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme) |

---

## Flux à surveiller (nombreuses offres, filtrer)

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **LinkedIn** | [Directeur des Opérations France](https://fr.linkedin.com/jobs/directeur-des-operations-emplois) | 1 000+ |
| **Hellowork** | [Dir. restaurant Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html) | 35+ |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme** (Ferre Hotels, Accor...)
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**
- Directeur de zone — **distribution automatique / vending**

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche.

---

## Fourchette salariale observée

| Niveau | Salaire brut annuel |
|---|---|
| Directeur de restaurant (mono-site) | 32 000 – 45 000 € |
| Directeur régional (5–15 sites) | 45 000 – 70 000 € |
| Directeur des opérations (multi-régions) | 55 000 – 85 000 € |
| API Restauration (offre Charente) | **39 000 – 42 000 €** (confirmé) |
