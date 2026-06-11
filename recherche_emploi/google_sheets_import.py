"""
Script pour importer les offres d'emploi dans Google Sheets.
Usage:
  1. pip install gspread google-auth
  2. Créer un Service Account sur Google Cloud Console
     https://console.cloud.google.com/iam-admin/serviceaccounts
     -> Créer -> Télécharger la clé JSON -> Placer dans ce dossier sous "credentials.json"
  3. Partager votre Google Sheet avec l'email du service account
  4. python google_sheets_import.py --sheet-id <ID_DU_SHEET>

Alternative rapide (sans service account) :
  Utiliser le script Apps Script ci-dessous directement dans Google Sheets.
"""

import json
import csv
import sys
import argparse
from datetime import datetime

OFFRES_FILE = "offres_emploi.json"
CSV_FILE = "offres_emploi.csv"

HEADERS = [
    "Intitulé du poste",
    "Entreprise",
    "Ville / Département",
    "Région",
    "Source",
    "Salaire",
    "Date de publication",
    "Secteur",
    "Description courte",
    "URL",
    "Statut",         # colonne pour suivi candidature
    "Notes",          # colonne pour notes personnelles
]


def load_offers(filepath: str) -> list[dict]:
    with open(filepath, encoding="utf-8") as f:
        return json.load(f)


def export_csv(offers: list[dict], filepath: str) -> None:
    with open(filepath, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=HEADERS, extrasaction="ignore")
        writer.writeheader()
        for offer in offers:
            row = {h: offer.get(h, "") for h in HEADERS}
            row["Statut"] = row.get("Statut") or "À contacter"
            writer.writerow(row)
    print(f"[OK] CSV exporté : {filepath}")


def push_to_sheets(offers: list[dict], sheet_id: str) -> None:
    try:
        import gspread
        from google.oauth2.service_account import Credentials
    except ImportError:
        print("Installez les dépendances : pip install gspread google-auth")
        sys.exit(1)

    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    creds = Credentials.from_service_account_file("credentials.json", scopes=scopes)
    gc = gspread.authorize(creds)

    sh = gc.open_by_key(sheet_id)
    try:
        ws = sh.worksheet("Offres d'emploi")
    except gspread.WorksheetNotFound:
        ws = sh.add_worksheet("Offres d'emploi", rows=500, cols=len(HEADERS))

    # En-têtes
    ws.update("A1", [HEADERS])

    # Données
    rows = []
    for offer in offers:
        row = [offer.get(h, "") or "" for h in HEADERS]
        if not row[HEADERS.index("Statut")]:
            row[HEADERS.index("Statut")] = "À contacter"
        rows.append(row)

    if rows:
        ws.update(f"A2", rows)

    # Formatage basique : ligne d'en-tête en gras
    ws.format("A1:L1", {
        "textFormat": {"bold": True},
        "backgroundColor": {"red": 0.2, "green": 0.5, "blue": 0.8},
        "horizontalAlignment": "CENTER",
    })

    total = len(rows)
    print(f"[OK] {total} offres importées dans Google Sheets (sheet_id={sheet_id})")
    print(f"     Onglet : \"Offres d'emploi\"")
    print(f"     URL : https://docs.google.com/spreadsheets/d/{sheet_id}/edit")


def main():
    parser = argparse.ArgumentParser(description="Import offres emploi → Google Sheets")
    parser.add_argument("--sheet-id", help="ID du Google Sheet cible")
    parser.add_argument("--csv-only", action="store_true", help="Exporter en CSV uniquement")
    args = parser.parse_args()

    offers = load_offers(OFFRES_FILE)
    print(f"[INFO] {len(offers)} offres chargées depuis {OFFRES_FILE}")

    export_csv(offers, CSV_FILE)

    if not args.csv_only and args.sheet_id:
        push_to_sheets(offers, args.sheet_id)
    elif not args.csv_only:
        print("\n[INFO] Pour pousser vers Google Sheets, lancez :")
        print(f"  python {sys.argv[0]} --sheet-id <VOTRE_SHEET_ID>")
        print("\n[INFO] Ou importez directement le CSV dans Google Sheets :")
        print("  sheets.google.com -> Fichier -> Importer -> Charger -> offres_emploi.csv")


if __name__ == "__main__":
    main()
