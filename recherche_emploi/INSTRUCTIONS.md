# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable
### Mise à jour : mai 2026

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 20 offres/sources collectées manuellement |

---

## Option 1 — Script automatique (Google Apps Script) ✅ Recommandé

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements**.
> Génère **3 onglets** dans le Google Sheet : Restauration · Profil Transposable · Infos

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
7. Autoriser les permissions → Attendre ~3 min

### Résultat obtenu — 3 onglets automatiques

**🍽️ Onglet "Restauration"**
- 10 mots-clés : directeur opérations, multi-sites, exploitation, régional, réseau, d'enseignes, hôtellerie, chef de secteur…

**🔀 Onglet "Profil Transposable"**
- 9 mots-clés : directeur régional retail, multi-sites commerce, hôtellerie, services, distribution, franchise…

**ℹ️ Onglet "Infos"**
- Date de dernière mise à jour
- Compteur d'offres
- Liens directs vers les 10 sites à surveiller manuellement

**Colonnes dans chaque onglet :**
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient 20 offres/sources collectées lors de la recherche initiale (mai 2026).

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **LinkedIn Nantes** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes) | 21 actives |
| **LinkedIn restauration** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14 actives |
| **Hellowork** | [Dir. restaurant France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant.html) | 2 200+ offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **Elior Group** | [Dir. multi-sites](https://www.eliorgroup.com/fr/carriere/offres-d-emploi/directeur-de-restaurant-multi-sites-hf) | Offre active |
| **KFC Carrières** | [kfcrecrute.postule.fr](https://kfcrecrute.postule.fr/) | 300 restaurants France |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé restauration |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **RESO 44 Nantes** | [CHR Nantes](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) | Cabinet spécialisé |
| **RESO 35 Rennes** | [CHR Rennes](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) | Cabinet spécialisé |
| **OuestJob Brest** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **EmploiResto** | [emploiresto.com](https://www.emploiresto.com/emploi/type-restauration-rapide) | Restauration rapide |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :

| Secteur | Titre cible |
|---|---|
| Retail / Grande distribution | Directeur régional |
| Hôtellerie / Tourisme | Directeur des opérations |
| Services à la personne / Santé | Directeur d'exploitation |
| Coiffure / Beauté / Fitness | Directeur multi-sites |
| Franchise (tous secteurs) | Directeur réseau |
| Logistique / Transport | Directeur des opérations |

Ces recherches sont déjà intégrées dans le script (onglet "🔀 Profil Transposable").
