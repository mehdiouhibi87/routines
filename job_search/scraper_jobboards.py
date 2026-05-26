"""
🔍 SCRAPER D'OFFRES D'EMPLOI - Directeur des Opérations Restauration
Zone géographique: Brest → Bordeaux (arc Atlantique)
Auteur: Claude Code
Usage: python scraper_jobboards.py

Prérequis:
    pip install requests beautifulsoup4 pandas gspread google-auth lxml
"""

import requests
from bs4 import BeautifulSoup
import pandas as pd
import time
import json
import re
from datetime import datetime

# ─────────────────────────────────────────────
# CONFIGURATION
# ─────────────────────────────────────────────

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

DELAY = 2  # secondes entre chaque requête (respecter les serveurs)

# Villes / zones cibles
CITIES = [
    "Brest", "Quimper", "Lorient", "Vannes",
    "Rennes", "Saint-Malo", "Saint-Brieuc",
    "Nantes", "Saint-Nazaire", "La Baule",
    "La Rochelle", "Rochefort",
    "Bordeaux", "Mérignac", "Pessac",
]

KEYWORDS = [
    "directeur des opérations restauration",
    "directeur multi-sites restauration",
    "directeur régional restauration",
    "directeur exploitation restauration",
    "directeur de secteur restauration",
]

# ─────────────────────────────────────────────
# DONNÉES DÉJÀ COLLECTÉES (pré-chargées)
# ─────────────────────────────────────────────

PREFILLED_JOBS = [
    {
        "Titre": "Directeur Régional (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION (Jules & John)",
        "Ville": "Bordeaux",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "50 000 € + primes (4 mois) + voiture",
        "Secteur": "Restauration commerciale multi-sites",
        "Description": (
            "Management ~10 restaurants Jules & John (zone Sud: Bordeaux, Tarbes, Pau, Dax, "
            "St Jean de Luz, Béziers, Agen, Nîmes). Responsabilité P&L, recrutement, formation, "
            "qualité HACCP, développement commercial. Statut cadre."
        ),
        "Source": "bordeaux-emplois.com",
        "Lien": "https://www.bordeaux-emplois.com/emplois/78719614.html",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐⭐⭐",
    },
    {
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION (Jules & John)",
        "Ville": "Thouaré sur Loire (44)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": (
            "Direction d'un restaurant Jules & John dans l'agglomération nantaise. "
            "Management équipe, gestion complète P&L, satisfaction client."
        ),
        "Source": "crescendo-restauration.fr",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-jj-thouare/",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐⭐",
    },
    {
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION",
        "Ville": "Aire-sur-l'Adour (40)",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": "Direction d'un restaurant Crescendo dans les Landes.",
        "Source": "crescendo-restauration.fr",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur/",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐",
    },
    {
        "Titre": "Directeur de Restaurant (H/F)",
        "Entreprise": "CRESCENDO RESTAURATION",
        "Ville": "Saumur (49)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration commerciale",
        "Description": "Direction d'un restaurant Crescendo à Saumur. Maine-et-Loire.",
        "Source": "crescendo-restauration.fr",
        "Lien": "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-h-f-crescendo-saumur/",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐",
    },
    {
        "Titre": "Directeur/Directrice d'Unité de Gestion - Pôle Restauration",
        "Entreprise": "CROUS de Nantes Pays de la Loire",
        "Ville": "Nantes (44)",
        "Région": "Pays de la Loire",
        "Contrat": "Fonction publique",
        "Salaire": "Grille FPE",
        "Secteur": "Restauration collective / Enseignement supérieur",
        "Description": (
            "Gestion de 3 restaurants universitaires (La Chantrerie, Oniris, La Fleuriaye) "
            "+ 3 cafétérias. 2500-3000 repas/jour. Responsabilité matérielle, administrative, financière. "
            "Réf: 2026-2157034."
        ),
        "Source": "choisirleservicepublic.gouv.fr",
        "Lien": "https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐⭐",
    },
    {
        "Titre": "Responsable Régional d'Exploitation en Restauration Collective (F/H)",
        "Entreprise": "ELIOR",
        "Ville": "Région Ouest (à préciser sur le site)",
        "Région": "Bretagne / Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier (cadre)",
        "Secteur": "Restauration collective",
        "Description": (
            "Coaching opérationnel multi-sites, déploiement concepts marketing, coordination QHSE, "
            "support ouvertures/fermetures, analyse rentabilité, gestion prévisionnelle effectifs. "
            "Rattaché au Directeur Régional. Elior = n°1 restauration collective France."
        ),
        "Source": "elior.fr",
        "Lien": "https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-regional-dexploitation-en-restauration",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À postuler",
        "Intérêt": "⭐⭐⭐⭐⭐",
    },
    {
        "Titre": "Directeur de Secteur - Management Opérationnel (H/F)",
        "Entreprise": "SODEXO",
        "Ville": "Loire-Atlantique (44)",
        "Région": "Pays de la Loire",
        "Contrat": "CDI",
        "Salaire": "À négocier (cadre)",
        "Secteur": "Restauration collective / Services",
        "Description": (
            "Management opérationnel multi-sites. Gestion budget. Animation équipes. "
            "Plusieurs postes 2026 disponibles (refs: 2026-51002, 2026-50816, 2026-50796…)."
        ),
        "Source": "sodexo-recrute.talent-soft.com",
        "Lien": "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À vérifier sur le site",
        "Intérêt": "⭐⭐⭐⭐",
    },
    {
        "Titre": "Directeur de Cuisine Centrale (H/F)",
        "Entreprise": "SODEXO",
        "Ville": "Nouvelle-Aquitaine (Bordeaux area)",
        "Région": "Nouvelle-Aquitaine",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Restauration collective",
        "Description": "Direction d'une cuisine centrale en Nouvelle-Aquitaine. Management production.",
        "Source": "sodexo-recrute.talent-soft.com",
        "Lien": "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À vérifier sur le site",
        "Intérêt": "⭐⭐⭐",
    },
    {
        "Titre": "Directeur Régional H/F (multi-offres)",
        "Entreprise": "Cabinet De Graët Consulting",
        "Ville": "Bretagne",
        "Région": "Bretagne",
        "Contrat": "CDI",
        "Salaire": "À négocier",
        "Secteur": "Multi-secteurs (dont restauration)",
        "Description": (
            "Cabinet spécialisé recrutement cadres. Présent à Nantes, Bordeaux, Paris, Lyon. "
            "Directeur régional - pilotage région, management directeurs d'établissements."
        ),
        "Source": "talentdetection.com / De Graët Consulting",
        "Lien": "https://www.talentdetection.com/de-graet-consulting/offre-53998-cbs354",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À contacter",
        "Intérêt": "⭐⭐⭐",
    },
    {
        "Titre": "Directeur/Directrice de la Restauration (H/F)",
        "Entreprise": "Groupe (confidentiel via Glassdoor)",
        "Ville": "Rennes (35)",
        "Région": "Bretagne",
        "Contrat": "CDI 35h",
        "Salaire": "Non communiqué",
        "Secteur": "Restauration multi-sites",
        "Description": "Direction restauration sur territoire. Recrutement actif via Glassdoor.",
        "Source": "glassdoor.fr",
        "Lien": "https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À explorer",
        "Intérêt": "⭐⭐⭐",
    },
    {
        "Titre": "Directeur des Opérations - Activité Restauration (multi-offres APEC)",
        "Entreprise": "Multiples (via APEC)",
        "Ville": "Bretagne / Pays de la Loire / Bordeaux",
        "Région": "Multi-régions",
        "Contrat": "CDI cadre",
        "Salaire": "Selon profil (cadre)",
        "Secteur": "Restauration (tous sous-secteurs)",
        "Description": (
            "Plateforme APEC réservée cadres. Plusieurs offres actives de directeur des opérations "
            "en restauration sur l'arc Atlantique."
        ),
        "Source": "apec.fr",
        "Lien": "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
        "Date": datetime.now().strftime("%Y-%m-%d"),
        "Statut": "À explorer",
        "Intérêt": "⭐⭐⭐⭐⭐",
    },
]

# ─────────────────────────────────────────────
# SCRAPING JOBBOARDS (tentatives)
# ─────────────────────────────────────────────

def scrape_indeed_france(keyword: str, location: str) -> list[dict]:
    """Scrape Indeed.fr pour un keyword et une location."""
    jobs = []
    try:
        url = (
            f"https://fr.indeed.com/emplois?"
            f"q={keyword.replace(' ', '+')}&l={location.replace(' ', '+')}&radius=50"
        )
        resp = requests.get(url, headers=HEADERS, timeout=10)
        if resp.status_code != 200:
            print(f"  [Indeed] {resp.status_code} pour {keyword} / {location}")
            return jobs

        soup = BeautifulSoup(resp.text, "lxml")
        cards = soup.find_all("div", class_=re.compile("job_seen_beacon|jobsearch-SerpJobCard"))

        for card in cards:
            title_el = card.find("h2", class_=re.compile("jobTitle"))
            company_el = card.find("span", {"data-testid": "company-name"})
            location_el = card.find("div", {"data-testid": "text-location"})
            salary_el = card.find("div", class_=re.compile("salary"))
            link_el = card.find("a", href=True)

            if title_el:
                jobs.append({
                    "Titre": title_el.get_text(strip=True),
                    "Entreprise": company_el.get_text(strip=True) if company_el else "N/A",
                    "Ville": location_el.get_text(strip=True) if location_el else location,
                    "Région": "",
                    "Contrat": "CDI",
                    "Salaire": salary_el.get_text(strip=True) if salary_el else "N/A",
                    "Secteur": "Restauration",
                    "Description": "",
                    "Source": "indeed.fr",
                    "Lien": "https://fr.indeed.com" + link_el["href"] if link_el else url,
                    "Date": datetime.now().strftime("%Y-%m-%d"),
                    "Statut": "À vérifier",
                    "Intérêt": "",
                })
    except Exception as e:
        print(f"  [Indeed] Erreur: {e}")
    return jobs


def scrape_france_travail(keyword: str, location_code: str) -> list[dict]:
    """Utilise l'API France Travail (Pôle Emploi) pour récupérer des offres."""
    jobs = []
    try:
        # API publique France Travail
        url = (
            "https://api.emploi-store.fr/partenaire/offresdemploi/v2/offres/search"
            f"?motsCles={keyword.replace(' ', '%20')}"
            f"&commune={location_code}&distance=50&contrat=CDI"
        )
        resp = requests.get(url, headers=HEADERS, timeout=10)
        if resp.status_code == 200:
            data = resp.json()
            for offre in data.get("resultats", []):
                jobs.append({
                    "Titre": offre.get("intitule", ""),
                    "Entreprise": offre.get("entreprise", {}).get("nom", "N/A"),
                    "Ville": offre.get("lieuTravail", {}).get("libelle", ""),
                    "Région": "",
                    "Contrat": offre.get("typeContratLibelle", ""),
                    "Salaire": offre.get("salaire", {}).get("libelle", "N/A"),
                    "Secteur": offre.get("secteurActiviteLibelle", "Restauration"),
                    "Description": offre.get("description", "")[:300],
                    "Source": "francetravail.fr",
                    "Lien": offre.get("origineOffre", {}).get("urlOrigine", ""),
                    "Date": datetime.now().strftime("%Y-%m-%d"),
                    "Statut": "À vérifier",
                    "Intérêt": "",
                })
    except Exception as e:
        print(f"  [France Travail API] Erreur: {e}")
    return jobs


def scrape_jobboards_auto() -> list[dict]:
    """Tente de scraper automatiquement plusieurs jobboards."""
    all_jobs = []

    print("\n🔍 Tentative de scraping automatique...")

    # France Travail API - codes communes principales
    location_codes = {
        "Brest": "29019",
        "Rennes": "35238",
        "Nantes": "44109",
        "Bordeaux": "33063",
        "La Rochelle": "17300",
    }

    for city, code in location_codes.items():
        for kw in ["directeur restauration", "directeur operations restauration"]:
            print(f"  → France Travail: {kw} / {city}")
            jobs = scrape_france_travail(kw, code)
            all_jobs.extend(jobs)
            time.sleep(DELAY)

    print(f"\n  ✅ {len(all_jobs)} offres supplémentaires collectées via API")
    return all_jobs


# ─────────────────────────────────────────────
# MAIN - Compilation & Export
# ─────────────────────────────────────────────

def run():
    print("=" * 60)
    print("🍽️  SCRAPER EMPLOI - DIRECTEUR OPÉRATIONS RESTAURATION")
    print("   Zone: Brest → Bordeaux")
    print("=" * 60)

    all_jobs = list(PREFILLED_JOBS)  # données pré-collectées

    # Tentative scraping auto (peut échouer selon les sites)
    try:
        scraped = scrape_jobboards_auto()
        all_jobs.extend(scraped)
    except Exception as e:
        print(f"  ⚠️ Scraping auto incomplet: {e}")

    # Déduplication
    seen = set()
    unique_jobs = []
    for job in all_jobs:
        key = (job.get("Titre", ""), job.get("Entreprise", ""), job.get("Ville", ""))
        if key not in seen:
            seen.add(key)
            unique_jobs.append(job)

    df = pd.DataFrame(unique_jobs)

    # Export CSV local
    csv_path = "offres_emploi_directeur_operations.csv"
    df.to_csv(csv_path, index=False, encoding="utf-8-sig")
    print(f"\n✅ CSV exporté: {csv_path}")
    print(f"   {len(df)} offres au total")

    return df


if __name__ == "__main__":
    df = run()
    print("\n📋 Aperçu des offres:")
    print(df[["Titre", "Entreprise", "Ville", "Salaire"]].to_string(index=False))
