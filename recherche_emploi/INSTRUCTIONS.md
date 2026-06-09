# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

> **Mise à jour :** Juin 2026 — 23 offres/pistes identifiées

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 23 offres/pistes collectées — prêt à importer |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ RECOMMANDÉ

> Interroge l'**API France Travail** en temps réel sur **18 départements** et **12 critères de recherche**.
> Résultat : Google Sheet mis à jour automatiquement avec filtre, liens cliquables, couleurs alternées.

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
7. Autoriser les permissions → Attendre ~2 min

### Résultat obtenu

Le sheet se remplira automatiquement avec :
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

---

## Option 2 — Importation CSV immédiate (2 clics)

Le fichier `offres_trouvees_manuellement.csv` contient **23 offres/pistes** triées et prêtes à l'emploi.

1. Ouvrir Google Sheets → **Nouveau fichier**
2. **Fichier** → **Importer** → onglet **Importer** → glisser le fichier CSV
3. Séparateur : **virgule** → Importer

Le sheet contient une colonne **"Statut candidature"** vierge pour suivre vos démarches.

---

## Offres prioritaires identifiées (à postuler en premier)

| Entreprise | Poste | Zone | Pourquoi |
|---|---|---|---|
| **CRESCENDO RESTAURATION** | Directeur Régional (Jules & John) | Bordeaux | Multi-sites dizaine restaurants, profil exact |
| **COMPASS GROUP** | Chef de Secteur | Pays de la Loire | Restauration collective, multi-unités |
| **SODEXO** | Directeur d'Exploitation | Bordeaux / Bretagne | Grand groupe, mobilité, évolution |
| **DEL ARTE** | Directeur de Restaurant | Bretagne (35) | 81 offres actives, fort besoin |
| **RESTORIA** | Directeur Restaurant | Nantes | Grand Ouest, démarrage juillet 2026 |
| **BGE Pays de la Loire** | Directeur des Opérations | Pays de la Loire | Poste transversal, fort développement |

---

## Cabinets de recrutement à contacter directement (missions confidentielles)

| Cabinet | Spécialité | Contact |
|---|---|---|
| **Michael Page** | Cadres CHR France | [michaelpage.fr/recrutement/hotellerie-restauration-tourisme](https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme) |
| **Lobster Recrutement** | N°1 hôtellerie-restauration | [recrutement-hotellerie.com](https://www.recrutement-hotellerie.com/) |
| **Macarons Recrutement** | CHR Bretagne | [macarons-recrutement.com](https://www.macarons-recrutement.com) |

---

## Plateformes à surveiller régulièrement

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **France Travail** | [Directeur de restaurant](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) | Public, temps réel |

---

## Profil transposable hors restauration

Votre profil (management multi-sites, développement, opérations) correspond aussi à :

| Secteur | Titre | Où chercher |
|---|---|---|
| **Retail / grande distribution** | Directeur régional | Carrefour, E.Leclerc, Intermarché |
| **Hôtellerie / tourisme** | Directeur d'exploitation multi-établissements | Accor, B&B Hotels, Brit Hôtel |
| **Services à la personne / santé** | Directeur des opérations | Korian, Orpea, DomusVi |
| **Coiffure / beauté / fitness** | Directeur multi-sites | Franck Provost, Basic-Fit |
| **Distribution spécialisée** | Directeur réseau franchisés | Franchiseurs régionaux |

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche automatique.
