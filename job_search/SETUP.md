# Setup — Scraper Emploi Directeur Opérations

## Résumé
Ce script interroge l'**API officielle France Travail** (gratuite) et pousse
les résultats directement dans ton **Google Sheet**.

---

## Étape 1 — Créer tes credentials France Travail (5 min)

1. Va sur **https://francetravail.io/data/api**
2. Crée un compte (gratuit)
3. Crée une application → sélectionne l'API **"Offres d'emploi v2"**
4. Copie le **Client ID** et **Client Secret**

---

## Étape 2 — Configurer Google Sheets (10 min)

1. Va sur **https://console.cloud.google.com/**
2. Crée un projet (ou utilise un existant)
3. Active les API : **Google Sheets API** et **Google Drive API**
4. Crée un **Compte de service** → télécharge le fichier JSON
5. Renomme-le `google_credentials.json` et place-le dans ce dossier
6. **Partage ton Google Sheet** avec l'email du compte de service
   (ex: `mon-script@mon-projet.iam.gserviceaccount.com`) — rôle **Éditeur**

---

## Étape 3 — Configurer l'environnement

```bash
cd job_search
cp .env.example .env
# Édite .env avec tes vraies valeurs
```

---

## Étape 4 — Installer les dépendances et lancer

```bash
pip install -r requirements.txt
python scraper.py
```

Le script :
- Cherche sur **Bretagne, Pays de la Loire et Nouvelle-Aquitaine**
- Mots-clés : directeur des opérations, directeur multi-sites, directeur régional, chef de secteur restauration
- Export automatique vers Google Sheets + fichier `offres_emploi.csv` de secours
- Déduplique les annonces (même offre vue depuis plusieurs recherches)

---

## Résultat dans Google Sheets

| Colonne | Contenu |
|---------|---------|
| Intitulé | Titre du poste |
| Entreprise | Nom de l'entreprise |
| Ville | Lieu de travail |
| Région | Bretagne / Pays de la Loire / Nouvelle-Aquitaine |
| Contrat | CDI / CDD |
| Salaire | Fourchette si disponible |
| Date | Date de publication |
| Secteur | Secteur d'activité |
| Lien | URL directe vers l'offre France Travail |
| Description | Extrait de la description |
