"""
Script : Alimentation automatique d'un Google Sheet avec les offres d'emploi
===========================================================================
Prérequis :
  pip install google-api-python-client google-auth-httplib2 google-auth-oauthlib

Configuration :
  1. Aller sur https://console.cloud.google.com
  2. Créer un projet, activer "Google Sheets API" et "Google Drive API"
  3. Créer des identifiants OAuth 2.0 (type "Application de bureau")
  4. Télécharger le fichier JSON → le renommer "credentials.json"
  5. Placer credentials.json dans le même dossier que ce script
  6. Lancer : python push_to_gsheets.py
     (une fenêtre s'ouvre pour autoriser l'accès à votre compte Google)
"""

import csv
import os
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive.file",
]

CSV_FILE = os.path.join(os.path.dirname(__file__), "offres_emploi.csv")
SHEET_TITLE = "Recherche Emploi - Directeur Opérations / Multi-sites"

HEADER_COLOR = {"red": 0.13, "green": 0.37, "blue": 0.64}   # bleu marine
ROW_COLORS = [
    {"red": 1.0, "green": 1.0, "blue": 1.0},                 # blanc
    {"red": 0.94, "green": 0.96, "blue": 0.99},              # bleu très pâle
]
STATUS_COLORS = {
    "À postuler":   {"red": 0.20, "green": 0.66, "blue": 0.33},  # vert
    "À contacter":  {"red": 0.20, "green": 0.66, "blue": 0.33},
    "À étudier":    {"red": 1.0,  "green": 0.76, "blue": 0.05},  # jaune
    "Veille active":{"red": 0.42, "green": 0.53, "blue": 0.64},  # gris bleu
    "Postulé":      {"red": 0.28, "green": 0.57, "blue": 0.82},  # bleu
    "En cours":     {"red": 0.95, "green": 0.52, "blue": 0.18},  # orange
    "Refusé":       {"red": 0.80, "green": 0.23, "blue": 0.20},  # rouge
}
STATUS_COL_INDEX = 10   # colonne "Statut" (0-based dans les données)


def get_credentials():
    creds = None
    token_path = os.path.join(os.path.dirname(__file__), "token.json")
    cred_path  = os.path.join(os.path.dirname(__file__), "credentials.json")

    if os.path.exists(token_path):
        creds = Credentials.from_authorized_user_file(token_path, SCOPES)

    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file(cred_path, SCOPES)
            creds = flow.run_local_server(port=0)
        with open(token_path, "w") as f:
            f.write(creds.to_json())

    return creds


def read_csv():
    with open(CSV_FILE, newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        return list(reader)


def create_spreadsheet(service_sheets, service_drive, rows):
    spreadsheet_body = {
        "properties": {"title": SHEET_TITLE},
        "sheets": [{
            "properties": {
                "title": "Offres",
                "gridProperties": {"frozenRowCount": 1},
            }
        }],
    }
    sheet = service_sheets.spreadsheets().create(body=spreadsheet_body).execute()
    spreadsheet_id = sheet["spreadsheetId"]
    sheet_id = sheet["sheets"][0]["properties"]["sheetId"]
    print(f"Spreadsheet créé : https://docs.google.com/spreadsheets/d/{spreadsheet_id}")
    return spreadsheet_id, sheet_id


def write_data(service, spreadsheet_id, rows):
    service.spreadsheets().values().update(
        spreadsheetId=spreadsheet_id,
        range="Offres!A1",
        valueInputOption="RAW",
        body={"values": rows},
    ).execute()


def format_sheet(service, spreadsheet_id, sheet_id, rows):
    num_rows = len(rows)
    num_cols = len(rows[0]) if rows else 1
    requests = []

    # Largeurs de colonnes personnalisées (en pixels)
    col_widths = [280, 200, 180, 160, 100, 200, 80, 130, 100, 90, 110, 400, 160, 400]
    for i, w in enumerate(col_widths[:num_cols]):
        requests.append({
            "updateDimensionProperties": {
                "range": {"sheetId": sheet_id, "dimension": "COLUMNS",
                          "startIndex": i, "endIndex": i + 1},
                "properties": {"pixelSize": w},
                "fields": "pixelSize",
            }
        })

    # En-tête : fond bleu marine, texte blanc, gras
    requests.append({
        "repeatCell": {
            "range": {"sheetId": sheet_id, "startRowIndex": 0, "endRowIndex": 1,
                      "startColumnIndex": 0, "endColumnIndex": num_cols},
            "cell": {
                "userEnteredFormat": {
                    "backgroundColor": HEADER_COLOR,
                    "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1},
                                   "bold": True, "fontSize": 10},
                    "horizontalAlignment": "CENTER",
                    "verticalAlignment": "MIDDLE",
                    "wrapStrategy": "WRAP",
                }
            },
            "fields": "userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)",
        }
    })

    # Hauteur de l'en-tête
    requests.append({
        "updateDimensionProperties": {
            "range": {"sheetId": sheet_id, "dimension": "ROWS",
                      "startIndex": 0, "endIndex": 1},
            "properties": {"pixelSize": 40},
            "fields": "pixelSize",
        }
    })

    # Alternance de couleurs sur les lignes de données
    for i in range(1, num_rows):
        color = ROW_COLORS[i % 2]
        requests.append({
            "repeatCell": {
                "range": {"sheetId": sheet_id, "startRowIndex": i, "endRowIndex": i + 1,
                          "startColumnIndex": 0, "endColumnIndex": num_cols},
                "cell": {
                    "userEnteredFormat": {
                        "backgroundColor": color,
                        "textFormat": {"fontSize": 9},
                        "verticalAlignment": "TOP",
                        "wrapStrategy": "WRAP",
                    }
                },
                "fields": "userEnteredFormat(backgroundColor,textFormat,verticalAlignment,wrapStrategy)",
            }
        })

    # Couleur de la cellule "Statut" selon sa valeur
    for i, row in enumerate(rows[1:], start=1):
        if len(row) > STATUS_COL_INDEX:
            status = row[STATUS_COL_INDEX].strip()
            if status in STATUS_COLORS:
                c = STATUS_COLORS[status]
                requests.append({
                    "repeatCell": {
                        "range": {"sheetId": sheet_id,
                                  "startRowIndex": i, "endRowIndex": i + 1,
                                  "startColumnIndex": STATUS_COL_INDEX,
                                  "endColumnIndex": STATUS_COL_INDEX + 1},
                        "cell": {
                            "userEnteredFormat": {
                                "backgroundColor": c,
                                "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1},
                                               "bold": True, "fontSize": 9},
                                "horizontalAlignment": "CENTER",
                            }
                        },
                        "fields": "userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)",
                    }
                })

    # URL de l'offre (colonne 11) → lien cliquable
    url_col = 11
    for i, row in enumerate(rows[1:], start=1):
        if len(row) > url_col and row[url_col].startswith("http"):
            requests.append({
                "updateCells": {
                    "range": {"sheetId": sheet_id,
                              "startRowIndex": i, "endRowIndex": i + 1,
                              "startColumnIndex": url_col, "endColumnIndex": url_col + 1},
                    "rows": [{"values": [{
                        "userEnteredValue": {"formulaValue": f'=HYPERLINK("{row[url_col]}","Voir l\'offre")'},
                        "userEnteredFormat": {
                            "textFormat": {"foregroundColor": {"red": 0.06, "green": 0.46, "blue": 0.82},
                                           "underline": True}
                        },
                    }]}],
                    "fields": "userEnteredValue,userEnteredFormat.textFormat",
                }
            })

    # Bordures sur toute la plage
    requests.append({
        "updateBorders": {
            "range": {"sheetId": sheet_id, "startRowIndex": 0, "endRowIndex": num_rows,
                      "startColumnIndex": 0, "endColumnIndex": num_cols},
            "innerHorizontal": {"style": "SOLID", "color": {"red": 0.8, "green": 0.8, "blue": 0.8}},
            "innerVertical":   {"style": "SOLID", "color": {"red": 0.8, "green": 0.8, "blue": 0.8}},
            "bottom":          {"style": "SOLID", "color": {"red": 0.6, "green": 0.6, "blue": 0.6}},
        }
    })

    service.spreadsheets().batchUpdate(
        spreadsheetId=spreadsheet_id,
        body={"requests": requests},
    ).execute()


def add_legend_sheet(service, spreadsheet_id):
    """Ajoute un onglet 'Légende & Conseils' avec les couleurs et sources."""
    body = {
        "requests": [{
            "addSheet": {"properties": {"title": "Légende & Conseils"}}
        }]
    }
    resp = service.spreadsheets().batchUpdate(
        spreadsheetId=spreadsheet_id, body=body
    ).execute()
    legend_sheet_id = resp["replies"][0]["addSheet"]["properties"]["sheetId"]

    legend_data = [
        ["LÉGENDE DES STATUTS", ""],
        ["Statut", "Signification"],
        ["À postuler",    "Offre confirmée active — candidature à envoyer"],
        ["À contacter",   "Passer par le cabinet pour accéder à l'offre"],
        ["À étudier",     "Offre intéressante mais à affiner (secteur / niveau)"],
        ["Veille active", "Flux d'offres à surveiller — créer une alerte emploi"],
        ["Postulé",       "CV et lettre envoyés"],
        ["En cours",      "Entretien planifié ou en attente de retour"],
        ["Refusé",        "Sans suite"],
        ["", ""],
        ["SITES À SURVEILLER EN PRIORITÉ", ""],
        ["Site", "URL"],
        ["L'Hôtellerie-Restauration",  "https://www.lhotellerie-restauration.fr/emplois/direction"],
        ["APEC - Directeur Opérationnel", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+OPERATIONNEL+RESTAURATION"],
        ["LinkedIn - Directeur Opérations Nantes", "https://fr.linkedin.com/jobs/directeur-operations-emplois-nantes"],
        ["LinkedIn - Directeur Restaurant Bordeaux", "https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux"],
        ["Indeed - Directeur Opérations Nantes", "https://fr.indeed.com/Nantes-(44)-Emplois-Directeur-Des-Op%C3%A9rations"],
        ["Elior - Offres d'emploi", "https://www.elior.fr/nous-rejoindre/liste-offres-emploi"],
        ["Sodexo - Management Opérationnel", "https://sodexo-recrute.talent-soft.com/"],
        ["Compass Group France", "https://recrute.compass-group.fr/fr/annonces"],
        ["Newrest Careers", "https://careers.newrest.eu/fr/annonces"],
        ["OuestJob (Grand Ouest)", "https://www.ouestjob.com/"],
        ["Adeis RH (cabinet Bretagne/PDL)", "https://www.adeis-rh.com/offres-emploi/offres"],
        ["", ""],
        ["MOTS-CLÉS RECOMMANDÉS POUR VOS ALERTES", ""],
        ["Intitulé", "Exemple de requête"],
        ["Poste cible 1", "Directeur des Opérations restauration"],
        ["Poste cible 2", "Directeur multi-sites restauration"],
        ["Poste cible 3", "Directeur d'exploitation restauration collective"],
        ["Poste cible 4", "Responsable de secteur restauration collective"],
        ["Poste cible 5", "Directeur régional restauration"],
        ["Secteurs transposables", "Directeur des Opérations services / facilities / retail"],
        ["Zone géographique", "Brest > Rennes > Nantes > La Rochelle > Bordeaux"],
    ]

    service.spreadsheets().values().update(
        spreadsheetId=spreadsheet_id,
        range="Légende & Conseils!A1",
        valueInputOption="RAW",
        body={"values": legend_data},
    ).execute()

    fmt_requests = [
        {
            "repeatCell": {
                "range": {"sheetId": legend_sheet_id, "startRowIndex": 0, "endRowIndex": 1,
                          "startColumnIndex": 0, "endColumnIndex": 2},
                "cell": {"userEnteredFormat": {
                    "backgroundColor": HEADER_COLOR,
                    "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1},
                                   "bold": True, "fontSize": 12},
                }},
                "fields": "userEnteredFormat",
            }
        },
        {
            "updateDimensionProperties": {
                "range": {"sheetId": legend_sheet_id, "dimension": "COLUMNS",
                          "startIndex": 0, "endIndex": 1},
                "properties": {"pixelSize": 300},
                "fields": "pixelSize",
            }
        },
        {
            "updateDimensionProperties": {
                "range": {"sheetId": legend_sheet_id, "dimension": "COLUMNS",
                          "startIndex": 1, "endIndex": 2},
                "properties": {"pixelSize": 500},
                "fields": "pixelSize",
            }
        },
    ]
    service.spreadsheets().batchUpdate(
        spreadsheetId=spreadsheet_id, body={"requests": fmt_requests}
    ).execute()


def main():
    print("Authentification Google...")
    creds = get_credentials()
    service_sheets = build("sheets", "v4", credentials=creds)
    service_drive  = build("drive",  "v3", credentials=creds)

    print("Lecture du CSV...")
    rows = read_csv()
    print(f"  {len(rows) - 1} offres chargées.")

    print("Création du Google Sheet...")
    spreadsheet_id, sheet_id = create_spreadsheet(service_sheets, service_drive, rows)

    print("Écriture des données...")
    write_data(service_sheets, spreadsheet_id, rows)

    print("Mise en forme...")
    format_sheet(service_sheets, spreadsheet_id, sheet_id, rows)

    print("Ajout de la légende...")
    add_legend_sheet(service_sheets, spreadsheet_id)

    url = f"https://docs.google.com/spreadsheets/d/{spreadsheet_id}"
    print(f"\n✅ Google Sheet prêt : {url}")
    return url


if __name__ == "__main__":
    main()
