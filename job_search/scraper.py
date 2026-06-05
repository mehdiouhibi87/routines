#!/usr/bin/env python3
"""
Scraper d'offres d'emploi - Directeur des Opérations / Multi-sites Restauration
Zone couverte : Bretagne → Pays de la Loire → Nouvelle-Aquitaine (Brest → Bordeaux)
Source : API officielle France Travail (gratuite)
Sortie  : Google Sheets via gspread
"""

import os
import sys
import time
import json
import requests
import gspread
from google.oauth2.service_account import Credentials
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

# ──────────────────────────────────────────────
# Configuration France Travail API
# ──────────────────────────────────────────────
FT_CLIENT_ID     = os.getenv("FT_CLIENT_ID", "")
FT_CLIENT_SECRET = os.getenv("FT_CLIENT_SECRET", "")
FT_TOKEN_URL     = "https://entreprise.francetravail.fr/connexion/oauth2/access_token"
FT_JOBS_URL      = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search"

# ──────────────────────────────────────────────
# Configuration Google Sheets
# ──────────────────────────────────────────────
GOOGLE_CREDS_FILE   = os.getenv("GOOGLE_CREDS_FILE", "google_credentials.json")
SPREADSHEET_ID      = os.getenv("SPREADSHEET_ID", "")  # ID du Google Sheet cible
SHEET_NAME          = "Offres"

# ──────────────────────────────────────────────
# Paramètres de recherche
# ──────────────────────────────────────────────
KEYWORDS = [
    "directeur des opérations restauration",
    "directeur multi-sites restauration",
    "directeur de restauration",
    "directeur opérations hôtellerie restauration",
    "responsable développement restauration",
    "directeur régional restauration",
    "chef de secteur restauration collective",
]

# Codes INSEE des régions (Brest → Bordeaux sur la façade Atlantique)
REGIONS = {
    "Bretagne":          "53",
    "Pays de la Loire":  "52",
    "Nouvelle-Aquitaine":"75",
}

TYPES_CONTRAT = ["CDI", "CDD"]


# ──────────────────────────────────────────────
# France Travail API helpers
# ──────────────────────────────────────────────
def get_access_token() -> str:
    resp = requests.post(
        FT_TOKEN_URL,
        params={"realm": "/partenaire"},
        data={
            "grant_type":    "client_credentials",
            "client_id":     FT_CLIENT_ID,
            "client_secret": FT_CLIENT_SECRET,
            "scope":         "api_offresdemploiv2 o2dsoffre",
        },
        timeout=15,
    )
    resp.raise_for_status()
    token = resp.json().get("access_token")
    if not token:
        raise ValueError("Impossible d'obtenir un token France Travail. Vérifie tes credentials.")
    return token


def search_jobs(token: str, keyword: str, region_code: str, type_contrat: str) -> list:
    headers = {"Authorization": f"Bearer {token}"}
    params  = {
        "motsCles":    keyword,
        "region":      region_code,
        "typeContrat": type_contrat,
        "range":       "0-149",
        "sort":        "1",          # tri par date décroissante
    }
    resp = requests.get(FT_JOBS_URL, headers=headers, params=params, timeout=15)
    if resp.status_code == 204:      # aucun résultat
        return []
    resp.raise_for_status()
    return resp.json().get("resultats", [])


# ──────────────────────────────────────────────
# Collecte toutes les offres (dédupliquées)
# ──────────────────────────────────────────────
def collect_jobs() -> list:
    print("🔑 Connexion à l'API France Travail...")
    token    = get_access_token()
    seen_ids = set()
    all_jobs = []

    total = len(KEYWORDS) * len(REGIONS) * len(TYPES_CONTRAT)
    done  = 0

    for region_name, region_code in REGIONS.items():
        for keyword in KEYWORDS:
            for contrat in TYPES_CONTRAT:
                done += 1
                print(f"  [{done}/{total}] {region_name} | {keyword[:40]} | {contrat}")
                try:
                    jobs = search_jobs(token, keyword, region_code, contrat)
                    for job in jobs:
                        jid = job.get("id")
                        if jid and jid not in seen_ids:
                            seen_ids.add(jid)
                            job["_region"] = region_name
                            all_jobs.append(job)
                except requests.HTTPError as e:
                    print(f"    ⚠ Erreur API : {e}")
                time.sleep(0.4)   # respecter le rate limit

    print(f"\n✅ {len(all_jobs)} offres uniques collectées.\n")
    return all_jobs


# ──────────────────────────────────────────────
# Formatage d'une offre → ligne Google Sheets
# ──────────────────────────────────────────────
def format_job_row(job: dict) -> list:
    entreprise = job.get("entreprise", {})
    lieu       = job.get("lieuTravail", {})
    salaire    = job.get("salaire", {})
    date_raw   = job.get("dateCreation", "")
    date_fmt   = date_raw[:10] if date_raw else ""

    description = job.get("description", "")
    if len(description) > 500:
        description = description[:497] + "..."

    job_id = job.get("id", "")
    url    = f"https://candidat.francetravail.fr/offres/recherche?offresPartenaires=false&tri=0&idOffre={job_id}" if job_id else ""

    return [
        job.get("intitule", ""),
        entreprise.get("nom", "Non précisé"),
        lieu.get("libelle", ""),
        job.get("_region", ""),
        job.get("typeContratLibelle", ""),
        salaire.get("libelle", "Non précisé"),
        date_fmt,
        job.get("secteurActiviteLibelle", ""),
        url,
        description,
    ]


# ──────────────────────────────────────────────
# Écriture dans Google Sheets
# ──────────────────────────────────────────────
def push_to_google_sheets(jobs: list):
    print("📊 Connexion à Google Sheets...")

    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    creds  = Credentials.from_service_account_file(GOOGLE_CREDS_FILE, scopes=scopes)
    client = gspread.authorize(creds)

    # Crée le sheet si besoin, sinon prend l'existant
    try:
        spreadsheet = client.open_by_key(SPREADSHEET_ID)
    except gspread.SpreadsheetNotFound:
        spreadsheet = client.create("Emploi - Directeur Opérations Restauration")
        print(f"  → Google Sheet créé : {spreadsheet.url}")

    try:
        sheet = spreadsheet.worksheet(SHEET_NAME)
        sheet.clear()
    except gspread.WorksheetNotFound:
        sheet = spreadsheet.add_worksheet(title=SHEET_NAME, rows=2000, cols=10)

    headers = [
        "Intitulé du poste",
        "Entreprise",
        "Ville",
        "Région",
        "Type de contrat",
        "Salaire",
        "Date publication",
        "Secteur d'activité",
        "Lien vers l'offre",
        "Description",
    ]

    rows = [headers] + [format_job_row(j) for j in jobs]

    # Écriture par lots (évite les timeouts sur de grandes listes)
    BATCH = 500
    for i in range(0, len(rows), BATCH):
        start_row = i + 1
        sheet.update(
            range_name=f"A{start_row}",
            values=rows[i : i + BATCH],
        )
        time.sleep(1)

    # Mise en forme de l'en-tête
    sheet.format(
        "A1:J1",
        {
            "backgroundColor": {"red": 0.13, "green": 0.40, "blue": 0.70},
            "textFormat": {
                "bold": True,
                "foregroundColor": {"red": 1.0, "green": 1.0, "blue": 1.0},
                "fontSize": 11,
            },
            "horizontalAlignment": "CENTER",
        },
    )

    # Figer la 1ère ligne
    spreadsheet.batch_update(
        {
            "requests": [
                {
                    "updateSheetProperties": {
                        "properties": {
                            "sheetId": sheet.id,
                            "gridProperties": {"frozenRowCount": 1},
                        },
                        "fields": "gridProperties.frozenRowCount",
                    }
                }
            ]
        }
    )

    sheet_url = f"https://docs.google.com/spreadsheets/d/{spreadsheet.id}"
    print(f"\n🎉 {len(jobs)} offres exportées avec succès !")
    print(f"📄 Google Sheet : {sheet_url}")
    return sheet_url


# ──────────────────────────────────────────────
# Export CSV de secours
# ──────────────────────────────────────────────
def export_csv(jobs: list, filename: str = "offres_emploi.csv"):
    import csv
    headers = [
        "Intitulé", "Entreprise", "Ville", "Région",
        "Contrat", "Salaire", "Date", "Secteur", "URL", "Description",
    ]
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows([format_job_row(j) for j in jobs])
    print(f"📁 CSV exporté : {filename}")


# ──────────────────────────────────────────────
# Point d'entrée
# ──────────────────────────────────────────────
def main():
    print("=" * 60)
    print("  Scraper Emploi - Directeur Opérations / Multi-sites")
    print("  Zone : Brest → Bordeaux (façade Atlantique)")
    print("=" * 60 + "\n")

    if not FT_CLIENT_ID or not FT_CLIENT_SECRET:
        print("❌ Credentials France Travail manquants.")
        print("   Crée un compte sur https://francetravail.io/data/api")
        print("   puis renseigne FT_CLIENT_ID et FT_CLIENT_SECRET dans .env\n")
        sys.exit(1)

    jobs = collect_jobs()

    if not jobs:
        print("Aucune offre trouvée pour ces critères.")
        sys.exit(0)

    # Export CSV dans tous les cas
    export_csv(jobs)

    # Export Google Sheets si configuré
    if SPREADSHEET_ID and os.path.exists(GOOGLE_CREDS_FILE):
        push_to_google_sheets(jobs)
    else:
        print("\n⚠  Google Sheets non configuré.")
        print("   → Renseigne SPREADSHEET_ID et GOOGLE_CREDS_FILE dans .env")
        print("   → Le fichier CSV offres_emploi.csv est disponible en attendant.\n")


if __name__ == "__main__":
    main()
