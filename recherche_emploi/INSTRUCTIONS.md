# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | **24 offres** collectées lors de la dernière recherche |

---

## Option 1 — Script automatique (recommandé)

> Remplit votre Google Sheet en **2 min** avec :
> - Les offres live de **France Travail** sur 18 départements
> - Les **9 offres spécifiques** identifiées manuellement (Crescendo, Popeyes, Sodexo, Elior…)
> - Un onglet **suivi candidatures** avec statuts et alertes
> - Un onglet **plateformes** avec tous les liens utiles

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
5. Remplacer les deux lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `lancerRecherche`
7. Autoriser les permissions → Attendre ~2 min

### Résultat obtenu — 3 onglets automatiques

| Onglet | Contenu |
|---|---|
| `📋 Offres Emploi` | Titre, Entreprise, Ville, Région, Contrat, Salaire, Date, Lien cliquable, Description, Statut |
| `🎯 Suivi Candidatures` | Tableau de bord avec dropdown de statut (À envoyer / Envoyée / Entretien / Refus…) |
| `🔗 Plateformes` | 14 liens directs vers les jobboards actifs |

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

### Pas encore les identifiants API ?

Dans le menu `🔍 Recherche Emploi` → **Charger offres manuelles seulement**
→ Charge immédiatement les 9 offres identifiées manuellement.

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **24 offres** collectées.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**

---

## Offres spécifiques identifiées (juin 2026)

| Poste | Entreprise | Ville | Salaire | Lien |
|---|---|---|---|---|
| Directeur Régional | **Crescendo Restauration** | Bordeaux (33) | 48-60K + 30K var + voiture | [Voir](https://www.bordeaux-emplois.com/emplois/78719614.html) |
| Directeur de Restaurant | **POPEYES** | Nantes (44) | NC | [Voir](https://www.hellowork.com/fr-fr/emplois/75929129.html) |
| Directeur de Restaurant | **Crescendo Restauration** | Dordogne (24) | NC | [Voir](https://www.hellowork.com/fr-fr/emplois/65044949.html) |
| Directeur de Secteur | **Sodexo** | Bordeaux (33) | NC | [Voir](https://www.jobijoba.com/fr/emploi/Sodexo/Bordeaux) |
| Directeur Régional | **Elior** | Bretagne | NC | [Voir](https://fr.indeed.com/q-elior-l-bretagne-emplois.html) |
| Directeur Régional Opérations | **ECG Restauration** | Pays de la Loire | NC | [Voir](https://fr.indeed.com/q-directeur-regional-grand-ouest-emplois.html) |
| Directeur des Opérations | **EIRL Georges Moreau** | Nantes (44) | NC | [Voir](https://fr.indeed.com/) |
| Directeur Exploitation Étoilé | **NC** | Bretagne | NC | [Voir](https://www.macarons-recrutement.com) |
| Directeur des Opérations | **Groupe +35K restaurants** | Le Mans | NC | [Voir](https://talentup.com/Offre-Emploi/Vm8586D) |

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
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |

---

## Profil transposable hors restauration

Votre profil (management multi-sites, développement, opérations) correspond aussi à :

| Secteur | Titre typique | Où chercher |
|---|---|---|
| **Retail / grande distribution** | Directeur régional | Carrefour, Leclerc, Lidl… APEC |
| **Hôtellerie / tourisme** | Directeur des opérations | AccorHotels, Louvre Hotels, B&B |
| **Services à la personne / santé** | Directeur d'exploitation | Korian, Orpea, Eliad… |
| **Coiffure / beauté / fitness** | Directeur multi-sites | Franck Provost, Basic-Fit… |
| **Enseignes de services** | Directeur de développement | Midas, Speedy, Point S… |

Pour élargir la recherche, ajoutez ces termes dans la variable `MOTS_CLES` du script.
