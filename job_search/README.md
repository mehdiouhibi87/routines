# Recherche Emploi — Directeur des Opérations / Multi-sites

Zone ciblée : Brest → Rennes → Nantes → La Rochelle → Bordeaux

## Fichiers

| Fichier | Rôle |
|---|---|
| `offres_emploi.csv` | Données brutes — 15 offres/sources identifiées |
| `push_to_gsheets.py` | Script Python → crée et alimente un Google Sheet formaté |
| `requirements.txt` | Dépendances Python |

## Utilisation du script Google Sheets

### 1. Installer les dépendances
```bash
pip install -r requirements.txt
```

### 2. Créer les identifiants Google (une seule fois)
1. Aller sur https://console.cloud.google.com
2. Créer un projet (ex : "Job Search")
3. Activer **Google Sheets API** + **Google Drive API**
4. Menu "Identifiants" → "Créer des identifiants" → **OAuth 2.0** → Application de bureau
5. Télécharger le JSON → le renommer **`credentials.json`**
6. Placer `credentials.json` dans ce dossier (`job_search/`)

### 3. Lancer le script
```bash
cd job_search
python push_to_gsheets.py
```
Une fenêtre navigateur s'ouvre pour autoriser l'accès → validez avec votre compte Google.
Le script affiche l'URL du Google Sheet créé.

## Structure du Google Sheet

### Onglet "Offres"
| Colonne | Contenu |
|---|---|
| A | Titre du poste |
| B | Entreprise |
| C | Secteur |
| D | Ville |
| E | Département |
| F | Région |
| G | Type contrat |
| H | Salaire estimé |
| I | Date détectée |
| J | Pertinence (1-5) |
| **K** | **Statut** (à mettre à jour au fil des candidatures) |
| L | Lien vers l'offre |
| M | Source |
| N | Notes |

### Onglet "Légende & Conseils"
- Codes couleur des statuts
- Liste des sites à surveiller en priorité
- Mots-clés recommandés pour les alertes emploi

## Workflow de suivi recommandé

```
À postuler → Postulé → En cours → [Offre acceptée / Refusé]
```

Mettre à jour la colonne **Statut** après chaque action.
La cellule se colorise automatiquement (vert / jaune / bleu / orange / rouge).

## Offres prioritaires identifiées (pertinence 5/5)

| Poste | Entreprise | Ville | URL |
|---|---|---|---|
| Responsable de Secteur F/H | Elior | Rennes | https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-de-secteur-fh-rennes-cdi |
| Directeur des Opérations H/F | Confidentiel via Talentup | Ouest | https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html |
| Directeur des Opérations H/F | via Page Personnel | Vannes (56) | https://www.neorestauration.com/offre-emploi/offre-emploi-directeur-des-operations-h-f-o-4305932 |
| Veille APEC | APEC | Multi-régions | https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+OPERATIONNEL+RESTAURATION |
| Veille L'Hôtellerie-Restauration | L'HR | Multi-régions | https://www.lhotellerie-restauration.fr/emplois/direction |
