# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script Google Sheets automatique (recommandé) |
| `offres_trouvees_manuellement.csv` | 20 offres collectées manuellement — import immédiat |

---

## Option 1 — Script automatique Google Sheets ⭐ (recommandé)

> Recherche automatique via l'**API officielle France Travail** dans **18 départements**.
> Résultats directs dans 2 onglets : Restauration + Secteurs transposables.

### Étape 1 — Identifiants API France Travail (5 min, gratuit)

1. Aller sur **[francetravail.io/data/api](https://francetravail.io/data/api)**
2. Créer un compte (gratuit, email professionnel)
3. Aller dans **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer dans le script :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → sélectionner `searchJobs`
7. Autoriser les permissions → Attendre ~2 min

### Étape 3 — Activer la recherche automatique quotidienne (optionnel)

Dans le menu **Apps Script**, exécuter une seule fois la fonction `setupDailyTrigger`.
→ Le script se relancera automatiquement **chaque matin à 8h**.

### Ce que tu obtiens

Le sheet se remplira avec 2 onglets colorés :

**🍽️ Onglet Restauration** — 8 critères de recherche :
- Directeur opérations restauration
- Directeur multi-sites restauration
- Directeur exploitation restauration
- Directeur régional restauration
- Directeur zone restauration
- Directeur développement restauration
- Responsable opérations restauration
- Directeur hôtellerie restauration

**🔀 Onglet Secteurs transposables** — 6 critères :
- Directeur opérations multi-sites
- Directeur régional réseau
- Directeur exploitation multi-sites
- Directeur développement réseau
- Directeur opérations retail
- Directeur opérations services

**18 départements couverts :**

| Dept | Zone |
|---|---|
| 29 | Finistère — Brest / Quimper |
| 22 | Côtes-d'Armor — Saint-Brieuc |
| 56 | Morbihan — Lorient / Vannes |
| 35 | Ille-et-Vilaine — Rennes |
| 44 | Loire-Atlantique — Nantes |
| 85 | Vendée — La Roche-sur-Yon |
| 49 | Maine-et-Loire — Angers |
| 72 | Sarthe — Le Mans |
| 53 | Mayenne — Laval |
| 79 | Deux-Sèvres — Niort |
| 86 | Vienne — Poitiers |
| 17 | Charente-Maritime — La Rochelle / Saintes |
| 16 | Charente — Angoulême |
| 87 | Haute-Vienne — Limoges |
| 19 | Corrèze — Brive |
| 24 | Dordogne — Périgueux |
| 47 | Lot-et-Garonne — Agen |
| 33 | Gironde — Bordeaux |

---

## Option 2 — Import CSV immédiat (20 offres trouvées)

Le fichier `offres_trouvees_manuellement.csv` contient **20 offres concrètes** collectées manuellement.

**Offres notables (mai 2026) :**
- **Crescendo Restauration** — Directeur Régional Jules & John — Bordeaux (33) — CDI — *Publié il y a 2 jours*
- **Scalers** — Directeur multi-sites restauration rapide — Saintes (17) — CDI — *38–40 k€/an*
- **Crescendo Restauration** — Directeur de Restaurant — Dordogne (24) — CDI
- **CROUS Nantes** — Directeur Unité Gestion Restauration — Nantes (44)
- **Michael Page** — Directeur de la Restauration H/F — ref JN-012025-6633671
- **Ville de Libourne** — Directeur Restauration Municipale — Libourne (33) — *Prise de poste juin 2026*

**Import :**
1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Plateformes à surveiller manuellement

Ces sites protègent leur contenu (anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Pourquoi |
|---|---|---|
| **LinkedIn** | [Directeur restauration — offres France](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois) | Réseau + postes confidentiels |
| **Hellowork** | [Dir. opérations — toute France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html) | +265 offres directeur opérations |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ postes |
| **Indeed Bretagne** | [Dir. régional réseau Bretagne](https://fr.indeed.com/q-directeur-regional-reseau-l-bretagne-emplois.html) | 122 postes |
| **Macarons Recrutement** | [macarons-recrutement.com](https://www.macarons-recrutement.com) | Cabinet spécialisé CHR |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **OuestJob** | [Dir. exploitation — Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Portail régional |
| **Michael Page HRT** | [Dir. opérations hôtellerie](https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme) | Postes cadres senior |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **Crescendo Restauration** | [crescendo-restauration.fr/offres-emplois](https://www.crescendo-restauration.fr/offres-emplois/) | Groupe actif Jules & John |

---

## Profil transposable hors restauration

Ton profil (management multi-sites, développement, opérations) correspond aussi à :

| Secteur | Titre ciblé |
|---|---|
| Retail / Grande distribution | Directeur régional |
| Hôtellerie / Tourisme | Directeur des opérations |
| Services à la personne / Santé | Directeur d'exploitation multi-sites |
| Coiffure / Beauté / Fitness | Directeur multi-sites |
| Restauration collective | Directeur des opérations |

Le script recherche déjà ces secteurs dans l'onglet **🔀 Secteurs transposables**.
