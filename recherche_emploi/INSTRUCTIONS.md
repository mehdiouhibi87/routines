# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 15 offres collectées manuellement — à importer immédiatement |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ Recommandé

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements**.
> Se relance automatiquement **chaque matin à 7h** si l'alerte est activée.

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
5. Remplacer les lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~2 min

### Étape 3 — Activer la mise à jour automatique quotidienne

Dans votre Google Sheet, menu **🔍 Recherche Emploi** → **⏰ Activer alerte quotidienne (7h/jour)**

Le sheet se mettra à jour automatiquement chaque matin. Vos statuts de candidature sont **conservés** entre chaque mise à jour.

### Ce que vous obtenez dans le Google Sheet

| Colonne | Contenu |
|---|---|
| 📌 Titre du poste | Intitulé exact |
| 🏢 Entreprise | Nom ou "Non communiqué" |
| 📍 Ville | Commune de travail |
| 🗺️ Région | Département + ville principale |
| 📄 Contrat | CDI / CDD / Intérim |
| 💶 Salaire | Min-Max si communiqué |
| 📅 Publié le | Date de publication |
| 🔗 Voir l'offre | Lien cliquable direct |
| 📝 Description | Extrait (350 caractères) |
| ✅ Ma candidature | **Menu déroulant** : À postuler / Postulé / Entretien / Offre reçue / Refusé / Abandonné |

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

---

## Option 2 — Importation CSV immédiate (0 configuration)

Le fichier `offres_trouvees_manuellement.csv` contient **15 offres** collectées lors de la recherche initiale.

1. Ouvrir Google Sheets → **Fichier** → **Importer**
2. Sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule** → Importer

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas d'API publique mais sont très actifs sur ce profil :

| Plateforme | Lien direct | Fréquence conseillée |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 2x/semaine |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 1x/semaine |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 1x/semaine |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | 1x/semaine |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | 2x/semaine |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | 1x/semaine |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | 1x/semaine |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | 2x/semaine |
| **ADEIS RH** (cabinet Nantes/Brest) | [adeis-rh.com](https://www.adeis-rh.com/offres-emploi/offres) | 1x/semaine |

---

## Élargir la recherche hors restauration

Votre profil (management multi-sites, développement, opérations) correspond aussi à :

| Intitulé à ajouter dans `MOTS_CLES` | Secteur |
|---|---|
| `directeur régional retail` | Grande distribution |
| `directeur des opérations hôtellerie` | Hôtellerie / tourisme |
| `directeur multi-sites services à la personne` | Services / santé |
| `directeur exploitation fitness` | Sport / bien-être |
| `directeur régional coiffure` | Beauté / franchise |

Pour activer ces recherches : décommenter les lignes correspondantes dans `google_apps_script.js` (section `MOTS_CLES`).
