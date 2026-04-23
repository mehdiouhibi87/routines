# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & domaines transposables

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 16 offres collectées manuellement — import immédiat |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ RECOMMANDÉ

> Recherche automatique sur **France Travail** dans **18 départements**.
> Produit **2 onglets** : Restauration + Autres secteurs transposables.
> Peut se relancer automatiquement **chaque lundi matin**.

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
5. Remplacer dans le code :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer **▶ Exécuter** → `searchJobs` → Autoriser les permissions
7. Attendre ~3 min → le sheet se remplit automatiquement

### Étape 3 (optionnel) — Automatiser chaque lundi

- Menu **▶ Exécuter** → `setupWeeklyTrigger`
- La recherche se relancera automatiquement chaque lundi à 8h

### Ce que vous obtenez

**Onglet 🍽️ Restauration** — Mots-clés utilisés :
- directeur opérations / multi-sites / exploitation restauration
- directeur régional restauration
- directeur de secteur restauration collective
- directeur exploitation hôtellerie

**Onglet 🔄 Autres Secteurs** — Mots-clés transposables :
- directeur régional retail / grande distribution
- directeur opérations commerce / services
- directeur multi-sites / exploitation franchise
- directeur régional hôtellerie tourisme / services à la personne

**Colonnes dans chaque onglet :**
Titre, Entreprise, Ville, Région/Dép., Contrat, Salaire Min, Salaire Max, Date publication, Lien cliquable, Description

**Onglet 📋 Journal** — Historique de chaque lancement

**18 départements couverts :**
Finistère · Côtes-d'Armor · Morbihan · Ille-et-Vilaine · Loire-Atlantique · Vendée · Maine-et-Loire · Sarthe · Mayenne · Deux-Sèvres · Vienne · Charente-Maritime · Charente · Haute-Vienne · Corrèze · Dordogne · Lot-et-Garonne · Gironde

---

## Option 2 — Import CSV immédiat (16 offres manuelles)

Le fichier `offres_trouvees_manuellement.csv` contient des offres vérifiées et des agrégats de sites actifs.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs pour votre profil :

| Plateforme | Lien direct | Volume |
|---|---|---|
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **APEC** | [Directeur multi-sites](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+multi-sites) | Cadres uniquement |
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations — Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Hellowork** | [Dir. restaurant — Nouvelle-Aquitaine](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html) | +200 offres |
| **Indeed** | [Dir. exploitation restauration](https://fr.indeed.com/q-directeur-d%27exploitation-restauration-h-f-emplois.html) | +100 offres |
| **Macarons Recrutement** | [Cabinet spécialisé CHR haut de gamme](https://www.macarons-recrutement.com/offres-demploi/) | Spécialisé gastronomie |
| **L'Hôtellerie-Restauration** | [Offres direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://www.carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **RESO 35 Rennes** | [resofrance.fr/reso-35](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) | CHR Bretagne |
| **RESO 44 Nantes** | [resofrance.fr/reso-44](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) | CHR Pays de la Loire |
| **ADEIS RH** | [adeis-rh.com/offres](https://www.adeis-rh.com/offres-emploi/offres) | Cabinet Brest/Rennes/Nantes/Angers |

---

## Profil transposable — secteurs hors restauration

Votre expérience (management multi-sites, développement, opérations) est directement valorisable dans :

| Secteur | Titre recherché |
|---|---|
| Retail / Grande distribution | Directeur régional, Directeur des opérations |
| Hôtellerie / Tourisme | Directeur d'exploitation, Directeur multi-sites |
| Services à la personne / Santé | Directeur d'exploitation réseau |
| Coiffure / Beauté / Fitness | Directeur multi-sites, Directeur de réseau |
| Franchise (tous secteurs) | Directeur du développement franchise |

→ Ces termes sont déjà inclus dans le script, onglet **🔄 Autres Secteurs**.
