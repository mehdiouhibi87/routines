"""
📊 UPLOAD VERS GOOGLE SHEETS - Offres d'emploi
Directeur des Opérations / Directeur Multi-Sites Restauration
Zone: Brest → Bordeaux

Prérequis:
    pip install gspread google-auth pandas

Configuration Google API:
    1. Aller sur https://console.cloud.google.com/
    2. Créer un projet → Activer "Google Sheets API" + "Google Drive API"
    3. Créer des identifiants → Compte de service → Télécharger le JSON
    4. OU utiliser OAuth2 (voir option B ci-dessous)
    5. Placer le fichier credentials.json dans ce dossier

Usage:
    python upload_to_google_sheets.py
    python upload_to_google_sheets.py --csv offres_emploi_directeur_operations.csv
"""

import gspread
from google.oauth2.service_account import Credentials
import pandas as pd
from datetime import datetime
import json
import os
import sys
import argparse

# ─────────────────────────────────────────────
# CONFIGURATION
# ─────────────────────────────────────────────

SPREADSHEET_TITLE = f"🍽️ Recherche Emploi - Directeur Opérations Restauration - {datetime.now().strftime('%Y-%m-%d')}"
CREDENTIALS_FILE = "credentials.json"  # Votre fichier de credentials Google

SCOPES = [
    "https://spreadsheets.google.com/feeds",
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]

# Colonnes dans l'ordre voulu pour le Google Sheet
COLUMNS_ORDER = [
    "Intérêt",
    "Statut",
    "Titre",
    "Entreprise",
    "Ville",
    "Région",
    "Contrat",
    "Salaire",
    "Secteur",
    "Description",
    "Lien",
    "Source",
    "Date",
]

# Couleurs par région (format hex pour Google Sheets)
REGION_COLORS = {
    "Bretagne": {"red": 0.678, "green": 0.847, "blue": 0.902},          # bleu clair
    "Pays de la Loire": {"red": 0.722, "green": 0.886, "blue": 0.722},  # vert clair
    "Nouvelle-Aquitaine": {"red": 1.0, "green": 0.949, "blue": 0.8},    # jaune clair
    "Multi-régions": {"red": 0.878, "green": 0.8, "blue": 0.929},       # violet clair
}

STATUT_COLORS = {
    "À postuler": {"red": 0.565, "green": 0.933, "blue": 0.565},        # vert
    "À explorer": {"red": 1.0, "green": 0.894, "blue": 0.6},            # orange clair
    "À vérifier": {"red": 0.8, "green": 0.8, "blue": 0.8},              # gris clair
    "À contacter": {"red": 0.678, "green": 0.847, "blue": 1.0},         # bleu clair
    "À vérifier sur le site": {"red": 0.8, "green": 0.8, "blue": 0.8},  # gris
    "Postulé": {"red": 0.4, "green": 0.8, "blue": 0.4},                 # vert foncé
    "Refusé": {"red": 1.0, "green": 0.6, "blue": 0.6},                  # rouge clair
    "Entretien": {"red": 1.0, "green": 0.843, "blue": 0.0},             # or
}


# ─────────────────────────────────────────────
# DONNÉES STATIQUES (offres trouvées)
# ─────────────────────────────────────────────

JOBS_DATA = [
    {
        "Intérêt": "⭐⭐⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Directeur Régional (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION (Jules & John)",
        "Ville": "Bordeaux",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "50 000€+ /an + 4 mois primes + voiture",
        "Secteur": "Restauration commerciale multi-sites",
        "Description": "Management ~10 restaurants Jules & John (zone Sud). P&L, RH, qualité HACCP. Statut cadre. Déplacements réguliers.",
        "Lien": "https://www.bordeaux-emplois.com/emplois/78719614.html",
        "Source": "bordeaux-emplois.com",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION (Jules & John)",
        "Ville": "Thouaré sur Loire (44)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": "Direction restaurant Jules & John agglomération nantaise. Management équipe, P&L.",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-jj-thouare/",
        "Source": "crescendo-restauration.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION",
        "Ville": "Aire-sur-l'Adour (40)",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": "Direction restaurant Crescendo dans les Landes (40).",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur/",
        "Source": "crescendo-restauration.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION",
        "Ville": "Saumur (49)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": "Direction restaurant Crescendo à Saumur. Maine-et-Loire.",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-h-f-crescendo-saumur/",
        "Source": "crescendo-restauration.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Directeur/Directrice d'Unité de Gestion - Pôle Restauration",
        "Entreprise": "CROUS de Nantes Pays de la Loire",
        "Ville": "Nantes (44)",
        "Région": "Pays de la Loire",
        "Contrat": "Fonction publique",
        "Salaire": "Grille FPE",
        "Secteur": "Restauration collective / Enseignement sup.",
        "Description": "3 restaurants universitaires + 3 cafétérias. 2500-3000 repas/jour. Réf 2026-2157034.",
        "Lien": "https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/",
        "Source": "choisirleservicepublic.gouv.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐⭐⭐",
        "Statut": "À postuler",
        "Titre": "Responsable Régional d'Exploitation Restauration Collective (F/H)",
        "Entreprise": "ELIOR",
        "Ville": "Région Ouest (à localiser)",
        "Région": "Bretagne / Pays de la Loire",
        "Contrat": "CDI cadre",
        "Salaire": "À négocier",
        "Secteur": "Restauration collective",
        "Description": "Coaching multi-sites, déploiement marketing, QHSE, analyse rentabilité, prévi effectifs. Elior = n°1 France.",
        "Lien": "https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-regional-dexploitation-en-restauration",
        "Source": "elior.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐⭐",
        "Statut": "À vérifier sur le site",
        "Titre": "Directeur de Secteur - Management Opérationnel (H/F)",
        "Entreprise": "SODEXO",
        "Ville": "Loire-Atlantique (44)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI cadre",
        "Salaire": "À négocier",
        "Secteur": "Restauration collective / Services",
        "Description": "Management opérationnel multi-sites. Budget. Animation équipes. Plusieurs refs 2026 disponibles.",
        "Lien": "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
        "Source": "sodexo-recrute.talent-soft.com",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐",
        "Statut": "À vérifier sur le site",
        "Titre": "Directeur de Cuisine Centrale (H/F)",
        "Entreprise": "SODEXO",
        "Ville": "Nouvelle-Aquitaine (Bordeaux area)",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration collective",
        "Description": "Direction cuisine centrale. Management production. Nouvelle-Aquitaine.",
        "Lien": "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
        "Source": "sodexo-recrute.talent-soft.com",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐",
        "Statut": "À contacter",
        "Titre": "Directeur Régional H/F",
        "Entreprise": "Cabinet De Graët Consulting",
        "Ville": "Bretagne",
        "Région": "Bretagne",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Multi-secteurs (dont restauration)",
        "Description": "Cabinet recrutement cadres Nantes/Bordeaux/Paris. Pilotage région, management directeurs.",
        "Lien": "https://www.talentdetection.com/de-graet-consulting/offre-53998-cbs354",
        "Source": "talentdetection.com",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐",
        "Statut": "À explorer",
        "Titre": "Directeur/Directrice de la Restauration (H/F)",
        "Entreprise": "Groupe (confidentiel)",
        "Ville": "Rennes (35)",
        "Région": "Bretagne",
        "Contrat": "CDI 35h",
        "Salaire": "Non communiqué",
        "Secteur": "Restauration multi-sites",
        "Description": "Recrutement actif. Direction restauration sur territoire breton.",
        "Lien": "https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm",
        "Source": "glassdoor.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
    {
        "Intérêt": "⭐⭐⭐⭐⭐",
        "Statut": "À explorer",
        "Titre": "Directeur des Opérations Restauration (MULTI-OFFRES APEC)",
        "Entreprise": "Multiples entreprises",
        "Ville": "Bretagne / Pays de la Loire / Bordeaux",
        "Région": "Multi-régions",
        "Contrat": "CDI cadre",
        "Salaire": "Selon profil cadre",
        "Secteur": "Restauration (tous sous-secteurs)",
        "Description": "Plateforme APEC = offres cadres uniquement. Directeur des opérations restauration. Plusieurs offres actives sur l'arc Atlantique.",
        "Lien": "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
        "Source": "apec.fr",
        "Date": datetime.now().strftime("%Y-%m-%d"),
    },
]

# Jobboards à surveiller (onglet dédié)
JOBBOARDS_DATA = [
    {
        "Plateforme": "APEC.fr",
        "Lien de recherche": "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
        "Nb offres estimé": "~20-50",
        "Spécificité": "Cadres uniquement. Très ciblé. Obligatoire.",
        "Fréquence visite": "Quotidien",
    },
    {
        "Plateforme": "LinkedIn Jobs",
        "Lien de recherche": "https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois",
        "Nb offres estimé": "1000+",
        "Spécificité": "Réseau professionnel + offres. Activer alerte emploi.",
        "Fréquence visite": "Quotidien",
    },
    {
        "Plateforme": "L'Hôtellerie-Restauration.fr",
        "Lien de recherche": "https://www.lhotellerie-restauration.fr/emplois/direction",
        "Nb offres estimé": "50-200 direction",
        "Spécificité": "Spécialisé CHR. Le site de référence du secteur.",
        "Fréquence visite": "Quotidien",
    },
    {
        "Plateforme": "Indeed.fr",
        "Lien de recherche": "https://fr.indeed.com/emplois?q=directeur+operations+restauration&l=Bretagne&radius=100",
        "Nb offres estimé": "2000+ France",
        "Spécificité": "Agrégateur. Volume important.",
        "Fréquence visite": "2x/semaine",
    },
    {
        "Plateforme": "HelloWork",
        "Lien de recherche": "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html",
        "Nb offres estimé": "374 Bretagne",
        "Spécificité": "Bon pour la région Ouest.",
        "Fréquence visite": "2x/semaine",
    },
    {
        "Plateforme": "Glassdoor.fr",
        "Lien de recherche": "https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm",
        "Nb offres estimé": "~25 Rennes",
        "Spécificité": "Avis entreprises + salaires. Rennes/Nantes/Bordeaux.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "France Travail (Pôle Emploi)",
        "Lien de recherche": "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10",
        "Nb offres estimé": "Variable",
        "Spécificité": "Offres publiques. CDI surtout.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Michael Page HRT",
        "Lien de recherche": "https://www.michaelpage.fr/jobs/direction-de-restaurant",
        "Nb offres estimé": "~20-50",
        "Spécificité": "Cabinet recrutement cadres HRT. Offres premium.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Crescendo Restauration",
        "Lien de recherche": "https://www.crescendo-restauration.fr/offres-emplois/",
        "Nb offres estimé": "10-20",
        "Spécificité": "Directement chez l'employeur. Groupe en croissance.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Elior Recrutement",
        "Lien de recherche": "https://www.elior.fr/nous-rejoindre/offres-emploi",
        "Nb offres estimé": "705 total",
        "Spécificité": "N°1 restauration collective France.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Sodexo Recrutement",
        "Lien de recherche": "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
        "Nb offres estimé": "13 management",
        "Spécificité": "Management opérationnel. Leader mondial restauration collective.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Ansamble Recrutement",
        "Lien de recherche": "https://www.ansamble.fr/rejoignez-nous/offres-emploi",
        "Nb offres estimé": "Variable",
        "Spécificité": "340 restaurants, 16 ateliers culinaires. Filiale Elior.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Compass Group France",
        "Lien de recherche": "https://recrute.compass-group.fr/fr/annonces",
        "Nb offres estimé": "Variable",
        "Spécificité": "Leader mondial restauration collective. Nombreux postes.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "Carrière Restauration",
        "Lien de recherche": "https://www.carriererestauration.fr/",
        "Nb offres estimé": "Variable",
        "Spécificité": "Spécialisé CHR. Couvre Bordeaux, Brest, La Rochelle, Nantes, Rennes.",
        "Fréquence visite": "Hebdo",
    },
    {
        "Plateforme": "RESO France (Rennes/Nantes)",
        "Lien de recherche": "https://resofrance.fr/",
        "Nb offres estimé": "Variable",
        "Spécificité": "Agence recrutement spécialisée CHR Bretagne/Pays de la Loire.",
        "Fréquence visite": "Hebdo",
    },
]


# ─────────────────────────────────────────────
# CONNEXION GOOGLE SHEETS
# ─────────────────────────────────────────────

def get_gspread_client(credentials_file: str):
    """Connexion à Google Sheets via compte de service."""
    if not os.path.exists(credentials_file):
        raise FileNotFoundError(
            f"❌ Fichier credentials introuvable: {credentials_file}\n\n"
            "📋 INSTRUCTIONS:\n"
            "1. Aller sur https://console.cloud.google.com/\n"
            "2. Créer un projet → APIs & Services → Activer:\n"
            "   - Google Sheets API\n"
            "   - Google Drive API\n"
            "3. Créer identifiants → Compte de service → Télécharger JSON\n"
            "4. Renommer le fichier en 'credentials.json' dans ce dossier\n"
            "5. Relancer: python upload_to_google_sheets.py\n\n"
            "📌 Ou utilisez l'option OAuth:\n"
            "   python upload_to_google_sheets.py --oauth"
        )
    creds = Credentials.from_service_account_file(credentials_file, scopes=SCOPES)
    return gspread.authorize(creds)


def get_gspread_client_oauth():
    """Connexion via OAuth2 (ouvre le navigateur pour autorisation)."""
    flow = gspread.oauth(
        credentials_filename="oauth_credentials.json",
        authorized_user_filename="oauth_token.json",
    )
    return flow


# ─────────────────────────────────────────────
# CRÉATION DU GOOGLE SHEET
# ─────────────────────────────────────────────

def create_spreadsheet(client) -> gspread.Spreadsheet:
    """Crée le spreadsheet et le partage avec l'email configuré."""
    spreadsheet = client.create(SPREADSHEET_TITLE)

    # Partage en édition (optionnel - mettre votre email)
    # spreadsheet.share("votre.email@gmail.com", perm_type="user", role="writer")

    print(f"✅ Spreadsheet créé: {spreadsheet.title}")
    print(f"🔗 URL: https://docs.google.com/spreadsheets/d/{spreadsheet.id}")
    return spreadsheet


def setup_offres_sheet(spreadsheet: gspread.Spreadsheet, jobs: list[dict]):
    """Remplit l'onglet principal avec les offres d'emploi."""
    ws = spreadsheet.sheet1
    ws.update_title("🍽️ Offres d'emploi")

    # En-têtes
    ws.append_row(COLUMNS_ORDER, value_input_option="USER_ENTERED")

    # Données
    rows = []
    for job in jobs:
        row = [str(job.get(col, "")) for col in COLUMNS_ORDER]
        rows.append(row)

    if rows:
        ws.append_rows(rows, value_input_option="USER_ENTERED")

    # Mise en forme de l'en-tête
    header_format = {
        "backgroundColor": {"red": 0.2, "green": 0.2, "blue": 0.2},
        "textFormat": {
            "foregroundColor": {"red": 1, "green": 1, "blue": 1},
            "bold": True,
            "fontSize": 11,
        },
        "horizontalAlignment": "CENTER",
        "verticalAlignment": "MIDDLE",
    }
    ws.format("A1:M1", header_format)

    # Gel de la première ligne
    spreadsheet.batch_update({
        "requests": [
            {
                "updateSheetProperties": {
                    "properties": {
                        "sheetId": ws.id,
                        "gridProperties": {"frozenRowCount": 1},
                    },
                    "fields": "gridProperties.frozenRowCount",
                }
            }
        ]
    })

    print(f"  ✅ Onglet 'Offres d'emploi' créé avec {len(jobs)} offres")


def setup_jobboards_sheet(spreadsheet: gspread.Spreadsheet, jobboards: list[dict]):
    """Crée un onglet avec les jobboards à surveiller."""
    ws = spreadsheet.add_worksheet(title="📌 Jobboards à surveiller", rows=50, cols=10)

    headers = ["Plateforme", "Lien de recherche", "Nb offres estimé", "Spécificité", "Fréquence visite"]
    ws.append_row(headers, value_input_option="USER_ENTERED")

    rows = [[jb.get(h, "") for h in headers] for jb in jobboards]
    ws.append_rows(rows, value_input_option="USER_ENTERED")

    # Format en-tête
    ws.format("A1:E1", {
        "backgroundColor": {"red": 0.133, "green": 0.545, "blue": 0.133},
        "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1}, "bold": True},
        "horizontalAlignment": "CENTER",
    })

    print(f"  ✅ Onglet 'Jobboards' créé avec {len(jobboards)} plateformes")


def setup_suivi_sheet(spreadsheet: gspread.Spreadsheet):
    """Crée un onglet de suivi des candidatures."""
    ws = spreadsheet.add_worksheet(title="📋 Suivi candidatures", rows=100, cols=15)

    headers = [
        "Entreprise", "Poste", "Ville", "Date postulation",
        "Moyen de contact", "Contact (nom/email)", "Statut",
        "Date relance", "Réponse", "Notes", "Lien offre"
    ]
    ws.append_row(headers, value_input_option="USER_ENTERED")

    # Format en-tête
    ws.format(f"A1:{chr(64 + len(headers))}1", {
        "backgroundColor": {"red": 0.0, "green": 0.4, "blue": 0.8},
        "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1}, "bold": True},
        "horizontalAlignment": "CENTER",
    })

    # Exemple de ligne
    ws.append_row([
        "Crescendo Restauration", "Directeur Régional", "Bordeaux",
        datetime.now().strftime("%Y-%m-%d"),
        "Candidature en ligne", "", "À postuler",
        "", "", "Salaire 50k€+ très intéressant. Zone Sud.", "https://www.bordeaux-emplois.com/emplois/78719614.html"
    ])

    print("  ✅ Onglet 'Suivi candidatures' créé")


def setup_stats_sheet(spreadsheet: gspread.Spreadsheet, jobs: list[dict]):
    """Crée un onglet avec des statistiques visuelles."""
    ws = spreadsheet.add_worksheet(title="📊 Stats & Résumé", rows=50, cols=10)

    today = datetime.now().strftime("%d/%m/%Y")
    stats = [
        ["📊 STATISTIQUES DE RECHERCHE D'EMPLOI", ""],
        ["", ""],
        ["Date de mise à jour:", today],
        ["Total offres collectées:", len(jobs)],
        ["", ""],
        ["RÉPARTITION PAR RÉGION", ""],
    ]

    # Stats par région
    from collections import Counter
    regions = Counter(j.get("Région", "?") for j in jobs)
    for region, count in regions.most_common():
        stats.append([f"  {region}", count])

    stats += [
        ["", ""],
        ["RÉPARTITION PAR STATUT", ""],
    ]
    statuts = Counter(j.get("Statut", "?") for j in jobs)
    for statut, count in statuts.most_common():
        stats.append([f"  {statut}", count])

    stats += [
        ["", ""],
        ["RÉPARTITION PAR SECTEUR", ""],
    ]
    secteurs = Counter(j.get("Secteur", "?") for j in jobs)
    for secteur, count in secteurs.most_common():
        stats.append([f"  {secteur}", count])

    stats += [
        ["", ""],
        ["🎯 PROFIL RECHERCHÉ", ""],
        ["Poste visé:", "Directeur des Opérations / Directeur Multi-Sites"],
        ["Secteur cible:", "Restauration commerciale, collective, rapide"],
        ["Zone géographique:", "Brest → Bordeaux (arc Atlantique)"],
        ["Type de contrat:", "CDI statut cadre"],
        ["Salaire cible:", "50 000 - 70 000€ brut/an + avantages"],
        ["", ""],
        ["💡 SITES CLÉS À CONSULTER QUOTIDIENNEMENT", ""],
        ["APEC:", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration"],
        ["LinkedIn:", "https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois"],
        ["L'Hôtellerie-Restauration:", "https://www.lhotellerie-restauration.fr/emplois/direction"],
    ]

    ws.update("A1", stats, value_input_option="USER_ENTERED")

    # Formatage titre
    ws.format("A1", {
        "backgroundColor": {"red": 0.2, "green": 0.2, "blue": 0.2},
        "textFormat": {"foregroundColor": {"red": 1, "green": 1, "blue": 1}, "bold": True, "fontSize": 14},
    })

    print("  ✅ Onglet 'Stats & Résumé' créé")


# ─────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Upload offres emploi → Google Sheets")
    parser.add_argument("--csv", help="Fichier CSV source (optionnel)", default=None)
    parser.add_argument("--oauth", action="store_true", help="Utiliser OAuth2 au lieu d'un compte de service")
    parser.add_argument("--credentials", default=CREDENTIALS_FILE, help="Chemin vers le fichier credentials.json")
    args = parser.parse_args()

    print("=" * 60)
    print("📊 UPLOAD VERS GOOGLE SHEETS")
    print("   Recherche emploi - Directeur Opérations Restauration")
    print("=" * 60)

    # Chargement des données
    jobs = JOBS_DATA

    if args.csv and os.path.exists(args.csv):
        print(f"\n📂 Chargement depuis CSV: {args.csv}")
        df = pd.read_csv(args.csv, encoding="utf-8-sig")
        jobs = df.to_dict("records")
        print(f"  {len(jobs)} offres chargées")

    # Connexion Google Sheets
    print("\n🔐 Connexion à Google Sheets...")
    try:
        if args.oauth:
            client = get_gspread_client_oauth()
        else:
            client = get_gspread_client(args.credentials)
        print("  ✅ Connecté!")
    except FileNotFoundError as e:
        print(e)
        sys.exit(1)
    except Exception as e:
        print(f"  ❌ Erreur connexion: {e}")
        sys.exit(1)

    # Création du spreadsheet
    print("\n📝 Création du Google Sheet...")
    try:
        spreadsheet = create_spreadsheet(client)

        # Création des onglets
        print("\n📋 Remplissage des onglets...")
        setup_offres_sheet(spreadsheet, jobs)
        setup_jobboards_sheet(spreadsheet, JOBBOARDS_DATA)
        setup_suivi_sheet(spreadsheet)
        setup_stats_sheet(spreadsheet, jobs)

        print(f"\n{'=' * 60}")
        print("✅ TERMINÉ!")
        print(f"🔗 URL: https://docs.google.com/spreadsheets/d/{spreadsheet.id}")
        print(f"📊 {len(jobs)} offres dans l'onglet principal")
        print(f"{'=' * 60}")

    except Exception as e:
        print(f"  ❌ Erreur lors de la création: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    main()
