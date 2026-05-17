# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Restauration & secteurs transposables

---

## Comment utiliser ce projet

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | Offres collectées lors de la recherche initiale |

---

## Option 1 — Script automatique dans Google Sheets (recommandé)

> Recherche automatique sur **France Travail** dans **18 départements** (Brest → Bordeaux).
> Filtrée sur **CDI uniquement**, dédupliquée, avec **suivi de candidatures**.

### Étape 1 — Créer un compte API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io/data/api](https://francetravail.io/data/api)
2. Créer un compte (gratuit, immédiat)
3. Aller dans **Mes applications** → **Créer une application**
4. Cocher l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET` générés

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant, coller le contenu de `google_apps_script.js`
4. Remplacer les deux lignes en haut :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
5. Menu **Exécuter** → `searchJobs`
6. Autoriser les permissions → Attendre 2-3 minutes

### Ce que vous obtenez

Le sheet se remplit automatiquement avec 2 onglets :

#### Onglet "Offres Emploi"
| Colonne | Contenu |
|---|---|
| **Statut** | Menu déroulant : 🆕 Nouveau / ⭐ Intéressant / 📬 Candidaté / 📞 En cours / ❌ Non retenu / ✅ Retenu |
| **Titre du poste** | Intitulé exact de l'offre |
| **Entreprise** | Nom ou "Non communiqué" |
| **Ville** | Ville + département |
| **Contrat** | CDI (filtré) |
| **Salaire Min/Max** | Si communiqué |
| **Publié le** | Date de publication |
| **Lien** | Lien cliquable vers l'offre complète |
| **Description** | Extrait (350 caractères) |
| **ID Offre** | Identifiant unique (pour le suivi) |

#### Onglet "📊 Stats"
- Nombre d'offres par département
- Répartition par statut de candidature

### Mots-clés utilisés (modifiables dans le script)

**Restauration** (cœur de cible)
- Directeur des opérations restauration
- Directeur multi-sites restauration
- Directeur d'exploitation restauration
- Directeur régional restauration
- Directeur de secteur restauration collective
- Responsable des opérations restauration
- Directeur développement restauration

**Secteurs transposables**
- Directeur d'exploitation hôtellerie
- Directeur des opérations hôtel
- Directeur régional grande distribution
- Directeur multi-magasins
- Directeur opérations services à la personne
- Directeur multi-sites services
- Directeur des opérations (générique)

### Mise à jour sans perdre vos notes

Utilisez **"🔄 Rafraîchir"** dans le menu personnalisé : les statuts que vous avez saisis (Intéressant, Candidaté...) sont **préservés** entre les mises à jour.

---

## Option 2 — Import CSV immédiat

Le fichier `offres_trouvees_manuellement.csv` contient les premières offres identifiées.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Plateformes à consulter manuellement

Ces sites bloquent le scraping automatisé mais sont très actifs. Créez des alertes e-mail sur chacun.

| Plateforme | Lien direct pré-filtré | Vol. estimé |
|---|---|---|
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **LinkedIn** | [Dir. restaurant Bordeaux](https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux) | 50 actives |
| **Indeed** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **HelloWork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |
| **APEC** | [Dir. multi-sites](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+multi-sites) | Cadres |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé |
| **Solve Recrutement** | [Dir. hôtellerie-restauration](https://hotellerierestauration.solverecrutement.com/recrutement-de-directeur/) | Sud-Ouest |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |

---

## Profil transposable hors restauration

Votre profil (management multi-sites, développement, opérations) correspond exactement à :

| Secteur | Titre équivalent |
|---|---|
| Retail / GSS | Directeur régional, Directeur des opérations |
| Hôtellerie / Tourisme | Directeur d'exploitation, Directeur multi-sites |
| Services à la personne | Directeur des opérations, Directeur de réseau |
| Coiffure / Beauté / Fitness | Directeur multi-sites |
| Santé / EHPAD | Directeur d'exploitation |
| Franchise | Directeur régional, Responsable développement réseau |

Pour élargir la recherche à ces secteurs, les mots-clés sont déjà inclus dans le script.

---

## Conseils

- **Rafraîchissez le sheet** chaque semaine (les offres sont renouvelées)
- **Activez les alertes e-mail** sur LinkedIn, Indeed et APEC avec les mêmes mots-clés
- **Contactez directement** Solve Recrutement et Macarons Recrutement : ce sont des cabinets spécialisés CHR qui ont des mandats non publiés
- Pour **France Travail API** : le quota gratuit est de 3 appels/seconde, largement suffisant
