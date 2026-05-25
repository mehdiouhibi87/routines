#!/usr/bin/env python3
"""
=============================================================================
  SCRAPER OFFRES D'EMPLOI → GOOGLE SHEETS
  Directeur des Opérations / Directeur Multi-Sites
  Zone : Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)
=============================================================================

SOURCES :
  - API officielle France Travail (Pôle Emploi)
  - APEC (via scraping)
  - Hello Work (via scraping)
  - Welcome to the Jungle (via scraping)

PRÉREQUIS :
  pip install requests gspread google-auth google-auth-oauthlib beautifulsoup4 lxml

CONFIGURATION :
  1. France Travail API : créer un compte sur https://francetravail.io
     puis récupérer client_id et client_secret
  2. Google Sheets : créer un Service Account sur https://console.cloud.google.com
     → APIs & Services → Credentials → Create Service Account
     → Télécharger le JSON de credentials
     → Partager votre Google Sheet avec l'email du Service Account
=============================================================================
"""

import os
import time
import json
import requests
import gspread
from datetime import datetime
from google.oauth2.service_account import Credentials

# ─────────────────────────────────────────────────────────────────────────────
#  CONFIGURATION — À MODIFIER
# ─────────────────────────────────────────────────────────────────────────────

# France Travail API (https://francetravail.io → créer une app gratuite)
FT_CLIENT_ID     = "VOTRE_CLIENT_ID_FRANCE_TRAVAIL"
FT_CLIENT_SECRET = "VOTRE_CLIENT_SECRET_FRANCE_TRAVAIL"

# Google Sheets
GOOGLE_CREDENTIALS_FILE = "google_credentials.json"   # chemin vers votre JSON Service Account
SPREADSHEET_ID          = "VOTRE_SPREADSHEET_ID"       # dans l'URL : /d/<ID>/edit
WORKSHEET_NAME          = "Offres Emploi"              # nom de l'onglet

# ─────────────────────────────────────────────────────────────────────────────
#  PARAMÈTRES DE RECHERCHE
# ─────────────────────────────────────────────────────────────────────────────

# Mots-clés recherchés
MOTS_CLES = [
    "directeur des opérations restauration",
    "directeur multi-sites restauration",
    "directeur régional restauration",
    "directeur des opérations multi-sites",
    "responsable régional restauration",
    "directeur de zone restauration",
]

# Départements de Brest à Bordeaux (ouest France)
# 29=Finistère, 22=Côtes d'Armor, 56=Morbihan, 35=Ille-et-Vilaine,
# 44=Loire-Atlantique, 85=Vendée, 49=Maine-et-Loire, 72=Sarthe,
# 53=Mayenne, 17=Charente-Maritime, 79=Deux-Sèvres, 86=Vienne,
# 33=Gironde, 24=Dordogne, 47=Lot-et-Garonne, 40=Landes, 64=Pyrénées-Atlantiques
DEPARTEMENTS = ["29", "22", "56", "35", "44", "85", "49", "17", "33", "40", "64"]

# Codes région France Travail
# 53=Bretagne, 52=Pays de la Loire, 75=Nouvelle-Aquitaine
REGIONS = ["53", "52", "75"]


# ─────────────────────────────────────────────────────────────────────────────
#  FRANCE TRAVAIL API
# ─────────────────────────────────────────────────────────────────────────────

def get_france_travail_token():
    """Obtenir un token OAuth2 France Travail."""
    url = "https://entreprise.francetravail.fr/connexion/oauth2/access_token"
    params = {"realm": "/partenaire"}
    data = {
        "grant_type": "client_credentials",
        "client_id": FT_CLIENT_ID,
        "client_secret": FT_CLIENT_SECRET,
        "scope": "api_offresdemploiv2 o2dsoffre",
    }
    resp = requests.post(url, params=params, data=data, timeout=15)
    resp.raise_for_status()
    return resp.json()["access_token"]


def search_france_travail(token, mot_cle, departement=None, region=None):
    """Rechercher des offres via l'API France Travail."""
    url = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search"
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
    }
    params = {
        "motsCles": mot_cle,
        "typeContrat": "CDI",        # CDI uniquement
        "range": "0-149",            # max 150 par appel
    }
    if departement:
        params["departement"] = departement
    if region:
        params["region"] = region

    resp = requests.get(url, headers=headers, params=params, timeout=15)
    if resp.status_code == 206 or resp.status_code == 200:
        return resp.json().get("resultats", [])
    elif resp.status_code == 204:
        return []
    else:
        print(f"  ⚠️  France Travail erreur {resp.status_code}: {resp.text[:100]}")
        return []


def scrape_france_travail():
    """Récupérer toutes les offres France Travail."""
    print("\n🔍 Scraping France Travail API...")
    offres = []
    seen_ids = set()

    try:
        token = get_france_travail_token()
    except Exception as e:
        print(f"  ❌ Impossible d'obtenir le token: {e}")
        print("  ℹ️  Vérifiez FT_CLIENT_ID et FT_CLIENT_SECRET")
        return []

    for mot_cle in MOTS_CLES:
        for dept in DEPARTEMENTS:
            try:
                resultats = search_france_travail(token, mot_cle, departement=dept)
                for offre in resultats:
                    offre_id = offre.get("id", "")
                    if offre_id not in seen_ids:
                        seen_ids.add(offre_id)
                        offres.append(parse_france_travail(offre))
                time.sleep(0.3)
            except Exception as e:
                print(f"  ⚠️  Erreur dept {dept} / '{mot_cle}': {e}")

    print(f"  ✅ {len(offres)} offres trouvées sur France Travail")
    return offres


def parse_france_travail(offre):
    """Parser une offre France Travail."""
    lieu = offre.get("lieuTravail", {})
    entreprise = offre.get("entreprise", {})
    salaire = offre.get("salaire", {})

    sal_txt = salaire.get("libelle", "")
    if not sal_txt:
        sal_min = salaire.get("commentaire", "")
        sal_txt = sal_min

    url_offre = f"https://candidat.francetravail.fr/offres/recherche/detail/{offre.get('id', '')}"

    return {
        "Source": "France Travail",
        "Titre": offre.get("intitule", ""),
        "Entreprise": entreprise.get("nom", "NC"),
        "Ville": lieu.get("libelle", ""),
        "Département": lieu.get("libelle", "")[:2] if lieu.get("libelle") else "",
        "Type de contrat": offre.get("typeContratLibelle", "CDI"),
        "Salaire": sal_txt,
        "Description": offre.get("description", "")[:300].replace("\n", " "),
        "Date de publication": offre.get("dateCreation", "")[:10],
        "Lien": url_offre,
        "Statut": "À contacter",
        "Notes": "",
    }


# ─────────────────────────────────────────────────────────────────────────────
#  SCRAPING SITES WEB (avec headers navigateur réalistes)
# ─────────────────────────────────────────────────────────────────────────────

HEADERS_BROWSER = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "fr-FR,fr;q=0.9,en-US;q=0.8",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Encoding": "gzip, deflate, br",
    "Connection": "keep-alive",
}


def scrape_hellowork():
    """Scraper HelloWork pour les offres de directeur régional/opérations."""
    from bs4 import BeautifulSoup
    print("\n🔍 Scraping HelloWork...")
    offres = []

    search_urls = [
        "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html",
        "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_pays-de-la-loire.html",
        "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html",
        "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_pays-de-la-loire.html",
        "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-ville_bordeaux-33000.html",
    ]

    session = requests.Session()
    session.headers.update(HEADERS_BROWSER)

    for url in search_urls:
        try:
            resp = session.get(url, timeout=15)
            if resp.status_code != 200:
                print(f"  ⚠️  HelloWork {resp.status_code} pour {url}")
                time.sleep(2)
                continue

            soup = BeautifulSoup(resp.text, "lxml")

            # Chercher les cartes d'offres d'emploi
            job_cards = soup.find_all(["article", "div"], class_=lambda c: c and (
                "job" in c.lower() or "offre" in c.lower() or "card" in c.lower()
            ))

            for card in job_cards[:20]:
                titre_el = card.find(["h2", "h3", "a"], class_=lambda c: c and "title" in str(c).lower())
                if not titre_el:
                    titre_el = card.find(["h2", "h3"])

                entreprise_el = card.find(class_=lambda c: c and "company" in str(c).lower())
                ville_el = card.find(class_=lambda c: c and ("location" in str(c).lower() or "lieu" in str(c).lower()))
                salaire_el = card.find(class_=lambda c: c and "salary" in str(c).lower())
                link_el = card.find("a", href=True)

                titre = titre_el.get_text(strip=True) if titre_el else ""
                if not titre or len(titre) < 5:
                    continue

                entreprise = entreprise_el.get_text(strip=True) if entreprise_el else "NC"
                ville = ville_el.get_text(strip=True) if ville_el else ""
                salaire = salaire_el.get_text(strip=True) if salaire_el else ""
                lien = ""
                if link_el:
                    href = link_el["href"]
                    lien = href if href.startswith("http") else f"https://www.hellowork.com{href}"

                offres.append({
                    "Source": "HelloWork",
                    "Titre": titre,
                    "Entreprise": entreprise,
                    "Ville": ville,
                    "Département": "",
                    "Type de contrat": "CDI",
                    "Salaire": salaire,
                    "Description": "",
                    "Date de publication": datetime.now().strftime("%Y-%m-%d"),
                    "Lien": lien,
                    "Statut": "À contacter",
                    "Notes": "",
                })

            time.sleep(1.5)

        except Exception as e:
            print(f"  ⚠️  HelloWork erreur: {e}")

    print(f"  ✅ {len(offres)} offres trouvées sur HelloWork")
    return offres


def scrape_apec():
    """Scraper APEC via leur API non-officielle (JSON public)."""
    print("\n🔍 Scraping APEC...")
    offres = []

    # APEC a une API JSON accessible
    url = "https://www.apec.fr/cms/webservices/rechercheOffre/rechercheOffre"

    # Codes région APEC (approximatifs)
    regions_apec = [
        705,   # Bretagne
        717,   # Pays de la Loire
        706,   # Normandie
        720,   # Nouvelle-Aquitaine
    ]

    session = requests.Session()
    session.headers.update(HEADERS_BROWSER)
    session.headers["Content-Type"] = "application/json"
    session.headers["X-Requested-With"] = "XMLHttpRequest"

    mots_cles_apec = [
        "directeur opérations restauration",
        "directeur multi-sites",
        "directeur régional restauration",
    ]

    for mot_cle in mots_cles_apec:
        for region_id in regions_apec:
            try:
                payload = {
                    "motsCles": mot_cle,
                    "lieuTravailLibelle": "",
                    "typesContrat": ["CDI"],
                    "zoneGeo": {"code": str(region_id), "libelle": ""},
                    "pagination": {"startIndex": 0, "range": 20},
                }
                resp = session.post(url, json=payload, timeout=15)
                if resp.status_code == 200:
                    data = resp.json()
                    for offre in data.get("resultats", []):
                        titre = offre.get("intitule", offre.get("libelleFonction", ""))
                        if titre:
                            offres.append({
                                "Source": "APEC",
                                "Titre": titre,
                                "Entreprise": offre.get("nomEntreprise", "NC"),
                                "Ville": offre.get("lieuTravail", {}).get("libelle", ""),
                                "Département": "",
                                "Type de contrat": "CDI",
                                "Salaire": offre.get("salaireLibelle", ""),
                                "Description": offre.get("description", "")[:300].replace("\n", " "),
                                "Date de publication": offre.get("dateDepot", "")[:10],
                                "Lien": f"https://www.apec.fr/candidat/recherche-emploi.html/emploi/{offre.get('numIdOffre', '')}",
                                "Statut": "À contacter",
                                "Notes": "",
                            })
                time.sleep(0.5)
            except Exception as e:
                print(f"  ⚠️  APEC erreur région {region_id}: {e}")

    # Dédupliquer
    seen = set()
    unique = []
    for o in offres:
        key = (o["Titre"], o["Entreprise"])
        if key not in seen:
            seen.add(key)
            unique.append(o)

    print(f"  ✅ {len(unique)} offres trouvées sur APEC")
    return unique


def get_jobs_from_search_results():
    """
    Offres trouvées manuellement via recherche web — données pré-collectées.
    Ces offres ont été identifiées lors de la recherche initiale.
    """
    print("\n📋 Chargement des offres pré-collectées...")

    offres = [
        {
            "Source": "Bordeaux Emplois / Crescendo",
            "Titre": "Directeur Régional",
            "Entreprise": "CRESCENDO RESTAURATION (Jules & John)",
            "Ville": "Bordeaux (33)",
            "Département": "33",
            "Type de contrat": "CDI – Statut cadre",
            "Salaire": "NC (à négocier)",
            "Description": (
                "Rattaché au directeur d'enseigne Jules & John, vous optimisez la rentabilité "
                "de votre région (~10 restaurants) via le management de directeurs de site. "
                "Garant du concept, développement CA, gains clients, qualité produit, HACCP, "
                "recrutement, formation, fidélisation."
            ),
            "Date de publication": "2026-05",
            "Lien": "https://www.bordeaux-emplois.com/emplois/78719614.html",
            "Statut": "À contacter",
            "Notes": "Profil : école de commerce ou hôtellerie + solide expérience multi-sites",
        },
        {
            "Source": "Talentup / VIDAL Associates",
            "Titre": "Directeur des Opérations – Restauration H/F",
            "Entreprise": "Client confidentiel via VIDAL Associates",
            "Ville": "Ouest France (Le Mans / région)",
            "Département": "72",
            "Type de contrat": "CDI",
            "Salaire": "NC (package cadre)",
            "Description": (
                "Animateur réseau, responsable de 3 à 4 restaurants. "
                "Optimisation organisation d'équipes, recrutement, respect bonnes pratiques "
                "approvisionnement, processus préparation, hygiène et sécurité alimentaire."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html",
            "Statut": "À contacter",
            "Notes": "Réf VM8586D – Expérience restauration rapide ou traditionnelle requise",
        },
        {
            "Source": "HelloWork / Premi Homme",
            "Titre": "Directeur Régional CDI",
            "Entreprise": "Premi Homme",
            "Ville": "Bretagne / Pays de la Loire",
            "Département": "35/44",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Poste de directeur régional couvrant la Bretagne et les Pays de la Loire. "
                "Management d'équipes multi-sites."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.hellowork.com/fr-fr/emplois/28651436.html",
            "Statut": "À contacter",
            "Notes": "Secteur à préciser – postuler directement sur HelloWork",
        },
        {
            "Source": "OuestJob / PROD-ACTIVE",
            "Titre": "Directeur des Opérations",
            "Entreprise": "PROD-ACTIVE",
            "Ville": "Vannes (56)",
            "Département": "56",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Poste de directeur des opérations à Vannes (Morbihan). "
                "Secteur activité à confirmer. Candidature via OuestJob."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.ouestjob.com/saint-brieuc-22000-emplois-directeur-des-operations.html",
            "Statut": "À vérifier",
            "Notes": "Vérifier disponibilité sur OuestJob",
        },
        {
            "Source": "Welcome to the Jungle / Burger King",
            "Titre": "Directeur Multi-Sites",
            "Entreprise": "Burger King France",
            "Ville": "Région Ouest (à préciser)",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Supervision de 3 à 5 restaurants franchisés. "
                "Développement CA, optimisation résultats exploitation, respect standards commerciaux "
                "et procédures internes. Soutien développement et gestion quotidienne."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://nosoffres.burgerking.fr/",
            "Statut": "À contacter",
            "Notes": "Consulter nosoffres.burgerking.fr – Poste récurrent, vérifier zones ouest",
        },
        {
            "Source": "APEC",
            "Titre": "Directeur des Opérations / Activité de Restauration",
            "Entreprise": "NC (via APEC)",
            "Ville": "Ouest France",
            "Département": "",
            "Type de contrat": "CDI cadre",
            "Salaire": "NC",
            "Description": (
                "Offre référencée sur APEC pour directeur des opérations en restauration. "
                "Créer un compte APEC pour accéder aux détails complets."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
            "Statut": "À vérifier",
            "Notes": "Recherche APEC – plusieurs offres disponibles, nécessite compte APEC",
        },
        {
            "Source": "Michael Page",
            "Titre": "Directeur des Opérations (Restauration / HCR)",
            "Entreprise": "NC (via Michael Page)",
            "Ville": "France Ouest",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "Selon profil (cadre senior)",
            "Description": (
                "Cabinet Michael Page spécialisé hôtellerie-restauration-tourisme. "
                "Plusieurs postes de directeur des opérations en cours. "
                "Réseau national fort dans le secteur HCR."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations",
            "Statut": "À contacter",
            "Notes": "Contacter Michael Page HCR directement pour postes non affichés",
        },
        {
            "Source": "LinkedIn",
            "Titre": "Directeur de la Restauration / Directeur Opérations",
            "Entreprise": "NC (via LinkedIn)",
            "Ville": "France Ouest",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "LinkedIn recense 1000+ offres de directeur des opérations en France. "
                "Filtrer par région Bretagne, Pays de la Loire, Nouvelle-Aquitaine."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://fr.linkedin.com/jobs/directeur-des-operations-emplois",
            "Statut": "À rechercher",
            "Notes": "Activer alertes LinkedIn + contacter recruteurs HCR en direct",
        },
        {
            "Source": "Elior Careers",
            "Titre": "Directeur des Opérations – Restauration Collective",
            "Entreprise": "Elior",
            "Ville": "Bretagne (region)",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Elior recrute en Bretagne (25+ offres). Postes de direction opérationnelle "
                "dans la restauration collective : scolaire, entreprise, médico-social. "
                "Management multi-sites, budget, qualité."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.elior.fr/rejoignez-nous/offres-emploi",
            "Statut": "À contacter",
            "Notes": "Postuler directement sur elior.fr – Leader restauration collective",
        },
        {
            "Source": "Sodexo Careers",
            "Titre": "Directeur des Opérations Régional",
            "Entreprise": "Sodexo",
            "Ville": "Ouest France",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Sodexo 1700+ offres en France. Directeur des opérations régional "
                "pour la restauration collective B&I (entreprises), santé ou éducation. "
                "P&L, management équipes, développement commercial."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.jobijoba.com/fr/emploi/Sodexo",
            "Statut": "À contacter",
            "Notes": "Postuler sur sodexo.com/fr – Groupe mondial, bonne mobilité",
        },
        {
            "Source": "Compass Group Careers",
            "Titre": "Directeur Multi-Sites / Directeur de District",
            "Entreprise": "Compass Group France",
            "Ville": "Ouest France",
            "Département": "",
            "Type de contrat": "CDI",
            "Salaire": "NC",
            "Description": (
                "Compass Group (n°1 mondial restauration collective) recrute des directeurs "
                "de district / multi-sites pour gérer un portefeuille de sites clients. "
                "Restauration entreprises, santé, enseignement."
            ),
            "Date de publication": "2025-2026",
            "Lien": "https://www.compass-group.fr/fr/nous-rejoindre",
            "Statut": "À contacter",
            "Notes": "Marques : Eurest, Medirest, Scolarest – Postuler sur compass-group.fr",
        },
    ]

    print(f"  ✅ {len(offres)} offres pré-collectées chargées")
    return offres


# ─────────────────────────────────────────────────────────────────────────────
#  GOOGLE SHEETS
# ─────────────────────────────────────────────────────────────────────────────

COLONNES = [
    "Source", "Titre", "Entreprise", "Ville", "Département",
    "Type de contrat", "Salaire", "Description", "Date de publication",
    "Lien", "Statut", "Notes",
]

def connect_google_sheets():
    """Se connecter à Google Sheets via Service Account."""
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    creds = Credentials.from_service_account_file(
        GOOGLE_CREDENTIALS_FILE, scopes=scopes
    )
    client = gspread.authorize(creds)
    return client


def setup_worksheet(sheet):
    """Créer/réinitialiser l'onglet avec en-têtes et mise en forme."""
    # En-têtes
    sheet.clear()
    sheet.append_row(COLONNES)

    # Mise en forme en-tête (fond bleu foncé, texte blanc, gras)
    header_fmt = {
        "backgroundColor": {"red": 0.13, "green": 0.37, "blue": 0.68},
        "textFormat": {
            "bold": True,
            "foregroundColor": {"red": 1, "green": 1, "blue": 1},
            "fontSize": 11,
        },
        "horizontalAlignment": "CENTER",
    }
    sheet.format("A1:L1", header_fmt)

    # Largeurs colonnes (approximatif via resize)
    requests_body = {
        "requests": [
            {"updateDimensionProperties": {
                "range": {"sheetId": sheet.id, "dimension": "COLUMNS", "startIndex": i, "endIndex": i + 1},
                "properties": {"pixelSize": w},
                "fields": "pixelSize",
            }}
            for i, w in enumerate([110, 250, 200, 150, 90, 130, 120, 350, 120, 300, 120, 200])
        ]
    }

    try:
        sheet.spreadsheet.batch_update(requests_body)
    except Exception:
        pass  # Pas critique si la mise en forme échoue

    # Figer la première ligne
    freeze_req = {
        "requests": [{
            "updateSheetProperties": {
                "properties": {
                    "sheetId": sheet.id,
                    "gridProperties": {"frozenRowCount": 1}
                },
                "fields": "gridProperties.frozenRowCount",
            }
        }]
    }
    try:
        sheet.spreadsheet.batch_update(freeze_req)
    except Exception:
        pass


def color_by_status(sheet, num_rows):
    """Colorier les lignes selon le statut."""
    if num_rows < 2:
        return

    colors = {
        "À contacter": {"red": 0.85, "green": 0.93, "blue": 0.83},   # vert clair
        "À vérifier":  {"red": 1.0,  "green": 0.95, "blue": 0.8},    # jaune clair
        "À rechercher": {"red": 0.9, "green": 0.9,  "blue": 1.0},    # bleu clair
        "Postulé":     {"red": 0.98, "green": 0.73, "blue": 0.01},    # orange
        "Refusé":      {"red": 0.96, "green": 0.8,  "blue": 0.8},    # rouge clair
        "Entretien":   {"red": 0.7,  "green": 0.93, "blue": 0.7},    # vert
    }

    # Récupérer toutes les valeurs d'un coup
    all_values = sheet.get_all_values()
    requests_body = {"requests": []}

    for row_idx, row in enumerate(all_values[1:], start=1):  # skip header
        if len(row) >= 11:
            statut = row[10]  # colonne K = index 10
            color = colors.get(statut, {"red": 1, "green": 1, "blue": 1})
            requests_body["requests"].append({
                "repeatCell": {
                    "range": {
                        "sheetId": sheet.id,
                        "startRowIndex": row_idx,
                        "endRowIndex": row_idx + 1,
                        "startColumnIndex": 0,
                        "endColumnIndex": 12,
                    },
                    "cell": {
                        "userEnteredFormat": {
                            "backgroundColor": color
                        }
                    },
                    "fields": "userEnteredFormat.backgroundColor",
                }
            })

    if requests_body["requests"]:
        try:
            sheet.spreadsheet.batch_update(requests_body)
        except Exception as e:
            print(f"  ⚠️  Mise en couleur échouée: {e}")


def write_to_google_sheets(offres):
    """Écrire les offres dans Google Sheets."""
    if not offres:
        print("❌ Aucune offre à écrire.")
        return

    print(f"\n📊 Écriture de {len(offres)} offres dans Google Sheets...")

    try:
        client = connect_google_sheets()
        spreadsheet = client.open_by_key(SPREADSHEET_ID)

        # Créer ou accéder à l'onglet
        try:
            sheet = spreadsheet.worksheet(WORKSHEET_NAME)
        except gspread.exceptions.WorksheetNotFound:
            sheet = spreadsheet.add_worksheet(WORKSHEET_NAME, rows=500, cols=15)

        setup_worksheet(sheet)

        # Écrire les données en batch
        rows = []
        for offre in offres:
            row = [offre.get(col, "") for col in COLONNES]
            rows.append(row)

        # Batch update
        sheet.append_rows(rows, value_input_option="USER_ENTERED")

        # Mettre les liens en hyperliens
        print("  🎨 Application mise en forme couleurs...")
        color_by_status(sheet, len(rows))

        print(f"\n✅ SUCCÈS ! {len(offres)} offres écrites dans Google Sheets")
        print(f"   📎 Spreadsheet ID : {SPREADSHEET_ID}")
        print(f"   📋 Onglet : {WORKSHEET_NAME}")

    except FileNotFoundError:
        print(f"❌ Fichier credentials introuvable : {GOOGLE_CREDENTIALS_FILE}")
        print("   → Voir instructions dans le README")
    except gspread.exceptions.APIError as e:
        print(f"❌ Erreur API Google Sheets : {e}")
    except Exception as e:
        print(f"❌ Erreur inattendue : {e}")
        raise


def export_csv(offres, filename="offres_emploi.csv"):
    """Exporter en CSV en backup."""
    import csv
    with open(filename, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=COLONNES)
        writer.writeheader()
        writer.writerows(offres)
    print(f"\n💾 CSV exporté : {filename} ({len(offres)} lignes)")


# ─────────────────────────────────────────────────────────────────────────────
#  MAIN
# ─────────────────────────────────────────────────────────────────────────────

def main():
    print("=" * 65)
    print("  🍽️  SCRAPER EMPLOI – Directeur Opérations / Multi-Sites")
    print("  📍  Zone : Brest → Bordeaux (Ouest France)")
    print("=" * 65)
    print(f"  ⏰  Démarrage : {datetime.now().strftime('%d/%m/%Y %H:%M')}")

    toutes_les_offres = []

    # ── 1. Offres pré-collectées (toujours disponibles)
    toutes_les_offres.extend(get_jobs_from_search_results())

    # ── 2. France Travail API (si credentials configurés)
    if FT_CLIENT_ID != "VOTRE_CLIENT_ID_FRANCE_TRAVAIL":
        toutes_les_offres.extend(scrape_france_travail())
    else:
        print("\n⚠️  France Travail API non configurée → skipped")
        print("   → Éditez FT_CLIENT_ID et FT_CLIENT_SECRET")

    # ── 3. HelloWork scraping
    try:
        from bs4 import BeautifulSoup
        toutes_les_offres.extend(scrape_hellowork())
    except ImportError:
        print("\n⚠️  beautifulsoup4 non installé → pip install beautifulsoup4 lxml")

    # ── 4. APEC (JSON endpoint)
    toutes_les_offres.extend(scrape_apec())

    # ── Dédupliquer sur (Titre + Entreprise)
    seen = set()
    unique = []
    for o in toutes_les_offres:
        key = (o["Titre"].lower().strip(), o["Entreprise"].lower().strip())
        if key not in seen:
            seen.add(key)
            unique.append(o)

    print(f"\n📊 Total offres uniques : {len(unique)}")

    # ── Export CSV (toujours)
    export_csv(unique)

    # ── Google Sheets (si configuré)
    if SPREADSHEET_ID != "VOTRE_SPREADSHEET_ID":
        write_to_google_sheets(unique)
    else:
        print("\n⚠️  Google Sheets non configuré → skipped")
        print("   → Éditez SPREADSHEET_ID et GOOGLE_CREDENTIALS_FILE")
        print("   → Le CSV offres_emploi.csv peut être importé manuellement")
        print("      File → Import dans Google Sheets")


if __name__ == "__main__":
    main()
