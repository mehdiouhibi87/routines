#!/usr/bin/env python3
"""
Recherche d'emploi automatisée — Directeur des Opérations / Multi-sites / Restauration
Zone : Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)

PRÉREQUIS :
    pip install requests gspread google-auth

CONFIGURATION :
    1. France Travail API (gratuit) → https://francetravail.io/data/api
       → Créer une application → activer "Offres d'emploi v2"
       → Copier CLIENT_ID et CLIENT_SECRET dans les variables ci-dessous

    2. Google Sheets API (gratuit) :
       → https://console.cloud.google.com → Nouveau projet
       → APIs & Services → Activer "Google Sheets API"
       → Identifiants → Compte de service → Créer une clé JSON
       → Sauvegarder sous : credentials.json (même dossier que ce script)
       → Partager votre Google Sheet avec l'email du compte de service

UTILISATION :
    python recherche_emploi.py --sheet "Nom de votre Google Sheet"
"""

import argparse
import time
import json
import os
import sys
from datetime import datetime

import requests
import gspread
from google.oauth2.service_account import Credentials

# ═══════════════════════════════════════════════════
#  CONFIGURATION — À REMPLIR
# ═══════════════════════════════════════════════════

FRANCE_TRAVAIL_CLIENT_ID     = os.getenv("FT_CLIENT_ID",     "VOTRE_CLIENT_ID")
FRANCE_TRAVAIL_CLIENT_SECRET = os.getenv("FT_CLIENT_SECRET", "VOTRE_CLIENT_SECRET")

# Fichier credentials Google (service account JSON)
GOOGLE_CREDENTIALS_FILE = "credentials.json"

# ═══════════════════════════════════════════════════
#  DÉPARTEMENTS (Brest → Bordeaux)
# ═══════════════════════════════════════════════════

DEPARTEMENTS = [
    {"code": "29", "nom": "Finistère (Brest/Quimper)",        "region": "Bretagne"},
    {"code": "22", "nom": "Côtes-d'Armor (Saint-Brieuc)",     "region": "Bretagne"},
    {"code": "56", "nom": "Morbihan (Lorient/Vannes)",        "region": "Bretagne"},
    {"code": "35", "nom": "Ille-et-Vilaine (Rennes)",         "region": "Bretagne"},
    {"code": "44", "nom": "Loire-Atlantique (Nantes)",        "region": "Pays de la Loire"},
    {"code": "85", "nom": "Vendée (La Roche-sur-Yon)",        "region": "Pays de la Loire"},
    {"code": "49", "nom": "Maine-et-Loire (Angers)",          "region": "Pays de la Loire"},
    {"code": "72", "nom": "Sarthe (Le Mans)",                 "region": "Pays de la Loire"},
    {"code": "53", "nom": "Mayenne (Laval)",                  "region": "Pays de la Loire"},
    {"code": "79", "nom": "Deux-Sèvres (Niort)",              "region": "Nouvelle-Aquitaine"},
    {"code": "86", "nom": "Vienne (Poitiers)",                "region": "Nouvelle-Aquitaine"},
    {"code": "17", "nom": "Charente-Maritime (La Rochelle)",  "region": "Nouvelle-Aquitaine"},
    {"code": "16", "nom": "Charente (Angoulême)",             "region": "Nouvelle-Aquitaine"},
    {"code": "87", "nom": "Haute-Vienne (Limoges)",           "region": "Nouvelle-Aquitaine"},
    {"code": "19", "nom": "Corrèze (Brive)",                  "region": "Nouvelle-Aquitaine"},
    {"code": "24", "nom": "Dordogne (Périgueux)",             "region": "Nouvelle-Aquitaine"},
    {"code": "47", "nom": "Lot-et-Garonne (Agen)",            "region": "Nouvelle-Aquitaine"},
    {"code": "33", "nom": "Gironde (Bordeaux)",               "region": "Nouvelle-Aquitaine"},
]

MOTS_CLES = [
    "directeur opérations restauration",
    "directeur multi-sites restauration",
    "directeur exploitation restauration",
    "directeur régional restauration",
    "directeur d'exploitation hôtellerie",
    "responsable opérations restauration",
    "directeur restauration collective",
    "directeur réseau restauration",
]

CODES_ROME = ["G1401", "G1403", "G1404", "G1405"]

SHEET_HEADERS = [
    "Titre du poste", "Entreprise", "Ville", "Département", "Région",
    "Type de contrat", "Salaire Min", "Salaire Max",
    "Date de publication", "URL Offre", "Description (extrait)",
    "Statut candidature",
]


# ═══════════════════════════════════════════════════
#  FRANCE TRAVAIL API
# ═══════════════════════════════════════════════════

def get_token() -> str:
    url = "https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire"
    resp = requests.post(url, data={
        "grant_type":    "client_credentials",
        "client_id":     FRANCE_TRAVAIL_CLIENT_ID,
        "client_secret": FRANCE_TRAVAIL_CLIENT_SECRET,
        "scope":         "api_offresdemploiv2 o2dsoffre",
    }, timeout=15)
    resp.raise_for_status()
    data = resp.json()
    if "access_token" not in data:
        raise ValueError(f"Authentification échouée : {data}")
    return data["access_token"]


def search_jobs(token: str, dept_code: str, params: dict) -> list:
    url = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search"
    query = {"departement": dept_code, "range": "0-149", **params}
    resp = requests.get(url, headers={
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
    }, params=query, timeout=15)

    if resp.status_code in (200, 206):
        return resp.json().get("resultats", [])
    return []


def collect_all_jobs() -> list:
    print("🔐 Authentification France Travail...")
    token = get_token()
    print("✅ Token obtenu.\n")

    all_jobs: dict[str, dict] = {}
    total_requests = len(DEPARTEMENTS) * (len(MOTS_CLES) + len(CODES_ROME))
    done = 0

    print("🔍 Recherche par mots-clés...")
    for dept in DEPARTEMENTS:
        for terme in MOTS_CLES:
            jobs = search_jobs(token, dept["code"], {"motsCles": terme})
            for job in jobs:
                if job["id"] not in all_jobs:
                    all_jobs[job["id"]] = {**job, "_region": dept["region"], "_dept_nom": dept["nom"]}
            done += 1
            print(f"  [{done}/{total_requests}] {dept['nom']} — '{terme}' → {len(jobs)} offre(s)", end="\r")
            time.sleep(0.15)

    print("\n🔍 Recherche par codes ROME...")
    for dept in DEPARTEMENTS:
        for rome in CODES_ROME:
            jobs = search_jobs(token, dept["code"], {"codeROME": rome})
            for job in jobs:
                if job["id"] not in all_jobs:
                    all_jobs[job["id"]] = {**job, "_region": dept["region"], "_dept_nom": dept["nom"]}
            done += 1
            print(f"  [{done}/{total_requests}] {dept['nom']} — ROME {rome} → {len(jobs)} offre(s)", end="\r")
            time.sleep(0.15)

    print(f"\n✅ {len(all_jobs)} offres uniques collectées.\n")
    return list(all_jobs.values())


def job_to_row(job: dict) -> list:
    lieu      = job.get("lieuTravail", {})
    entreprise = job.get("entreprise", {})
    salaire   = job.get("salaire", {})
    origine   = job.get("origineOffre", {})

    dept_code = (lieu.get("codePostal") or "")[:2]
    url       = origine.get("urlOrigine") or \
                f"https://candidat.francetravail.fr/offres/emploi/detail/{job['id']}"
    desc      = (job.get("description") or "").replace("\n", " ")[:300]

    return [
        job.get("intitule", ""),
        entreprise.get("nom", "Non communiqué"),
        lieu.get("libelle", ""),
        dept_code,
        job.get("_region", ""),
        job.get("typeContratLibelle") or job.get("typeContrat", ""),
        salaire.get("de", ""),
        salaire.get("jusqua", ""),
        (job.get("dateCreation") or "")[:10],
        url,
        desc + ("..." if len(desc) >= 300 else ""),
        "",  # Statut candidature
    ]


# ═══════════════════════════════════════════════════
#  GOOGLE SHEETS
# ═══════════════════════════════════════════════════

def get_sheet(sheet_name: str):
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    creds  = Credentials.from_service_account_file(GOOGLE_CREDENTIALS_FILE, scopes=scopes)
    client = gspread.authorize(creds)
    return client.open(sheet_name).sheet1


def write_to_sheet(sheet, rows: list[list]):
    sheet.clear()

    # En-têtes
    sheet.append_row(SHEET_HEADERS)
    fmt_header = {
        "backgroundColor": {"red": 0.102, "green": 0.451, "blue": 0.91},
        "textFormat":      {"bold": True, "foregroundColor": {"red": 1, "green": 1, "blue": 1}},
    }
    sheet.format("A1:L1", fmt_header)

    # Données par lots de 500 lignes
    BATCH = 500
    for i in range(0, len(rows), BATCH):
        sheet.append_rows(rows[i:i + BATCH], value_input_option="USER_ENTERED")
        print(f"  Écrit {min(i + BATCH, len(rows))}/{len(rows)} lignes...", end="\r")

    print(f"\n✅ {len(rows)} offres écrites dans Google Sheets.")


# ═══════════════════════════════════════════════════
#  EXPORT CSV (si pas de Google Sheets)
# ═══════════════════════════════════════════════════

def export_csv(rows: list[list], filename: str = "offres_emploi_export.csv"):
    import csv
    with open(filename, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow(SHEET_HEADERS)
        writer.writerows(rows)
    print(f"✅ Export CSV : {filename}")


# ═══════════════════════════════════════════════════
#  MAIN
# ═══════════════════════════════════════════════════

def main():
    parser = argparse.ArgumentParser(description="Recherche emploi → Google Sheets")
    parser.add_argument("--sheet",  help="Nom du Google Sheet à remplir")
    parser.add_argument("--csv",    action="store_true", help="Exporter aussi en CSV local")
    parser.add_argument("--csv-only", action="store_true", help="CSV uniquement (sans Google Sheets)")
    args = parser.parse_args()

    jobs = collect_all_jobs()
    rows = [job_to_row(j) for j in jobs]

    # Tri : date décroissante
    rows.sort(key=lambda r: r[8], reverse=True)

    if args.csv_only:
        ts  = datetime.now().strftime("%Y%m%d_%H%M")
        export_csv(rows, f"offres_emploi_{ts}.csv")
        return

    if args.sheet:
        print(f"📊 Écriture dans Google Sheet : «{args.sheet}»...")
        sheet = get_sheet(args.sheet)
        write_to_sheet(sheet, rows)
    else:
        print("⚠️  Aucun Google Sheet spécifié. Utilisation de l'export CSV.")
        args.csv = True

    if args.csv:
        ts = datetime.now().strftime("%Y%m%d_%H%M")
        export_csv(rows, f"offres_emploi_{ts}.csv")

    print(f"\n🎉 Terminé — {len(rows)} offres trouvées dans {len(DEPARTEMENTS)} départements.")
    print(f"   Zones : Bretagne | Pays de la Loire | Nouvelle-Aquitaine")


if __name__ == "__main__":
    main()
