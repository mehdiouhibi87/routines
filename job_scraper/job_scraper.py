#!/usr/bin/env python3
"""
╔══════════════════════════════════════════════════════════════════╗
║   JOB SCRAPER — Directeur des Opérations / Directeur Multi-Sites ║
║   Zone géographique : Brest → Bordeaux (Ouest de la France)      ║
║   Sources : API France Travail (officielle)                       ║
║   Export  : Google Sheets + CSV (fallback)                        ║
╚══════════════════════════════════════════════════════════════════╝

USAGE:
    python job_scraper.py

CONFIGURATION (voir README.md):
    1. Obtenez vos credentials France Travail sur https://francetravail.io
    2. Configurez Google Sheets (voir README.md)
    3. Remplissez le fichier config.env (copiez config.env.example)
"""

import os
import sys
import csv
import time
import json
import requests
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
load_dotenv("config.env")

# Optional Google Sheets support
try:
    import gspread
    from google.oauth2.service_account import Credentials
    GSPREAD_AVAILABLE = True
except ImportError:
    GSPREAD_AVAILABLE = False

# =============================================================================
# CONFIGURATION
# =============================================================================

# France Travail API (https://francetravail.io)
FT_CLIENT_ID     = os.getenv("FT_CLIENT_ID", "YOUR_CLIENT_ID")
FT_CLIENT_SECRET = os.getenv("FT_CLIENT_SECRET", "YOUR_CLIENT_SECRET")

# Google Sheets
GS_CREDENTIALS_FILE = os.getenv("GS_CREDENTIALS_FILE", "gs_credentials.json")
GS_SHEET_NAME       = os.getenv("GS_SHEET_NAME", "Offres Emploi — Directeur Opérations")
# ⚠️ Partagez ce sheet avec l'email du compte de service Google

# Mots-clés principaux
SEARCH_KEYWORDS_SPECIFIC = [
    "directeur des opérations restauration",
    "directeur multi-sites restauration",
    "directeur régional restauration",
    "directeur exploitation restauration",
    "directeur opérations hôtellerie restauration",
    "directeur de réseau restauration",
]

SEARCH_KEYWORDS_GENERAL = [
    "directeur des opérations",
    "directeur multi-sites",
    "directeur opérationnel",
    "directeur régional",
    "directeur exploitation",
]

# Départements couverts — de Brest à Bordeaux
# (axe côte Atlantique + arrière-pays immédiat)
DEPARTMENTS = {
    # ── Bretagne ──────────────────────────────────────────────────
    "29": "Finistère (Brest, Quimper)",
    "22": "Côtes-d'Armor (Saint-Brieuc)",
    "35": "Ille-et-Vilaine (Rennes)",
    "56": "Morbihan (Vannes, Lorient)",
    # ── Pays de la Loire ──────────────────────────────────────────
    "44": "Loire-Atlantique (Nantes, Saint-Nazaire)",
    "85": "Vendée (La Roche-sur-Yon)",
    "49": "Maine-et-Loire (Angers)",
    # ── Poitou-Charentes / Nouvelle-Aquitaine nord ────────────────
    "17": "Charente-Maritime (La Rochelle, Rochefort)",
    "79": "Deux-Sèvres (Niort)",
    "86": "Vienne (Poitiers)",
    "16": "Charente (Angoulême)",
    # ── Nouvelle-Aquitaine cœur / Bordeaux ────────────────────────
    "33": "Gironde (Bordeaux, Libourne)",
    "47": "Lot-et-Garonne (Agen)",
    "24": "Dordogne (Périgueux)",
    "40": "Landes (Mont-de-Marsan, Dax)",
    "64": "Pyrénées-Atlantiques (Bayonne, Pau)",
}

# Secteurs NAF restauration (pour filtrage/info)
RESTAURANT_NAF = {
    "5610A": "Restauration traditionnelle",
    "5610B": "Cafétérias / libres-services",
    "5610C": "Restauration rapide",
    "5621Z": "Services traiteurs",
    "5629A": "Restauration collective sous contrat",
    "5629B": "Autres services de restauration",
    "5630Z": "Débits de boissons / bars",
    "5510Z": "Hôtels et hébergement similaire",
}


# =============================================================================
# FRANCE TRAVAIL API CLIENT
# =============================================================================

class FranceTravailAPI:
    """Client pour l'API Offres d'emploi de France Travail."""

    TOKEN_URL = (
        "https://entreprise.francetravail.fr/connexion/oauth2/access_token"
        "?realm=/partenaire"
    )
    SEARCH_URL = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search"
    DETAIL_URL = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/{id}"

    def __init__(self, client_id: str, client_secret: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self._token: str | None = None
        self._token_expiry: float = 0

    # ── Authentification ──────────────────────────────────────────

    def _get_token(self) -> str:
        if self._token and time.time() < self._token_expiry:
            return self._token

        resp = requests.post(
            self.TOKEN_URL,
            data={
                "grant_type":    "client_credentials",
                "client_id":     self.client_id,
                "client_secret": self.client_secret,
                "scope":         "api_offresdemploiv2 o2dsoffre",
            },
            timeout=15,
        )
        resp.raise_for_status()
        data = resp.json()
        self._token = data["access_token"]
        self._token_expiry = time.time() + data.get("expires_in", 1500) - 60
        return self._token

    def _headers(self) -> dict:
        return {"Authorization": f"Bearer {self._get_token()}", "Accept": "application/json"}

    # ── Recherche ─────────────────────────────────────────────────

    def search(
        self,
        keyword: str,
        department: str | None = None,
        naf_code: str | None = None,
        max_results: int = 149,
    ) -> list[dict]:
        """Recherche d'offres d'emploi avec pagination automatique."""
        results = []
        start = 0
        batch = min(max_results, 149)

        while start <= max_results:
            end = min(start + batch - 1, max_results - 1)
            params: dict = {
                "motsCles": keyword,
                "range":    f"{start}-{end}",
            }
            if department:
                params["departement"] = department
            if naf_code:
                params["codeNAF"] = naf_code

            try:
                resp = requests.get(
                    self.SEARCH_URL,
                    headers=self._headers(),
                    params=params,
                    timeout=20,
                )
                if resp.status_code in (200, 206):
                    batch_data = resp.json().get("resultats", [])
                    results.extend(batch_data)
                    if len(batch_data) < batch:
                        break   # No more results
                    start += batch
                elif resp.status_code == 204:
                    break       # No content
                else:
                    print(f"  ⚠️  HTTP {resp.status_code} — keyword='{keyword}' dept={department}")
                    break
            except requests.RequestException as e:
                print(f"  ⚠️  Réseau : {e}")
                break

            time.sleep(0.4)     # Respect rate limits

        return results


# =============================================================================
# PARSEUR D'OFFRES
# =============================================================================

DEPT_TO_REGION = {
    "29": "Bretagne", "22": "Bretagne", "35": "Bretagne", "56": "Bretagne",
    "44": "Pays de la Loire", "85": "Pays de la Loire", "49": "Pays de la Loire",
    "17": "Nouvelle-Aquitaine", "79": "Nouvelle-Aquitaine", "86": "Nouvelle-Aquitaine",
    "16": "Nouvelle-Aquitaine", "33": "Nouvelle-Aquitaine", "47": "Nouvelle-Aquitaine",
    "24": "Nouvelle-Aquitaine", "40": "Nouvelle-Aquitaine", "64": "Nouvelle-Aquitaine",
}


def _format_date(raw: str) -> str:
    if not raw:
        return ""
    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        return dt.strftime("%d/%m/%Y")
    except ValueError:
        return raw[:10]


def _format_salary(sal: dict) -> str:
    if not sal:
        return ""
    lib = sal.get("libelle", "")
    if lib:
        return lib
    lo, hi = sal.get("min", ""), sal.get("max", "")
    if lo or hi:
        return f"{lo} – {hi} €".strip(" –")
    return ""


def parse_job(job: dict, source_keyword: str = "") -> dict:
    """Transforme un résultat brut API en dict structuré."""
    location  = job.get("lieuTravail", {})
    company   = job.get("entreprise", {})
    cp        = location.get("codePostal", "")
    dept      = cp[:2] if cp else ""

    # Détecter si l'offre est liée à la restauration
    naf        = job.get("codeNAF", "")
    secteur    = job.get("secteurActiviteLibelle", "")
    titre      = job.get("intitule", "")
    desc_short = (job.get("description", "") or "")[:500].lower()

    resto_keywords = [
        "restaur", "traiteur", "brasserie", "café", "cafét",
        "fast-food", "fastfood", "hôtellerie", "hotell", "bar ",
        "alimentaire", "gastronomie", "snack", "pizz",
    ]
    is_resto = (
        naf in RESTAURANT_NAF
        or any(k in secteur.lower() for k in resto_keywords)
        or any(k in titre.lower()   for k in resto_keywords)
        or any(k in desc_short      for k in resto_keywords)
    )

    job_id = job.get("id", "")

    return {
        "Titre du poste":      titre,
        "Entreprise":          company.get("nom", "Non communiqué"),
        "Ville":               location.get("libelle", ""),
        "Code postal":         cp,
        "Département":         dept,
        "Région":              DEPT_TO_REGION.get(dept, ""),
        "Type de contrat":     job.get("typeContratLibelle", ""),
        "Salaire":             _format_salary(job.get("salaire", {})),
        "Date de publication": _format_date(job.get("dateCreation", "")),
        "Secteur NAF":         f"{naf} — {RESTAURANT_NAF.get(naf, secteur)}" if naf else secteur,
        "Restauration ?":      "✅ Oui" if is_resto else "Autre secteur",
        "Expérience requise":  job.get("experienceLibelle", ""),
        "Niveau d'études":     job.get("niveauFormationLibelle", ""),
        "Description":         (job.get("description", "") or "")[:400].replace("\n", " "),
        "Mot-clé source":      source_keyword,
        "Source":              "France Travail",
        "URL offre":           f"https://candidat.francetravail.fr/offres/recherche/detail/{job_id}",
        "ID offre":            job_id,
        "Statut":              "🔵 À étudier",
        "Notes":               "",
    }


# =============================================================================
# LOGIQUE DE SCRAPING
# =============================================================================

def scrape_all(api: FranceTravailAPI) -> list[dict]:
    """Orchestre toutes les recherches et retourne la liste dédupliquée."""
    raw_jobs: dict[str, dict] = {}   # id → parsed job (auto-deduplication)

    # ── Phase 1 : Mots-clés spécifiques restauration (toute la France puis filtrage) ──
    print("\n📌 Phase 1 — Recherches ciblées restauration (France entière)")
    for kw in SEARCH_KEYWORDS_SPECIFIC:
        print(f"  🔍 '{kw}'…", end=" ")
        results = api.search(kw, max_results=149)
        before = len(raw_jobs)
        for r in results:
            cp   = r.get("lieuTravail", {}).get("codePostal", "")
            dept = cp[:2] if cp else ""
            if dept in DEPARTMENTS:   # Garde uniquement l'Ouest
                p = parse_job(r, kw)
                raw_jobs[p["ID offre"]] = p
        added = len(raw_jobs) - before
        print(f"{len(results)} trouvées → {added} dans la zone")
        time.sleep(0.5)

    # ── Phase 2 : Mots-clés généraux par département ──────────────
    print("\n📌 Phase 2 — Recherches générales par département")
    for kw in SEARCH_KEYWORDS_GENERAL:
        for dept_code, dept_label in DEPARTMENTS.items():
            print(f"  🔍 '{kw}' — {dept_label}…", end=" ")
            results = api.search(kw, department=dept_code, max_results=149)
            before = len(raw_jobs)
            for r in results:
                p = parse_job(r, kw)
                raw_jobs[p["ID offre"]] = p
            added = len(raw_jobs) - before
            print(f"{len(results)} trouvées, +{added} nouvelles")
            time.sleep(0.35)

    # ── Phase 3 : Codes NAF restauration × départements clés ──────
    print("\n📌 Phase 3 — Codes NAF restauration (directeur/direction)")
    naf_keywords = ["directeur", "direction"]
    key_depts = ["29", "35", "44", "33", "17"]   # Brest, Rennes, Nantes, Bordeaux, La Rochelle
    for naf, naf_label in RESTAURANT_NAF.items():
        for kw in naf_keywords:
            for dept_code in key_depts:
                results = api.search(kw, department=dept_code, naf_code=naf, max_results=50)
                before = len(raw_jobs)
                for r in results:
                    p = parse_job(r, f"{kw} [NAF {naf}]")
                    raw_jobs[p["ID offre"]] = p
                added = len(raw_jobs) - before
                if added:
                    print(f"  ✅ NAF {naf} ({naf_label}) — dept {dept_code}: +{added}")
                time.sleep(0.25)

    # ── Tri par date de publication (plus récent en premier) ───────
    jobs = list(raw_jobs.values())
    jobs.sort(
        key=lambda x: datetime.strptime(x["Date de publication"], "%d/%m/%Y")
                      if x["Date de publication"] else datetime.min,
        reverse=True,
    )

    print(f"\n✅ {len(jobs)} offres uniques collectées au total")
    return jobs


# =============================================================================
# EXPORT CSV
# =============================================================================

def save_csv(jobs: list[dict], filename: str) -> None:
    if not jobs:
        return
    with open(filename, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=list(jobs[0].keys()))
        writer.writeheader()
        writer.writerows(jobs)
    print(f"💾 CSV sauvegardé : {filename}  ({len(jobs)} offres)")


# =============================================================================
# EXPORT GOOGLE SHEETS
# =============================================================================

# Couleurs par région pour mise en forme visuelle
REGION_COLORS = {
    "Bretagne":          {"red": 0.18, "green": 0.46, "blue": 0.71},
    "Pays de la Loire":  {"red": 0.13, "green": 0.55, "blue": 0.13},
    "Nouvelle-Aquitaine":{"red": 0.82, "green": 0.41, "blue": 0.12},
}

HEADER_BG   = {"red": 0.17, "green": 0.24, "blue": 0.31}
HEADER_TEXT = {"red": 1.0,  "green": 1.0,  "blue": 1.0}


def _col_letter(n: int) -> str:
    """Converts 0-based column index to letter(s): 0→A, 25→Z, 26→AA…"""
    result = ""
    n += 1
    while n:
        n, rem = divmod(n - 1, 26)
        result = chr(65 + rem) + result
    return result


def _write_sheet(ws, jobs: list[dict]) -> None:
    """Écrit les données (headers + lignes) dans un worksheet."""
    if not jobs:
        return

    headers = list(jobs[0].keys())
    last_col = _col_letter(len(headers) - 1)

    # Clear + write headers
    ws.clear()
    ws.update([headers], "A1")
    ws.format(
        f"A1:{last_col}1",
        {
            "textFormat":      {"bold": True, "foregroundColor": HEADER_TEXT},
            "backgroundColor": HEADER_BG,
        },
    )
    ws.freeze(rows=1)

    # Write data rows in batches of 200 to avoid quota issues
    rows = [[str(j.get(h, "") or "") for h in headers] for j in jobs]
    batch_size = 200
    for i in range(0, len(rows), batch_size):
        batch = rows[i : i + batch_size]
        start_row = i + 2
        end_row   = start_row + len(batch) - 1
        ws.update(batch, f"A{start_row}:{last_col}{end_row}")
        time.sleep(1)   # Respect Google Sheets write quota

    print(f"  ✅ {len(rows)} lignes écrites dans l'onglet «{ws.title}»")


def export_to_google_sheets(jobs: list[dict]) -> None:
    """Exporte les offres vers Google Sheets avec onglets multiples."""
    if not GSPREAD_AVAILABLE:
        print("⚠️  gspread non installé. Installez-le : pip install gspread google-auth")
        return
    if not Path(GS_CREDENTIALS_FILE).exists():
        print(f"⚠️  Fichier credentials introuvable : {GS_CREDENTIALS_FILE}")
        print("    Voir README.md pour la configuration Google Sheets.")
        return

    print("\n📊 Export vers Google Sheets…")

    scopes = [
        "https://spreadsheets.google.com/feeds",
        "https://www.googleapis.com/auth/drive",
    ]
    creds  = Credentials.from_service_account_file(GS_CREDENTIALS_FILE, scopes=scopes)
    client = gspread.authorize(creds)

    # Ouvrir ou créer le spreadsheet
    try:
        spreadsheet = client.open(GS_SHEET_NAME)
        print(f"  📂 Spreadsheet «{GS_SHEET_NAME}» trouvé")
    except gspread.SpreadsheetNotFound:
        spreadsheet = client.create(GS_SHEET_NAME)
        print(f"  📂 Spreadsheet «{GS_SHEET_NAME}» créé")

    # ── Onglet 1 : Toutes les offres ──────────────────────────────
    _get_or_create_ws(spreadsheet, "📋 Toutes les offres", jobs)

    # ── Onglet 2 : Restauration uniquement ────────────────────────
    resto = [j for j in jobs if "✅" in j.get("Restauration ?", "")]
    _get_or_create_ws(spreadsheet, "🍽️ Restauration", resto)

    # ── Onglet 3-5 : Par région ───────────────────────────────────
    for region in ["Bretagne", "Pays de la Loire", "Nouvelle-Aquitaine"]:
        region_jobs = [j for j in jobs if j.get("Région") == region]
        _get_or_create_ws(spreadsheet, f"📍 {region}", region_jobs)

    # ── Onglet 6 : Tableau de suivi ───────────────────────────────
    _create_tracking_sheet(spreadsheet, jobs)

    print(f"\n  🔗 Lien Google Sheet : {spreadsheet.url}")


def _get_or_create_ws(spreadsheet, title: str, jobs: list[dict]):
    """Obtient ou crée un worksheet et y écrit les données."""
    try:
        ws = spreadsheet.worksheet(title)
    except gspread.WorksheetNotFound:
        ws = spreadsheet.add_worksheet(title=title, rows=2000, cols=25)
    print(f"  ➤ Onglet «{title}» ({len(jobs)} offres)…")
    _write_sheet(ws, jobs)


def _create_tracking_sheet(spreadsheet, jobs: list[dict]):
    """Crée un onglet de suivi de candidatures."""
    title = "📊 Suivi candidatures"
    try:
        ws = spreadsheet.worksheet(title)
    except gspread.WorksheetNotFound:
        ws = spreadsheet.add_worksheet(title=title, rows=500, cols=12)

    ws.clear()
    headers = [
        "Titre du poste", "Entreprise", "Ville", "Région",
        "Date publication", "Salaire", "Restauration ?",
        "Statut candidature", "Date contact", "Contact (nom/email)",
        "Réponse reçue ?", "Notes perso",
    ]
    ws.update([headers], "A1")
    ws.format("A1:L1", {
        "textFormat":      {"bold": True, "foregroundColor": HEADER_TEXT},
        "backgroundColor": {"red": 0.29, "green": 0.53, "blue": 0.91},
    })
    ws.freeze(rows=1)

    tracking_rows = [
        [
            j["Titre du poste"], j["Entreprise"], j["Ville"], j["Région"],
            j["Date de publication"], j["Salaire"], j["Restauration ?"],
            "🔵 À étudier", "", "", "", "",
        ]
        for j in jobs
    ]
    if tracking_rows:
        ws.update(tracking_rows, f"A2:L{len(tracking_rows)+1}")

    # Validation liste déroulante Statut
    ws.add_validation(
        "H2:H500",
        {
            "condition": {
                "type": "ONE_OF_LIST",
                "values": [
                    "🔵 À étudier",
                    "📧 CV envoyé",
                    "📞 Entretien planifié",
                    "✅ Offre reçue",
                    "❌ Refusé",
                    "⏸️ En pause",
                ],
            },
            "showCustomUi": True,
        },
    )
    print(f"  ✅ Onglet «{title}» créé ({len(tracking_rows)} offres)")


# =============================================================================
# POINT D'ENTRÉE
# =============================================================================

def check_config() -> bool:
    """Vérifie que la configuration est valide."""
    ok = True
    if FT_CLIENT_ID in ("YOUR_CLIENT_ID", "", None):
        print("❌ FT_CLIENT_ID non configuré  (voir config.env)")
        ok = False
    if FT_CLIENT_SECRET in ("YOUR_CLIENT_SECRET", "", None):
        print("❌ FT_CLIENT_SECRET non configuré  (voir config.env)")
        ok = False
    return ok


def print_banner():
    print("""
╔══════════════════════════════════════════════════════════════════╗
║   JOB SCRAPER — Directeur des Opérations / Directeur Multi-Sites ║
║   Zone : Brest → Bordeaux  |  Source : API France Travail        ║
╚══════════════════════════════════════════════════════════════════╝
""")


def main():
    print_banner()

    if not check_config():
        print("\n📖 Consultez le fichier README.md pour configurer le script.")
        sys.exit(1)

    # ── Scraping ──────────────────────────────────────────────────
    api  = FranceTravailAPI(FT_CLIENT_ID, FT_CLIENT_SECRET)
    jobs = scrape_all(api)

    if not jobs:
        print("❌ Aucune offre trouvée. Vérifiez vos credentials France Travail.")
        sys.exit(1)

    # ── Résumé console ────────────────────────────────────────────
    print("\n" + "─" * 62)
    print(f"  Total offres trouvées  : {len(jobs)}")
    resto = [j for j in jobs if "✅" in j.get("Restauration ?", "")]
    print(f"  Dont restauration      : {len(resto)}")
    for region in ["Bretagne", "Pays de la Loire", "Nouvelle-Aquitaine"]:
        n = sum(1 for j in jobs if j.get("Région") == region)
        print(f"  {region:30s}: {n}")
    print("─" * 62)

    # ── Export CSV ────────────────────────────────────────────────
    ts  = datetime.now().strftime("%Y%m%d_%H%M")
    csv_path = f"offres_directeur_operations_{ts}.csv"
    save_csv(jobs, csv_path)

    # ── Export Google Sheets ──────────────────────────────────────
    if GSPREAD_AVAILABLE:
        export_to_google_sheets(jobs)
    else:
        print("\n⚠️  Google Sheets désactivé (gspread non installé).")
        print(f"   Importez le CSV manuellement : {csv_path}")

    print("\n✅ Terminé !")


if __name__ == "__main__":
    main()
