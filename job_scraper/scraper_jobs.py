"""
=============================================================
 SCRAPER OFFRES EMPLOI - Directeur des Opérations / Multi-sites
 Zone : Brest → Bordeaux (Bretagne, Normandie, Pays de Loire,
        Poitou-Charentes, Nouvelle-Aquitaine)
 Cible : Restauration + secteurs transposables
 Sortie : Google Sheets (via gspread)
=============================================================

INSTALLATION :
    pip install requests beautifulsoup4 gspread google-auth lxml selenium

GOOGLE SHEETS - Prérequis :
    1. Aller sur https://console.cloud.google.com/
    2. Créer un projet → activer "Google Sheets API" et "Google Drive API"
    3. Créer un compte de service → télécharger le JSON credentials
    4. Partager votre Google Sheet avec l'email du compte de service
    5. Renseigner GOOGLE_CREDENTIALS_FILE et SPREADSHEET_ID ci-dessous

USAGE :
    python scraper_jobs.py
"""

import time
import random
import json
import csv
import re
import logging
from datetime import datetime
from pathlib import Path

import requests
from bs4 import BeautifulSoup

# ─── Tentative import gspread (optionnel) ─────────────────────────────────────
try:
    import gspread
    from google.oauth2.service_account import Credentials
    GSPREAD_AVAILABLE = True
except ImportError:
    GSPREAD_AVAILABLE = False
    print("⚠  gspread non installé → export CSV uniquement (pip install gspread google-auth)")

# ─── CONFIGURATION ────────────────────────────────────────────────────────────
GOOGLE_CREDENTIALS_FILE = "credentials.json"   # ← chemin vers votre fichier JSON Google
SPREADSHEET_ID          = "VOTRE_SPREADSHEET_ID_ICI"  # ← ID de votre Google Sheet
SHEET_TAB_NAME          = "Offres Emploi"

CSV_OUTPUT              = "offres_emploi.csv"

# Zones géographiques cibles (Brest → Bordeaux, côte ouest)
DEPARTEMENTS = [
    "29",  # Finistère (Brest)
    "22",  # Côtes-d'Armor
    "56",  # Morbihan
    "35",  # Ille-et-Vilaine (Rennes)
    "44",  # Loire-Atlantique (Nantes)
    "85",  # Vendée
    "17",  # Charente-Maritime (La Rochelle)
    "79",  # Deux-Sèvres
    "86",  # Vienne (Poitiers)
    "33",  # Gironde (Bordeaux)
    "40",  # Landes
    "64",  # Pyrénées-Atlantiques (Bayonne)
    "50",  # Manche
    "14",  # Calvados (Caen)
    "72",  # Sarthe
    "49",  # Maine-et-Loire (Angers)
]

REGIONS = ["Bretagne", "Normandie", "Pays de la Loire", "Nouvelle-Aquitaine", "Poitou-Charentes"]
VILLES  = ["Brest", "Rennes", "Nantes", "Bordeaux", "La Rochelle", "Poitiers", "Vannes",
           "Saint-Nazaire", "Angers", "Bayonne", "Caen", "Le Mans", "Quimper"]

# Mots-clés métier
KEYWORDS_PRINCIPAL = [
    "directeur des opérations",
    "directeur des operations",
    "directeur multi-sites",
    "directeur multi sites",
    "directeur régional",
    "directeur regional",
    "directeur opérationnel",
    "directeur operationnel",
]
KEYWORDS_SECONDAIRE = [
    "directeur restauration",
    "responsable multi-sites",
    "responsable régional restauration",
    "directeur de zone restauration",
]

# Headers navigateur pour éviter le blocage
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Referer": "https://www.google.fr/",
}

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger(__name__)

# ─── MODÈLE D'UNE OFFRE ───────────────────────────────────────────────────────
def new_job(
    titre="", entreprise="", ville="", region="", departement="",
    contrat="CDI", salaire="", description="", url="",
    source="", date_publication="", pertinence=""
):
    return {
        "Titre"          : titre,
        "Entreprise"     : entreprise,
        "Ville"          : ville,
        "Région"         : region,
        "Département"    : departement,
        "Type Contrat"   : contrat,
        "Salaire"        : salaire,
        "Description"    : description[:500],    # tronqué pour le Sheet
        "URL"            : url,
        "Source"         : source,
        "Date Publication": date_publication or datetime.now().strftime("%Y-%m-%d"),
        "Pertinence"     : pertinence,
        "Statut"         : "À contacter",
    }

# ─── SCRAPER FRANCE TRAVAIL (ex-Pôle Emploi) via API officielle ───────────────
def scrape_france_travail(client_id: str = "", client_secret: str = "") -> list[dict]:
    """
    Utilise l'API officielle France Travail.
    Créer un compte partenaire sur : https://francetravail.io/
    Puis renseigner client_id et client_secret.
    Sans credentials → scraping HTML en fallback.
    """
    offres = []

    if not client_id:
        log.warning("France Travail API : pas de credentials → skip (voir commentaire)")
        return offres

    # Obtention du token OAuth2
    token_url = "https://entreprise.francetravail.fr/connexion/oauth2/access_token"
    try:
        resp = requests.post(token_url, data={
            "grant_type"   : "client_credentials",
            "client_id"    : client_id,
            "client_secret": client_secret,
            "scope"        : "api_offresdemploiv2 o2dsoffre",
        }, timeout=15)
        token = resp.json().get("access_token")
    except Exception as e:
        log.error(f"France Travail auth error: {e}")
        return offres

    headers_ft = {**HEADERS, "Authorization": f"Bearer {token}"}
    base_url = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search"

    for kw in KEYWORDS_PRINCIPAL[:3]:
        for dep in DEPARTEMENTS[:6]:
            try:
                params = {
                    "motsCles"     : kw,
                    "departement"  : dep,
                    "typeContrat"  : "CDI",
                    "nbResultatsParPage": 150,
                }
                r = requests.get(base_url, params=params, headers=headers_ft, timeout=15)
                data = r.json()
                for o in data.get("resultats", []):
                    lieu = o.get("lieuTravail", {})
                    offres.append(new_job(
                        titre            = o.get("intitule", ""),
                        entreprise       = o.get("entreprise", {}).get("nom", ""),
                        ville            = lieu.get("libelle", ""),
                        departement      = dep,
                        contrat          = o.get("typeContrat", "CDI"),
                        salaire          = o.get("salaire", {}).get("libelle", ""),
                        description      = o.get("description", ""),
                        url              = o.get("origineOffre", {}).get("urlOrigine", ""),
                        source           = "France Travail API",
                        date_publication = o.get("dateCreation", "")[:10],
                        pertinence       = "⭐⭐⭐" if "opération" in o.get("intitule","").lower() else "⭐⭐",
                    ))
                time.sleep(random.uniform(0.5, 1.2))
            except Exception as e:
                log.error(f"France Travail search error ({kw} / {dep}): {e}")

    return offres


# ─── SCRAPER HELLOWORK ────────────────────────────────────────────────────────
def scrape_hellowork() -> list[dict]:
    offres = []
    session = requests.Session()
    session.headers.update(HEADERS)

    searches = [
        ("directeur-des-operations", "bretagne"),
        ("directeur-des-operations", "pays-de-la-loire"),
        ("directeur-des-operations", "nouvelle-aquitaine"),
        ("directeur-de-restaurant",  "bretagne"),
        ("directeur-de-restaurant",  "pays-de-la-loire"),
        ("directeur-de-restaurant",  "nouvelle-aquitaine"),
        ("directeur-regional",       "bretagne"),
        ("directeur-regional",       "nouvelle-aquitaine"),
    ]

    for metier, region in searches:
        url = f"https://www.hellowork.com/fr-fr/emploi/metier_{metier}-region_{region}.html"
        try:
            r = session.get(url, timeout=20)
            if r.status_code != 200:
                log.warning(f"Hellowork {url} → {r.status_code}")
                continue
            soup = BeautifulSoup(r.text, "lxml")
            cards = soup.select("article[data-js-component]") or soup.select(".job-card") or soup.select("[class*='JobCard']")
            for card in cards:
                titre_el    = card.select_one("h2, h3, [class*='title']")
                ent_el      = card.select_one("[class*='company'], [class*='employer']")
                loc_el      = card.select_one("[class*='location'], [class*='city']")
                contrat_el  = card.select_one("[class*='contract'], [class*='type']")
                salaire_el  = card.select_one("[class*='salary'], [class*='remuneration']")
                link_el     = card.select_one("a[href]")

                offres.append(new_job(
                    titre       = titre_el.get_text(strip=True)   if titre_el   else "",
                    entreprise  = ent_el.get_text(strip=True)     if ent_el     else "",
                    ville       = loc_el.get_text(strip=True)     if loc_el     else "",
                    region      = region.replace("-", " ").title(),
                    contrat     = contrat_el.get_text(strip=True) if contrat_el else "CDI",
                    salaire     = salaire_el.get_text(strip=True) if salaire_el else "",
                    url         = "https://www.hellowork.com" + (link_el["href"] if link_el and link_el["href"].startswith("/") else (link_el["href"] if link_el else "")),
                    source      = "Hellowork",
                    pertinence  = "⭐⭐⭐" if "opérations" in (titre_el.get_text() if titre_el else "").lower() else "⭐⭐",
                ))
            log.info(f"Hellowork {metier}/{region} → {len(cards)} offres")
            time.sleep(random.uniform(2, 4))
        except Exception as e:
            log.error(f"Hellowork error {url}: {e}")

    return offres


# ─── SCRAPER INDEED (via search HTML) ─────────────────────────────────────────
def scrape_indeed() -> list[dict]:
    offres = []
    session = requests.Session()
    session.headers.update(HEADERS)

    searches = [
        ("directeur+opérations+restauration", "Bretagne"),
        ("directeur+opérations+restauration", "Nantes"),
        ("directeur+opérations+restauration", "Bordeaux"),
        ("directeur+multi-sites+restauration", "France"),
        ("directeur+régional+restauration", "Bretagne"),
        ("directeur+régional+restauration", "Bordeaux"),
    ]

    for query, location in searches:
        url = f"https://fr.indeed.com/emplois?q={query}&l={location}&sort=date"
        try:
            r = session.get(url, timeout=20)
            if r.status_code != 200:
                log.warning(f"Indeed {url} → {r.status_code}")
                continue
            soup = BeautifulSoup(r.text, "lxml")
            # Indeed utilise du JSON embarqué dans la page
            scripts = soup.find_all("script", type="application/ld+json")
            for script in scripts:
                try:
                    data = json.loads(script.string)
                    if isinstance(data, list):
                        items = data
                    elif data.get("@type") == "ItemList":
                        items = data.get("itemListElement", [])
                    else:
                        items = [data]
                    for item in items:
                        job = item.get("item", item)
                        if job.get("@type") != "JobPosting":
                            continue
                        loc = job.get("jobLocation", {}).get("address", {})
                        offres.append(new_job(
                            titre       = job.get("title", ""),
                            entreprise  = job.get("hiringOrganization", {}).get("name", ""),
                            ville       = loc.get("addressLocality", ""),
                            region      = loc.get("addressRegion", location),
                            contrat     = job.get("employmentType", "CDI"),
                            salaire     = str(job.get("baseSalary", {}).get("value", {}).get("value", "")),
                            description = job.get("description", ""),
                            url         = job.get("url", ""),
                            source      = "Indeed",
                            date_publication = job.get("datePosted", "")[:10],
                            pertinence  = "⭐⭐⭐",
                        ))
                except Exception:
                    pass
            # Fallback : cartes HTML classiques
            cards = soup.select(".job_seen_beacon, .tapItem, [data-jk]")
            for card in cards:
                titre_el  = card.select_one("h2.jobTitle, [class*='title']")
                ent_el    = card.select_one("[class*='companyName'], [data-testid='company-name']")
                loc_el    = card.select_one("[data-testid='text-location'], [class*='location']")
                link_el   = card.select_one("a[href*='/voir/']")
                offres.append(new_job(
                    titre      = titre_el.get_text(strip=True) if titre_el else "",
                    entreprise = ent_el.get_text(strip=True)   if ent_el   else "",
                    ville      = loc_el.get_text(strip=True)   if loc_el   else location,
                    region     = location,
                    url        = "https://fr.indeed.com" + (link_el["href"] if link_el else ""),
                    source     = "Indeed",
                    pertinence = "⭐⭐",
                ))
            log.info(f"Indeed {query}/{location} → {len(cards)} cartes HTML")
            time.sleep(random.uniform(3, 6))
        except Exception as e:
            log.error(f"Indeed error {url}: {e}")

    return offres


# ─── SCRAPER APEC ─────────────────────────────────────────────────────────────
def scrape_apec() -> list[dict]:
    """APEC propose une API JSON non-officielle utilisable pour la recherche."""
    offres = []
    session = requests.Session()
    session.headers.update({**HEADERS, "Content-Type": "application/json"})

    # Codes secteur APEC restauration
    # APEC API (non-officielle, reverse-engineered)
    base_search = "https://www.apec.fr/cms/webservices/rechercheOffre/ids"
    base_detail = "https://www.apec.fr/candidat/recherche-emploi.html/emploi/"

    keywords_apec = [
        "directeur des opérations restauration",
        "directeur multi-sites restauration",
        "directeur régional restauration",
        "directeur opérationnel restauration",
    ]

    for kw in keywords_apec:
        payload = {
            "typeContrat"    : [101888],   # CDI
            "motsCles"       : kw,
            "nbResultatsParPage": 50,
            "page"           : 0,
            "tri"            : 0,
        }
        try:
            r = session.post(base_search, json=payload, timeout=15)
            if r.status_code != 200:
                log.warning(f"APEC {kw} → {r.status_code}")
                continue
            data = r.json()
            for o in data.get("resultats", []):
                lieu = o.get("lieu", "") or ""
                # Filtre zone géographique
                ok = any(v.lower() in lieu.lower() for v in VILLES + REGIONS + DEPARTEMENTS) or not lieu
                if not ok:
                    continue
                offres.append(new_job(
                    titre            = o.get("intitule", ""),
                    entreprise       = o.get("nomEntreprise", ""),
                    ville            = lieu,
                    contrat          = "CDI",
                    salaire          = o.get("salaireLibelle", ""),
                    url              = f"{base_detail}{o.get('numOffre', '')}",
                    source           = "APEC",
                    date_publication = o.get("datePublication", "")[:10],
                    pertinence       = "⭐⭐⭐",
                ))
            log.info(f"APEC {kw} → {len(data.get('resultats', []))} résultats")
            time.sleep(random.uniform(1.5, 3))
        except Exception as e:
            log.error(f"APEC error ({kw}): {e}")

    return offres


# ─── SCRAPER CADREMPLOI ────────────────────────────────────────────────────────
def scrape_cadremploi() -> list[dict]:
    offres = []
    session = requests.Session()
    session.headers.update(HEADERS)

    searches = [
        "directeur-des-operations-restauration-bretagne",
        "directeur-des-operations-restauration-pays-de-la-loire",
        "directeur-des-operations-restauration-nouvelle-aquitaine",
        "directeur-regional-restauration-ouest",
    ]

    for slug in searches:
        url = f"https://www.cadremploi.fr/emploi/liste_offres.html?kw={slug.replace('-', '+')}"
        try:
            r = session.get(url, timeout=20)
            if r.status_code != 200:
                continue
            soup = BeautifulSoup(r.text, "lxml")
            # JSON-LD structuré
            for script in soup.find_all("script", type="application/ld+json"):
                try:
                    data = json.loads(script.string)
                    jobs = data if isinstance(data, list) else [data]
                    for job in jobs:
                        if job.get("@type") != "JobPosting":
                            continue
                        loc = job.get("jobLocation", {}).get("address", {})
                        offres.append(new_job(
                            titre       = job.get("title", ""),
                            entreprise  = job.get("hiringOrganization", {}).get("name", ""),
                            ville       = loc.get("addressLocality", ""),
                            region      = loc.get("addressRegion", ""),
                            contrat     = job.get("employmentType", "CDI"),
                            salaire     = str(job.get("baseSalary", "")),
                            description = job.get("description", ""),
                            url         = job.get("url", ""),
                            source      = "Cadremploi",
                            date_publication = job.get("datePosted", "")[:10],
                            pertinence  = "⭐⭐⭐",
                        ))
                except Exception:
                    pass
            time.sleep(random.uniform(2, 4))
        except Exception as e:
            log.error(f"Cadremploi error: {e}")

    return offres


# ─── SCRAPER WELCOME TO THE JUNGLE ────────────────────────────────────────────
def scrape_wttj() -> list[dict]:
    offres = []
    session = requests.Session()
    session.headers.update(HEADERS)

    queries = [
        "directeur+operations",
        "directeur+multi-sites",
        "directeur+regional+restauration",
    ]

    for q in queries:
        url = f"https://www.welcometothejungle.com/fr/jobs?query={q}&refinementList%5Bcontract_type_names.fr%5D%5B%5D=CDI"
        try:
            r = session.get(url, timeout=20)
            if r.status_code != 200:
                continue
            soup = BeautifulSoup(r.text, "lxml")
            for script in soup.find_all("script", id="__NEXT_DATA__"):
                try:
                    data = json.loads(script.string)
                    jobs_raw = (
                        data.get("props", {})
                            .get("pageProps", {})
                            .get("jobs", [])
                    )
                    for job in jobs_raw:
                        o = job.get("job", job)
                        city = o.get("contract_city", "")
                        if not any(v.lower() in city.lower() for v in VILLES + REGIONS):
                            continue
                        offres.append(new_job(
                            titre       = o.get("name", ""),
                            entreprise  = o.get("company_name", ""),
                            ville       = city,
                            contrat     = o.get("contract_type", "CDI"),
                            salaire     = o.get("salary_period", ""),
                            url         = "https://www.welcometothejungle.com/fr/companies/" + o.get("company_slug", "") + "/jobs/" + o.get("slug", ""),
                            source      = "Welcome to the Jungle",
                            pertinence  = "⭐⭐",
                        ))
                except Exception:
                    pass
            time.sleep(random.uniform(2, 4))
        except Exception as e:
            log.error(f"WTTJ error: {e}")

    return offres


# ─── DÉDUPLICATION ────────────────────────────────────────────────────────────
def deduplicate(offres: list[dict]) -> list[dict]:
    seen = set()
    unique = []
    for o in offres:
        key = (o["Titre"].lower().strip(), o["Entreprise"].lower().strip(), o["Ville"].lower().strip())
        if key not in seen and o["Titre"]:
            seen.add(key)
            unique.append(o)
    return unique


# ─── FILTRE PERTINENCE GÉOGRAPHIQUE ───────────────────────────────────────────
def filter_geo(offres: list[dict]) -> list[dict]:
    """Garde les offres dans la zone Brest → Bordeaux."""
    zones = set(v.lower() for v in VILLES + REGIONS + DEPARTEMENTS)
    filtered = []
    for o in offres:
        champs = " ".join([o.get("Ville",""), o.get("Région",""), o.get("Département","")]).lower()
        if not champs.strip() or any(z in champs for z in zones):
            filtered.append(o)
    return filtered


# ─── EXPORT CSV ───────────────────────────────────────────────────────────────
def export_csv(offres: list[dict], filepath: str = CSV_OUTPUT):
    if not offres:
        print("⚠  Aucune offre à exporter.")
        return
    with open(filepath, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=list(offres[0].keys()))
        writer.writeheader()
        writer.writerows(offres)
    print(f"✅ CSV exporté : {filepath}  ({len(offres)} offres)")


# ─── EXPORT GOOGLE SHEETS ─────────────────────────────────────────────────────
def export_google_sheets(offres: list[dict]):
    if not GSPREAD_AVAILABLE:
        print("⚠  gspread non disponible → CSV uniquement.")
        return
    if SPREADSHEET_ID == "VOTRE_SPREADSHEET_ID_ICI":
        print("⚠  Renseignez SPREADSHEET_ID dans le script.")
        return
    if not Path(GOOGLE_CREDENTIALS_FILE).exists():
        print(f"⚠  Fichier credentials introuvable : {GOOGLE_CREDENTIALS_FILE}")
        return

    try:
        scopes = [
            "https://www.googleapis.com/auth/spreadsheets",
            "https://www.googleapis.com/auth/drive",
        ]
        creds  = Credentials.from_service_account_file(GOOGLE_CREDENTIALS_FILE, scopes=scopes)
        client = gspread.authorize(creds)
        sheet  = client.open_by_key(SPREADSHEET_ID)

        # Créer ou récupérer l'onglet
        try:
            ws = sheet.worksheet(SHEET_TAB_NAME)
            ws.clear()
        except gspread.WorksheetNotFound:
            ws = sheet.add_worksheet(title=SHEET_TAB_NAME, rows=2000, cols=13)

        if not offres:
            print("⚠  Aucune offre à envoyer dans Google Sheets.")
            return

        headers = list(offres[0].keys())
        rows    = [headers] + [[o.get(h, "") for h in headers] for o in offres]

        # Mise en page : en-tête en gras + couleur
        ws.update("A1", rows)

        # Formatage en-tête
        ws.format("A1:M1", {
            "backgroundColor": {"red": 0.18, "green": 0.36, "blue": 0.62},
            "textFormat"     : {"bold": True, "foregroundColor": {"red": 1, "green": 1, "blue": 1}},
            "horizontalAlignment": "CENTER",
        })
        # Colonnes auto-resize
        sheet.batch_update({
            "requests": [{"autoResizeDimensions": {
                "dimensions": {"sheetId": ws.id, "dimension": "COLUMNS", "startIndex": 0, "endIndex": 13}
            }}]
        })

        print(f"✅ {len(offres)} offres envoyées dans Google Sheets → onglet '{SHEET_TAB_NAME}'")
    except Exception as e:
        log.error(f"Google Sheets error: {e}")


# ─── AJOUT DES OFFRES CONNUES (résultats de recherche manuelle) ───────────────
def offres_connues() -> list[dict]:
    """
    Offres identifiées manuellement lors des recherches —
    à compléter au fur et à mesure.
    """
    return [
        new_job(
            titre       = "Directeur des Opérations Restauration (H/F)",
            entreprise  = "Confidentiel (via Talentup)",
            ville       = "Ouest France",
            region      = "Bretagne / Pays de la Loire",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Management multi-sites, pilotage P&L, développement réseau. Profil directeur avec expérience restauration rapide ou traditionnelle.",
            url         = "https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html",
            source      = "Talentup",
            pertinence  = "⭐⭐⭐",
        ),
        new_job(
            titre       = "Directeur de la Restauration (H/F)",
            entreprise  = "Confidentiel (Restauration Collective)",
            ville       = "Île-de-France / transposable Ouest",
            region      = "National",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Poste de direction restauration collective. Référence Michael Page JN-012025-6633671.",
            url         = "https://www.michaelpage.fr/job-detail/directeur-de-la-restauration-hf/ref/jn-012025-6633671",
            source      = "Michael Page",
            pertinence  = "⭐⭐",
        ),
        new_job(
            titre       = "Directeur Régional H/F (Zone Bretagne / Pays de Loire / Normandie)",
            entreprise  = "Confidentiel (Groupe Restauration)",
            ville       = "Rennes",
            region      = "Bretagne",
            departement = "35",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Pilotage zone multi-sites, animation équipes, développement commercial. Base Rennes, déplacements régionaux.",
            url         = "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+r%C3%A9gional+Nord-Ouest",
            source      = "APEC",
            pertinence  = "⭐⭐⭐",
        ),
        new_job(
            titre       = "Directeur Multi-Établissements Hôtellerie-Restauration",
            entreprise  = "PVG Hôtel Group",
            ville       = "Aquitaine",
            region      = "Nouvelle-Aquitaine",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Groupe multi-sites : hôtels, chalets, restaurants, résidences de tourisme, bowling, casino, cuisine centrale. Direction opérationnelle complète.",
            url         = "https://www.lhotellerie-restauration.fr/emplois/direction",
            source      = "L'Hôtellerie-Restauration",
            pertinence  = "⭐⭐⭐",
        ),
        new_job(
            titre       = "Directeur Régional Sud-Ouest (Circuit CHR / On Trade)",
            entreprise  = "Groupe Agro-Alimentaire / Boissons",
            ville       = "Bordeaux",
            region      = "Nouvelle-Aquitaine",
            departement = "33",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Directeur régional couvrant Pays de la Loire, Nouvelle-Aquitaine, Occitanie, PACA. Base domicile, préférence Bordeaux. Clients CHR/restauration.",
            url         = "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+REGIONAL+Sud+Ouest",
            source      = "APEC",
            pertinence  = "⭐⭐",
        ),
        new_job(
            titre       = "Directeur / Directrice d'Hôtel-Restaurant 4★",
            entreprise  = "Hôtel-Restaurant indépendant",
            ville       = "Bordeaux",
            region      = "Nouvelle-Aquitaine",
            departement = "33",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Direction complète d'un hôtel-restaurant 4 étoiles à Bordeaux. Gestion opérationnelle, management équipes, relation clientèle.",
            url         = "https://www.les-offres-emplois.fr/emploi-directeur-des-operations,gironde.html",
            source      = "Les-Offres-Emplois",
            pertinence  = "⭐⭐",
        ),
        new_job(
            titre       = "Directeur des Opérations Restauration (H/F) — Développement 2026-2027",
            entreprise  = "Groupe Restauration Parisien (expansion nationale)",
            ville       = "Paris / Déplacements Ouest France",
            region      = "National",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Groupe en fort développement, ouvertures prévues 2026-2027. Pilotage opérationnel réseau de restaurants. Fort potentiel de développement.",
            url         = "https://leaderia.com/offres-emploi/job/354-SC/directeur-des-operations-restauration-75",
            source      = "LeaderIA",
            pertinence  = "⭐⭐⭐",
        ),
        new_job(
            titre       = "Directeur Régional Elior (H/F)",
            entreprise  = "Elior Group",
            ville       = "Bretagne / Pays de la Loire",
            region      = "Bretagne",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Elior, leader restauration collective France. Poste de directeur régional couvrant Bretagne et Pays de la Loire. Gestion multi-sites, management équipes.",
            url         = "https://www.jobijoba.com/fr/emploi/Directeur+regional_Elior",
            source      = "Jobijoba / Elior",
            pertinence  = "⭐⭐⭐",
        ),
        new_job(
            titre       = "Responsable Régional Sodexo (H/F)",
            entreprise  = "Sodexo",
            ville       = "Bordeaux",
            region      = "Nouvelle-Aquitaine",
            departement = "33",
            contrat     = "CDI",
            salaire     = "NC",
            description = "Sodexo, leader services sur site (restauration collective, facility management). Responsable régional pilotant les opérations sur la zone Nouvelle-Aquitaine.",
            url         = "https://fr.indeed.com/q-responsable-regional-sodexo-emplois.html",
            source      = "Indeed / Sodexo",
            pertinence  = "⭐⭐",
        ),
    ]


# ─── PROGRAMME PRINCIPAL ───────────────────────────────────────────────────────
def main():
    print("\n" + "="*60)
    print("  SCRAPER EMPLOI — Directeur Opérations / Multi-sites")
    print("  Zone : Brest → Bordeaux")
    print("="*60 + "\n")

    all_offres = []

    # 1. Offres connues (résultats de recherche manuelle)
    print("📋 Chargement des offres identifiées manuellement...")
    all_offres += offres_connues()

    # 2. Scraping automatique
    print("\n🔍 Scraping APEC...")
    all_offres += scrape_apec()

    print("\n🔍 Scraping Hellowork...")
    all_offres += scrape_hellowork()

    print("\n🔍 Scraping Indeed...")
    all_offres += scrape_indeed()

    print("\n🔍 Scraping Cadremploi...")
    all_offres += scrape_cadremploi()

    print("\n🔍 Scraping Welcome to the Jungle...")
    all_offres += scrape_wttj()

    # 3. France Travail API (si credentials renseignés)
    FT_CLIENT_ID     = ""  # ← Renseigner si vous avez un compte francetravail.io
    FT_CLIENT_SECRET = ""
    if FT_CLIENT_ID:
        print("\n🔍 France Travail API...")
        all_offres += scrape_france_travail(FT_CLIENT_ID, FT_CLIENT_SECRET)

    # 4. Nettoyage
    print(f"\n⚙  Total brut : {len(all_offres)} offres")
    all_offres = filter_geo(all_offres)
    all_offres = deduplicate(all_offres)
    print(f"✅ Après filtrage et déduplication : {len(all_offres)} offres")

    # 5. Tri par pertinence
    all_offres.sort(key=lambda o: o.get("Pertinence", ""), reverse=True)

    # 6. Exports
    print("\n📤 Export en cours...")
    export_csv(all_offres)
    export_google_sheets(all_offres)

    print("\n" + "="*60)
    print("  TERMINÉ !")
    print(f"  {len(all_offres)} offres exportées.")
    print(f"  Fichier CSV : {CSV_OUTPUT}")
    print("="*60 + "\n")


if __name__ == "__main__":
    main()
