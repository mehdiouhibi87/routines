# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 25 offres collectées — importation immédiate |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ Recommandé

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements**.
> Produit **2 feuilles** : Restauration + Secteurs transposables.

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
7. Autoriser les permissions → Attendre ~3-4 min

### Étape 3 — Activer la recherche quotidienne automatique (optionnel)

1. Dans Apps Script, exécuter la fonction `setupDailyTrigger`
2. La recherche se relancera **chaque matin à 8h** automatiquement
3. Pour désactiver : **Extensions** → **Apps Script** → **Déclencheurs**

### Résultat obtenu

Le sheet se remplira avec **3 onglets** :

| Onglet | Couleur | Contenu |
|---|---|---|
| 🍽️ Restauration | Bleu | Directeur opérations, multi-sites, exploitation, régional — CHR |
| 🔄 Secteurs Transposables | Vert | Retail, hôtellerie, fitness, services, franchise... |
| 📊 Récapitulatif | — | Compteurs + liens vers 12 sites à consulter manuellement |

**Colonnes dans chaque feuille :**
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description (350 caractères)

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

**Mots-clés restauration (9) :** directeur opérations, multi-sites, exploitation, régional, hôtellerie, restauration collective, réseau, développement...

**Mots-clés transposables (12) :** retail, grande distribution, franchise, fitness, services à la personne, hôtellerie, tourisme, réseau de points de vente...

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **25 offres** pré-collectées.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**

---

## Sites à consulter manuellement (anti-scraping actif)

Ces plateformes ne peuvent pas être scrapées automatiquement mais sont très actives :

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres exclusivement |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé restauration |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **RESO 44** | [Cabinet CHR Nantes](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) | Offres non publiées en ligne |
| **Elior (offres internes)** | [Elior recrutement](https://www.elior.fr/nous-rejoindre/liste-offres-emploi) | 723 offres actives |
| **Crescendo Restauration** | [Dir. régional Bordeaux](https://www.crescendo-restauration.fr/recrutement/) | Groupe multi-marques |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional ouest |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Bretagne spécialisé |

---

## Profil transposable hors restauration

Votre profil (management multi-sites, développement, opérations) correspond aussi à :

| Secteur | Intitulé cible | Notes |
|---|---|---|
| Retail / GSS | Directeur régional — réseau de points de vente | Profil très recherché |
| Hôtellerie / Tourisme | Directeur des opérations hôtelières | Compétences 100% transposables |
| Services à la personne | Directeur multi-sites | Secteur en forte croissance |
| Fitness / Bien-être | Directeur régional | Clubs O2/Basic-Fit/Keep Cool |
| Restauration collective | Directeur de secteur (Sodexo/Elior/Compass) | Fort recrutement cadres |
| Franchise | Directeur développement réseau | Expansion + multi-sites |

Pour élargir, ces mots-clés sont déjà intégrés dans le script (feuille 🔄).
