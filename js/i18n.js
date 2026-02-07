const I18N = (() => {
  'use strict';

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'preferred-lang';

  const UI = {
    en: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Every startup perk program in one place. Over <strong>$1.5M+</strong> in potential credits across <strong>78 programs</strong>.',
      printMeta: 'startupcredits.dev &middot; Updated February 2026',
      searchPlaceholder: 'Search programs...',
      searchAriaLabel: 'Search startup perk programs',
      downloadAriaLabel: 'Download as PDF',
      downloadText: 'Download PDF',
      resultsCount: (n) => `${n} program${n !== 1 ? 's' : ''}`,
      filterAll: 'All',
      emptyState: 'No programs match your search.',
      clearFilters: 'Clear filters',
      footerUpdated: 'Last updated: February 2026',
      footerSource: 'Data sourced from official program pages. Always verify eligibility directly with each provider.',
      footerPrint: 'Visit the website for direct application links and the latest updates.',
      footerCopyright: 'Built with ❤️ by <strong>John Nousis</strong>, co-founder at <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Want to contribute?',
      applyBtn: 'Apply',
      dealCredits: 'Free Credits',
      dealFree: 'Free Months',
      dealDiscount: 'Discount',
      switchLang: 'Αλλαγή σε Ελληνικά'
    },
    el: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Κάθε πρόγραμμα παροχών για startups σε ένα μέρος. Πάνω από <strong>$1.5M+</strong> σε πιθανές πιστώσεις σε <strong>78 προγράμματα</strong>.',
      printMeta: 'startupcredits.dev &middot; Ενημέρωση Φεβρουάριος 2026',
      searchPlaceholder: 'Αναζήτηση προγραμμάτων...',
      searchAriaLabel: 'Αναζήτηση προγραμμάτων startup',
      downloadAriaLabel: 'Λήψη ως PDF',
      downloadText: 'Λήψη PDF',
      resultsCount: (n) => `${n} ${n === 1 ? 'πρόγραμμα' : 'προγράμματα'}`,
      filterAll: 'Όλα',
      emptyState: 'Δεν βρέθηκαν προγράμματα.',
      clearFilters: 'Καθαρισμός φίλτρων',
      footerUpdated: 'Τελευταία ενημέρωση: Φεβρουάριος 2026',
      footerSource: 'Τα δεδομένα προέρχονται από επίσημες σελίδες προγραμμάτων. Επιβεβαιώνετε την επιλεξιμότητα απευθείας με κάθε πάροχο.',
      footerPrint: 'Επισκεφθείτε την ιστοσελίδα για συνδέσμους αιτήσεων και τις τελευταίες ενημερώσεις.',
      footerCopyright: 'Φτιαχτηκε με ❤️ από τον <strong>John Nousis</strong>, συνιδρυτή στο <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Θέλεις να συνεισφέρεις;',
      applyBtn: 'Αίτηση',
      dealCredits: 'Δωρεάν Πιστώσεις',
      dealFree: 'Δωρεάν Μήνες',
      dealDiscount: 'Έκπτωση',
      switchLang: 'Switch to English'
    },
    de: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Alle Startup-Förderprogramme an einem Ort. Über <strong>$1,5M+</strong> an potenziellen Credits in <strong>78 Programmen</strong>.',
      printMeta: 'startupcredits.dev &middot; Aktualisiert Februar 2026',
      searchPlaceholder: 'Programme suchen...',
      searchAriaLabel: 'Startup-Förderprogramme suchen',
      downloadAriaLabel: 'Als PDF herunterladen',
      downloadText: 'PDF herunterladen',
      resultsCount: (n) => `${n} Programm${n !== 1 ? 'e' : ''}`,
      filterAll: 'Alle',
      emptyState: 'Keine Programme gefunden.',
      clearFilters: 'Filter zurücksetzen',
      footerUpdated: 'Zuletzt aktualisiert: Februar 2026',
      footerSource: 'Daten aus offiziellen Programmseiten. Prüfen Sie die Berechtigung direkt bei jedem Anbieter.',
      footerPrint: 'Besuchen Sie die Website für direkte Bewerbungslinks und aktuelle Informationen.',
      footerCopyright: 'Erstellt mit ❤️ von <strong>John Nousis</strong>, Mitgründer von <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Mitarbeiten?',
      applyBtn: 'Bewerben',
      dealCredits: 'Gratis-Credits',
      dealFree: 'Gratis-Monate',
      dealDiscount: 'Rabatt',
      switchLang: 'Ελληνικά'
    },
    fr: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Tous les programmes d\'avantages startup en un seul endroit. Plus de <strong>1,5 M$+</strong> en crédits potentiels répartis sur <strong>78 programmes</strong>.',
      printMeta: 'startupcredits.dev &middot; Mis à jour février 2026',
      searchPlaceholder: 'Rechercher des programmes...',
      searchAriaLabel: 'Rechercher des programmes startup',
      downloadAriaLabel: 'Télécharger en PDF',
      downloadText: 'Télécharger PDF',
      resultsCount: (n) => `${n} programme${n !== 1 ? 's' : ''}`,
      filterAll: 'Tous',
      emptyState: 'Aucun programme trouvé.',
      clearFilters: 'Effacer les filtres',
      footerUpdated: 'Dernière mise à jour : février 2026',
      footerSource: 'Données issues des pages officielles des programmes. Vérifiez toujours l\'éligibilité directement auprès de chaque fournisseur.',
      footerPrint: 'Visitez le site web pour les liens de candidature et les dernières mises à jour.',
      footerCopyright: 'Créé avec ❤️ par <strong>John Nousis</strong>, cofondateur de <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Envie de contribuer ?',
      applyBtn: 'Postuler',
      dealCredits: 'Crédits gratuits',
      dealFree: 'Mois gratuits',
      dealDiscount: 'Réduction',
      switchLang: 'English'
    }
  };

  const CATEGORIES_I18N = {
    en: {
      cloud: 'Cloud Infrastructure',
      ai: 'AI & Machine Learning',
      analytics: 'Analytics & Monitoring',
      devtools: 'Developer Tools',
      database: 'Database Services',
      communication: 'Communication & Support',
      design: 'Design & Collaboration',
      financial: 'Financial & Legal',
      other: 'Other Services'
    },
    de: {
      cloud: 'Cloud-Infrastruktur',
      ai: 'KI & Maschinelles Lernen',
      analytics: 'Analyse & Monitoring',
      devtools: 'Entwickler-Tools',
      database: 'Datenbankdienste',
      communication: 'Kommunikation & Support',
      design: 'Design & Zusammenarbeit',
      financial: 'Finanzen & Recht',
      other: 'Weitere Dienste'
    },
    el: {
      cloud: 'Υποδομή Cloud',
      ai: 'AI & Μηχανική Μάθηση',
      analytics: 'Αναλυτικά & Παρακολούθηση',
      devtools: 'Εργαλεία Ανάπτυξης',
      database: 'Υπηρεσίες Βάσεων Δεδομένων',
      communication: 'Επικοινωνία & Υποστήριξη',
      design: 'Σχεδιασμός & Συνεργασία',
      financial: 'Οικονομικά & Νομικά',
      other: 'Άλλες Υπηρεσίες'
    },
    fr: {
      cloud: 'Infrastructure Cloud',
      ai: 'IA & Machine Learning',
      analytics: 'Analytique & Monitoring',
      devtools: 'Outils de développement',
      database: 'Services de base de données',
      communication: 'Communication & Support',
      design: 'Design & Collaboration',
      financial: 'Finance & Juridique',
      other: 'Autres services'
    }
  };

  // Greek perk translations keyed by perk id
  // English falls back to the original PERKS data in data.js
  const PERKS_I18N = {
    de: {
      // === Cloud-Infrastruktur ===
      1: {
        value: 'Bis zu $350.000',
        description: 'Bis zu $350K an Cloud-Credits über zwei Jahre, plus Firebase-Zugang und technischer Support für berechtigte Startups.',
        requirements: 'Seed bis Series A. Bis zu $350K für KI-fokussierte Startups.'
      },
      2: {
        value: 'Bis zu $250.000',
        description: 'Credits für Workers, Pages, R2-Speicher, D1-Datenbank für bis zu 3 Domains.',
        requirements: '$50K–$5M Finanzierung. Accelerator-/Partner-Zugehörigkeit. Softwareprodukt erforderlich.'
      },
      3: {
        value: 'Bis zu $150.000',
        description: 'Azure-Credits plus GitHub Enterprise (20 Plätze), Microsoft 365, Visual Studio und OpenAI-Credits.',
        requirements: 'Alle Phasen willkommen. Privatunternehmen. Keine Finanzierungsanforderung für Basispaket.'
      },
      4: {
        value: 'Bis zu $120.000',
        description: 'Cloud-Credits für über 130 IBM-Cloud-Dienste mit Zugang zu Watson-KI-APIs und technischem Support.',
        requirements: 'Frühphase, Privatunternehmen. Entwicklung auf IBM Cloud.'
      },
      5: {
        value: 'Bis zu $120.000',
        description: 'Gestaffelte Cloud-Credits ($1K Launcher, $20K Gold, bis $100K Diamond) für Rechenleistung, Speicher, KI und mehr.',
        requirements: 'Cloud-Nutzungsvorschlag erforderlich. Lebenszeitlimit $120K.'
      },
      6: {
        value: 'Bis zu $120.000',
        description: 'Cloud-Credits für Linode-VMs, GPUs, Speicher mit Architekturberatung. Fortlaufende Rabatte in Jahr 2–3.',
        requirements: 'Bis Series B. Neu bei Akamai. Einfache Online-Bewerbung.'
      },
      7: {
        value: 'Bis zu $100.000',
        description: 'Credits für EC2, S3, Lambda, RDS, DynamoDB und die meisten AWS-Dienste mit technischem Support.',
        requirements: 'Vor Series B. Gründung <10 Jahre. $1K Self-Service oder bis $100K über Partner.'
      },
      8: {
        value: 'Bis zu $100.000',
        description: 'Infrastruktur-Credits für Droplets, Kubernetes, verwaltete Datenbanken und Object Storage.',
        requirements: 'Series A oder früher. ≤$10M Finanzierung. Geschäftliche E-Mail erforderlich.'
      },
      9: {
        value: 'Bis zu €100.000',
        description: 'Europäische Cloud-Infrastruktur-Credits mit 6 Stunden dediziertem Engineering-Support.',
        requirements: 'Frühphase (START: €10K) oder Series A+ (SCALE: bis €100K).'
      },
      10: {
        value: 'Bis zu $100.000',
        description: 'Cloud-Credit-Gutscheine plus 40% Rückerstattung auf VM-Käufe im ersten Jahr, mit technischer Schulung und Marketing-Support.',
        requirements: 'Eigenfinanzierte und VC-finanzierte Startups. Höhere Credits über Partner-VCs.'
      },
      11: {
        value: 'Bis zu €36.000',
        description: 'Europäische Cloud-Credits mit bis zu 80% Nutzungsabdeckung für Scale-ups und bis zu 5 Jahre Vorteile für frühe Mitglieder.',
        requirements: 'MVP bis Series A+. Credits nach Phase (€1K früh, €3,6K Seed, €36K Wachstum).'
      },
      12: {
        value: '$500 + 70% Rabatt',
        description: '$500 an OCI-Startguthaben plus 70% Rabatt auf Oracle-Cloud-Dienste für zwei Jahre, mit Mentorship und Migrationsunterstützung.',
        requirements: 'Jede Phase weltweit (B2B oder B2C). Keine Kapitalbeteiligung.'
      },
      13: {
        value: 'Je nach Partner',
        description: 'Frontend-Cloud-Plattform-Credits mit automatischer Skalierung und Edge Functions.',
        requirements: 'Seed bis Series A. Über VC-/Accelerator-Partner.'
      },
      // === KI & Maschinelles Lernen ===
      14: {
        value: '$25.000',
        description: 'Claude-API-Credits mit bevorzugten Rate Limits und Zugang zu exklusiven Gründer-Events.',
        requirements: 'Frühphase. Unterstützung durch Partner-VC.'
      },
      15: {
        value: '$5.000',
        description: 'API-Credits für KI-gestützte Recherche und Informationsabruf.',
        requirements: 'Über Partner-Programme. Details auf Anfrage.'
      },
      16: {
        value: '~$4.000+',
        description: '33 Millionen Zeichen Scale-Tier-Zugang für Text-to-Speech und Voice-Cloning über 12 Monate.',
        requirements: '<25 Mitarbeiter. Monetarisiertes Produkt. Geschäftliche E-Mail.'
      },
      17: {
        value: 'Bis zu $2.500',
        description: 'Credits für GPT-4, GPT-4o, DALL-E und weitere Modelle über Partner-Programme.',
        requirements: 'Über VC, Microsoft for Startups oder Partner-Programme.'
      },
      18: {
        value: 'Kostenlos + Rabatte',
        description: 'GPU-Cloud-Credits, Deep-Learning-Institute-Schulungen, bevorzugte Hardware-Preise, VC-Networking und Co-Marketing.',
        requirements: 'KI-fokussierte Startups in jeder Phase. Kostenlose Teilnahme.'
      },
      19: {
        value: '~25% Rabatt',
        description: 'Vergünstigte API-Preise für NLP und große Sprachmodelle mit Implementierungsberatung.',
        requirements: 'Startups in Frühphase mit NLP-Fokus. Direkt oder über Partner-Accelerators bewerben.'
      },
      // === Analyse & Monitoring ===
      20: {
        value: 'Bis zu $100.000',
        description: 'Vollständige Observability-Plattform kostenlos für 1 Jahr: Infrastruktur-Monitoring, APM, Logs und Sicherheit ohne Einschränkungen.',
        requirements: 'Series A oder früher. Neu bei Datadog. Empfehlung durch Partner-VC/Accelerator.'
      },
      21: {
        value: '$50.000+',
        description: 'Ein Jahr kostenloser Growth-Plan mit bis zu 1,2 Mrd. Events, Experimentation, Session Replay und dauerhaft vergünstigten Preisen.',
        requirements: 'Neukunde. <$10M Finanzierung. <20 Mitarbeiter oder Partner-Zugehörigkeit.'
      },
      22: {
        value: '$50.000',
        description: 'Ein Jahr kostenloser Growth-Plan mit Produktanalytik und Session Replay für bis zu 500K Sessions.',
        requirements: '<5 Jahre alt. ≤$8M Finanzierung. Implementierung innerhalb von 90 Tagen.'
      },
      23: {
        value: '$50.000',
        description: 'All-in-One-Analytik, Session Replay, Feature Flags, A/B-Tests und Umfragen.',
        requirements: '<2 Jahre alt. <$5M Finanzierung. Automatische Genehmigung.'
      },
      24: {
        value: '$25.000',
        description: 'Voller Team-Plan-Zugang für Kundendatenplattform mit Anbindung an über 450 Apps.',
        requirements: '<24 Monate alt. <$5M Finanzierung. Neu bei Segment.'
      },
      25: {
        value: 'Bis zu $5.000',
        description: 'Credits für Fehlererfassung, Crash-Reporting und Performance-Monitoring mit Prioritäts-Support.',
        requirements: '<2 Jahre alt. <$5M Finanzierung. Neu bei Sentry (kostenpflichtig).'
      },
      // === Entwickler-Tools ===
      26: {
        value: 'Bis zu $60.000',
        description: 'Ein Jahr kostenlos plus 25% Rabatt im zweiten Jahr für interne Tools und Dashboards.',
        requirements: '≤Series A. <$10M Finanzierung. Gründung <10 Jahre. Neukunden.'
      },
      27: {
        value: 'Bis zu $25.000',
        description: '20 Plätze GitHub Enterprise kostenlos für 1 Jahr mit erweiterten CI/CD- und Sicherheitsfunktionen und Zugang zu technischen Experten.',
        requirements: '≤Series B. Neu bei GitHub Enterprise. Über Partner-VC/Accelerator oder direkt.'
      },
      28: {
        value: '$10.000',
        description: 'Credits für Such- und Discovery-Plattform zum Aufbau schneller, relevanter Sucherlebnisse.',
        requirements: '<3 Jahre alt. <$5M Eigenkapitalfinanzierung. Neu bei Algolia.'
      },
      29: {
        value: 'Bis zu $1.000',
        description: '6 Monate kostenloser Business-Plan mit Notion AI für Team-Zusammenarbeit und Dokumentation.',
        requirements: '<100 Mitarbeiter. Kein zahlendes Notion-Konto. Geschäftliche E-Mail.'
      },
      30: {
        value: 'Bis zu $1.500',
        description: 'Credits für kollaboratives Whiteboarding und visuellen Arbeitsbereich. Bis zu $1.500 über Partner-Empfehlungen.',
        requirements: 'Bis Series A. <7 Jahre alt. <$10M Finanzierung. <30 Mitarbeiter.'
      },
      31: {
        value: '$1.000',
        description: 'Design-Plattform-Credits für kollaboratives Interface-Design und Prototyping.',
        requirements: 'Startups in Frühphase. 50% Rabatt für 6 Monate.'
      },
      32: {
        value: '50% Rabatt',
        description: 'Halber Preis für bis zu 10 Plätze der vollständigen JetBrains-IDE-Suite und Team-Tools wie YouTrack.',
        requirements: '<5 Jahre alt. <100 Mitarbeiter. Jährlich verlängerbar bis zu 5 Jahre.'
      },
      33: {
        value: '1 Jahr kostenlos',
        description: 'Kostenlose Okta Identity Cloud für bis zu 25 Benutzer und Auth0 für bis zu 25.000 externe Benutzer für ein Jahr.',
        requirements: '≤25 Mitarbeiter. Neukunde. Standardpreise nach dem 1. Jahr.'
      },
      34: {
        value: 'Bis zu 6 Monate kostenlos',
        description: 'Modernes Issue-Tracking und Projektmanagement-Tool für Softwareteams.',
        requirements: '<50 Mitarbeiter. Partner-Zugehörigkeit erforderlich.'
      },
      35: {
        value: 'Kostenlos / vergünstigt',
        description: 'Kostenloser oder vergünstigter Zugang zu Jira, Confluence und Trello für Projektmanagement.',
        requirements: '≤$10M Finanzierung. VC oder Partner-Accelerator. Neukunde.'
      },
      // === Datenbankdienste ===
      36: {
        value: 'Bis zu $20.000',
        description: 'Atlas-Cloud-Datenbank-Credits mit technischem Support und Zugang zur MongoDB University.',
        requirements: 'Series A oder früher. Softwarebasiertes Produkt.'
      },
      37: {
        value: '$12.750',
        description: 'Capella-Credits, Beratungstage und professionelle Zertifizierung für NoSQL-Datenbank.',
        requirements: 'Neukunde bei Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Open-Source-Alternative zu Firebase mit Postgres-Datenbank, Authentifizierung und Speicher.',
        requirements: 'Über AWS Activate-Programm.'
      },
      39: {
        value: 'Variiert',
        description: 'Credits für serverlose MySQL-Plattform mit Branching und Zero-Downtime-Schemaänderungen.',
        requirements: 'Details zur Berechtigung auf Anfrage.'
      },
      // === Kommunikation & Support ===
      40: {
        value: '$500',
        description: 'Credits für Sprach-, Video-, SMS- und Messaging-APIs zum Aufbau von Kommunikationsfunktionen.',
        requirements: 'Twilio-/SendGrid-/Segment-Konto erforderlich.'
      },
      41: {
        value: '$500',
        description: 'Credits für transaktionale und Marketing-E-Mail-APIs mit Zustellbarkeitsunterstützung.',
        requirements: 'Frühphase. Oft gebündelt über AWS Activate oder Accelerator-Pakete.'
      },
      42: {
        value: 'Bis zu 95% Rabatt',
        description: 'Hoher Rabatt auf Kundennachrichten-Plattform für Engagement, Support und Marketing.',
        requirements: '≤$1M Finanzierung. <2 Jahre alt. <5 Mitarbeiter. Neukunde.'
      },
      43: {
        value: 'Bis zu 90% Rabatt',
        description: 'CRM, Marketing-Automatisierung, Vertrieb und Kundenservice-Tools zu Startup-Preisen.',
        requirements: 'Seed bis Series A. Partner-Zugehörigkeit oder nachweisbare Finanzierung.'
      },
      44: {
        value: 'Bis zu 85% Rabatt',
        description: 'Vergünstigter Zugang zu Slack-Bezahlplänen mit voller Team-Zusammenarbeit und Integrationen.',
        requirements: 'Über Accelerator, VC-Portfolio oder Partner-Programme (z.B. Microsoft Founders Hub).'
      },
      45: {
        value: '6 Monate kostenlos',
        description: 'Kundenservice- und Helpdesk-Software kostenlos für berechtigte Frühphasen-Startups.',
        requirements: 'Neukunde. Bis Series B. <50 Mitarbeiter.'
      },
      46: {
        value: '50% Rabatt',
        description: 'Vergünstigtes Vertriebs-CRM mit Deal-Pipeline-Tracking, Kontakten und Automatisierungen.',
        requirements: 'Frühphase. Neue Pipedrive-Kunden.'
      },
      // === Design & Zusammenarbeit ===
      47: {
        value: 'Kostenlos + Rabatte',
        description: 'Design-Plattform für Marketingmaterialien, Präsentationen und Marken-Assets.',
        requirements: 'Kostenlose Stufe verfügbar. Kein offizielles Startup-Programm.'
      },
      // === Finanzen & Recht ===
      48: {
        value: 'Kostenlos',
        description: 'Kostenlose Cap-Table-Verwaltung, Aktienausgabe, SAFEs und 409A-Bewertungen für Frühphasen-Unternehmen.',
        requirements: '<$1M Finanzierung. ≤25 Anteilseigner. Kostenlos bis Schwellenwerte überschritten.'
      },
      49: {
        value: '$150 Rabatt',
        description: 'Rabatt auf Delaware-C-Corp-Gründung mit Banking-, Steuer- und Partner-Vorteilen.',
        requirements: 'Verfügbar in über 140 Ländern. Gründungsgebühr $500.'
      },
      50: {
        value: 'Partner-Vorteile',
        description: 'Firmenkreditkarte ohne persönliche Bürgschaft und Zugang zu exklusiven Partner-Angeboten.',
        requirements: 'US-Sitz. EIN erforderlich. Mindestguthaben $50K.'
      },
      51: {
        value: 'Software-Rabatte',
        description: 'Firmenkreditkarte und Ausgabenverwaltung mit OpenAI-Credits und Software-Rabatten.',
        requirements: 'US-ansässige LLC/Corp/LP. $75K auf US-Geschäftskonto.'
      },
      // === Weitere Dienste ===
      53: {
        value: 'Bis zu $10.000',
        description: 'Credits für CRM, Marketing-Automatisierung und Service-Management-Suite.',
        requirements: '<Series B. <30 Agents. 90% Rabatt bei ≤$4M Finanzierung.'
      },
      54: {
        value: '40–90% Rabatt',
        description: 'Vergünstigter Zugang zu Dropbox, DocSend und Dropbox Sign für Dateiverwaltung.',
        requirements: 'Über Partner-Programme. 40% Rabatt auf Standard/Advanced.'
      },
      55: {
        value: '1 Jahr kostenlos',
        description: 'Kostenloses Jahr mit über 40 Anwendungen inkl. CRM, E-Mail, Projektmanagement und HR.',
        requirements: 'Neuer Zoho-Nutzer. DPIIT-Zertifikat (Indien) oder Partner. Begrenzte Regionen.'
      },
      56: {
        value: 'Bis zu $9.000',
        description: 'Ein Jahr kostenloser Growth-Plan für Headless CMS und Content-Plattform.',
        requirements: '≤20 Mitarbeiter. ≤$5M Finanzierung. Über VC-/Inkubator-Partner.'
      },
      57: {
        value: '$500+',
        description: 'Credits für Video-Streaming- und Encoding-Infrastruktur, mehr möglich über Partner-Verbindungen.',
        requirements: 'Bewerben. Investor/Partner kann größere Pakete freischalten.'
      },
      // === Datenbankdienste (Fortsetzung) ===
      58: {
        value: 'Bis zu $1.000.000',
        description: 'Bis zu $1M an kostenlosen Snowflake-Credits auf AWS über vier Jahre durch das Startup-Accelerator-Ökosystem.',
        requirements: 'Entwicklung auf Snowflake. Über Accelerator-Ökosystem.'
      },
      59: {
        value: 'Bis zu $100.000',
        description: 'Serverlose Postgres-Credits über 12 Monate mit Unterstützung für Startup-Workloads.',
        requirements: 'Bewerben. Laufende Bewertung für Startups.'
      },
      60: {
        value: 'Bis zu $100.000',
        description: 'Credits für verwaltete Open-Source-Datendienste inkl. Kafka, Postgres, Redis und mehr über 12 Monate.',
        requirements: 'Gestaffelt nach Phase/Finanzierung. Partner-/VC-/Inkubator-Zugehörigkeit üblich.'
      },
      61: {
        value: '6 Monate kostenlos',
        description: 'Kostenlose Redis-Cloud-Nutzung für 6 Monate für berechtigte Startups.',
        requirements: 'Berechtigte Startups. Zugang beantragen.'
      },
      62: {
        value: 'Kostenlos + Credits',
        description: 'Kostenlose Standard-Stufe plus Pro-Support mit Nutzungs-Credits und Rabatten für Vektordatenbank.',
        requirements: '<100 Mitarbeiter. Series A oder früher.'
      },
      63: {
        value: '$400',
        description: '$400 an Credits plus laufendes Freikontingent auf Basis-Stufen für verteilte SQL-Datenbank.',
        requirements: 'Registrierung. Preisseite für Details.'
      },
      64: {
        value: 'Credits + Support',
        description: 'Credits, technische Hilfe und Community-Zugang für Echtzeit-Datenstreaming mit Apache Kafka.',
        requirements: 'Bewerben. KI-Accelerator-Track ebenfalls verfügbar.'
      },
      // === Analyse & Monitoring (Fortsetzung) ===
      65: {
        value: 'Bis zu $100.000',
        description: 'Grafana-Cloud-Credits für 12 Monate für Logs, Metriken, Traces, Profiling und Synthetics.',
        requirements: 'Berechtigte Startups. Für das Programm bewerben.'
      },
      66: {
        value: '$50.000',
        description: '1 Mrd. Events und Enterprise-Zugang für 12 Monate für Feature Flags, Experimentation und Analytik.',
        requirements: 'Gründung <5 Jahre. <$50M Finanzierung.'
      },
      // === Entwickler-Tools (Fortsetzung) ===
      67: {
        value: '1 Jahr kostenlos',
        description: 'GitLab Ultimate kostenlos für 1 Jahr (bis 20 Plätze) für Seed-Stage-Startups mit Rabatten im 2. Jahr.',
        requirements: 'Seed: bis $5M Finanzierung. Series A/B mit vergünstigten Preisen.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 Guthaben für 12 Monate im Team-Plan für PR- und Code-Review-Workflow-Tools.',
        requirements: 'Bewerbung per E-Mail mit Angaben zur Unternehmensphase.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 an Temporal-Cloud-Credits für die Orchestrierungsplattform für dauerhafte Workflows.',
        requirements: 'Finanzierte Startups. ≤$30M Finanzierung.'
      },
      // === KI & Maschinelles Lernen (Fortsetzung) ===
      70: {
        value: 'Bis zu 1.000 H100-Stunden',
        description: 'Bis zu 1.000 kostenlose H100-Rechenstunden, 1M kostenlose serverlose GPU-Anfragen und Multi-Node-Tracks.',
        requirements: 'Bewerben. Credits auf Ziele/Anwendungsfall zugeschnitten.'
      },
      71: {
        value: 'Credits + Rabatte',
        description: 'GPU-Cloud-Credits, Rechenrabatte und Support für KI-Startups über kohorten-basierten Accelerator.',
        requirements: 'Kohorten-basierter Accelerator. Für Aufnahme bewerben.'
      },
      72: {
        value: 'Bis zu $1.000.000',
        description: 'Bis zu $1M an AWS-Credits für ausgewählte Startups über ein 8-wöchiges Generative-KI-Accelerator-Programm.',
        requirements: 'Wettbewerbliche Bewerbung. Getrennt von AWS Activate.'
      },
      // === Entwickler-Tools (Fortsetzung) ===
      73: {
        value: '6 Monate kostenlos',
        description: '6 Monate kostenlos 1Password Business für Passwortverwaltung, sichere Tresore und Team-Zugangsdaten.',
        requirements: 'Nur neue Konten. Über Partner-Programme (Founder Club, Ramp).'
      },
      74: {
        value: 'Bis zu $2.000',
        description: 'Credits für No-Code-Datenbank- und Projektmanagement-Plattform mit über 50 vorgefertigten Vorlagen.',
        requirements: 'Frühphase. <50 Mitarbeiter. Neu bei Airtable-Credits. Bis zu $2K über Partner.'
      },
      // === Finanzen & Recht (Fortsetzung) ===
      75: {
        value: 'Über $4.000',
        description: '40% Rabatt auf Performance-Plan im 1. Jahr, 20% im 2. Jahr, mit persönlichem Onboarding für Abo-Abrechnung.',
        requirements: 'Partner-Accelerator/VC-Netzwerk. Neukunde. <$5M Finanzierung.'
      },
      // === Kommunikation & Support (Fortsetzung) ===
      76: {
        value: 'Bis zu $7.200',
        description: '6 Monate kostenloser Growth-Plan (bis 15 Nutzer) mit Onboarding-Hilfe und KI-Credits für Kundenkommunikation.',
        requirements: 'Neukunde. Bis zu $10M Finanzierung. Finanzierungsnachweis oder Accelerator-Zugehörigkeit.'
      },
      77: {
        value: '6 Monate kostenlos',
        description: '6 Monate kostenloser Zugang zu gemeinsamen Posteingängen, Wissensdatenbank, Live-Chat und Kundenverwaltung.',
        requirements: 'Neukunde. <$1M ARR. Tech-Startup <2 Jahre. Bootstrapper willkommen.'
      },
      78: {
        value: 'Bis zu $12.025',
        description: '50% Rabatt auf Pro Suite mit bis zu 30 kostenlosen Lizenzen für 1 Jahr, plus KI-/GTM-Expertenberatung.',
        requirements: 'VC-finanziert. Letzte Runde <$3M. <30 Nutzer. Neukunde. USA/Kanada/EMEA.'
      },
      // === Datenbankdienste (Fortsetzung) ===
      79: {
        value: 'Bis zu $16.000',
        description: 'Bis zu $16K an AuraDB-Credits mit Experten-Graph-Engineer-Beratung, Co-Marketing und Community-Zugang.',
        requirements: 'Series B oder früher. ≤50 Mitarbeiter. <$3M Umsatz. Produktunternehmen.'
      }
    },
    el: {
      // === Cloud Infrastructure ===
      1: {
        value: 'Έως $350.000',
        description: 'Έως $350K σε πιστώσεις cloud για δύο χρόνια, συν πρόσβαση στο Firebase και τεχνική υποστήριξη για επιλέξιμα startups.',
        requirements: 'Seed έως Series A. Έως $350K για AI-first startups.'
      },
      2: {
        value: 'Έως $250.000',
        description: 'Πιστώσεις για Workers, Pages, R2 storage, D1 database για έως 3 domains.',
        requirements: 'Χρηματοδότηση $50K–$5M. Σύνδεση με accelerator/partner. Απαιτείται software product.'
      },
      3: {
        value: 'Έως $150.000',
        description: 'Πιστώσεις Azure συν GitHub Enterprise (20 θέσεις), Microsoft 365, Visual Studio και πιστώσεις OpenAI.',
        requirements: 'Όλα τα στάδια. Ιδιωτική εταιρεία. Χωρίς απαίτηση χρηματοδότησης για βασικό επίπεδο.'
      },
      4: {
        value: 'Έως $120.000',
        description: 'Πιστώσεις cloud για 130+ υπηρεσίες IBM Cloud με πρόσβαση σε Watson AI APIs και τεχνική υποστήριξη.',
        requirements: 'Αρχικό στάδιο, ιδιωτική εταιρεία. Ανάπτυξη στο IBM Cloud.'
      },
      5: {
        value: 'Έως $120.000',
        description: 'Κλιμακωτές πιστώσεις cloud ($1K Launcher, $20K Gold, έως $100K Diamond) για υπολογιστική ισχύ, αποθήκευση, AI και άλλα.',
        requirements: 'Απαιτείται πρόταση χρήσης cloud. Συνολικές πιστώσεις έως $120K.'
      },
      6: {
        value: 'Έως $120.000',
        description: 'Πιστώσεις cloud για Linode VMs, GPUs, αποθήκευση με αρχιτεκτονική καθοδήγηση. Συνεχείς εκπτώσεις στα έτη 2–3.',
        requirements: 'Έως Series B. Νέος στο Akamai. Απλή online αίτηση.'
      },
      7: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις για EC2, S3, Lambda, RDS, DynamoDB και τις περισσότερες υπηρεσίες AWS με τεχνική υποστήριξη.',
        requirements: 'Πριν τη Series B. Ίδρυση <10 χρόνια. $1K self-serve ή έως $100K μέσω partner.'
      },
      8: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις υποδομής για Droplets, Kubernetes, managed databases και object storage.',
        requirements: 'Series A ή νωρίτερα. ≤$10M χρηματοδότηση. Απαιτείται business email.'
      },
      9: {
        value: 'Έως €100.000',
        description: 'Πιστώσεις ευρωπαϊκής cloud υποδομής με 6 ώρες αποκλειστικής τεχνικής υποστήριξης.',
        requirements: 'Αρχικό στάδιο (START: €10K) ή Series A+ (SCALE: έως €100K).'
      },
      10: {
        value: 'Έως $100.000',
        description: 'Κουπόνια πιστώσεων cloud συν 40% επιστροφή σε αγορές VM τον πρώτο χρόνο, με τεχνική εκπαίδευση και marketing υποστήριξη.',
        requirements: 'Self-funded και VC-backed startups. Υψηλότερες πιστώσεις μέσω partner VCs.'
      },
      11: {
        value: 'Έως €36.000',
        description: 'Ευρωπαϊκές πιστώσεις cloud με κάλυψη χρήσης έως 80% για scale-ups και έως 5 χρόνια παροχών για πρώιμα μέλη.',
        requirements: 'MVP έως Series A+. Πιστώσεις ανά στάδιο (€1K αρχικό, €3.6K seed, €36K growth).'
      },
      12: {
        value: '$500 + 70% έκπτωση',
        description: '$500 σε αρχικές πιστώσεις OCI συν 70% έκπτωση σε Oracle Cloud για δύο χρόνια, με mentorship και υποστήριξη μετανάστευσης.',
        requirements: 'Οποιοδήποτε στάδιο παγκοσμίως (B2B ή B2C). Χωρίς ανταλλαγή μετοχών.'
      },
      13: {
        value: 'Ανάλογα με τον partner',
        description: 'Πιστώσεις frontend cloud πλατφόρμας με αυτόματη κλιμάκωση και edge functions.',
        requirements: 'Seed έως Series A. Μέσω VC/accelerator partner.'
      },
      // === AI & Machine Learning ===
      14: {
        value: '$25.000',
        description: 'Πιστώσεις Claude API με προτεραιότητα στα rate limits και πρόσβαση σε αποκλειστικά founder events.',
        requirements: 'Αρχικό στάδιο. Υποστήριξη από partner VC.'
      },
      15: {
        value: '$5.000',
        description: 'Πιστώσεις API για AI-powered έρευνα και ανάκτηση πληροφοριών.',
        requirements: 'Μέσω partner προγραμμάτων. Επικοινωνήστε για λεπτομέρειες.'
      },
      16: {
        value: '~$4.000+',
        description: '33 εκατομμύρια χαρακτήρες Scale-tier πρόσβασης για text-to-speech και voice cloning για 12 μήνες.',
        requirements: '<25 υπάλληλοι. Monetized προϊόν. Business email.'
      },
      17: {
        value: 'Έως $2.500',
        description: 'Πιστώσεις για GPT-4, GPT-4o, DALL-E και άλλα μοντέλα μέσω partner προγραμμάτων.',
        requirements: 'Μέσω VC, Microsoft for Startups ή partner προγραμμάτων.'
      },
      18: {
        value: 'Δωρεάν + εκπτώσεις',
        description: 'Πιστώσεις GPU cloud, εκπαίδευση Deep Learning Institute, προνομιακές τιμές hardware, δικτύωση VC και co-marketing.',
        requirements: 'AI-focused startups σε οποιοδήποτε στάδιο. Δωρεάν συμμετοχή.'
      },
      19: {
        value: '~25% έκπτωση',
        description: 'Εκπτωτική τιμολόγηση API για NLP και υπηρεσίες μεγάλων γλωσσικών μοντέλων με καθοδήγηση υλοποίησης.',
        requirements: 'Startups αρχικού σταδίου που αξιοποιούν NLP. Αίτηση απευθείας ή μέσω partner accelerators.'
      },
      // === Analytics & Monitoring ===
      20: {
        value: 'Έως $100.000',
        description: 'Πλήρης πλατφόρμα observability δωρεάν για 1 χρόνο: infrastructure monitoring, APM, logs και security χωρίς περιορισμούς.',
        requirements: 'Series A ή νωρίτερα. Νέος στο Datadog. Παραπομπή από partner VC/accelerator.'
      },
      21: {
        value: '$50.000+',
        description: 'Ένα χρόνο δωρεάν Growth plan με έως 1.2 δισ. events, experimentation, session replay και μόνιμη εκπτωτική τιμολόγηση.',
        requirements: 'Νέος πελάτης. <$10M χρηματοδότηση. <20 υπάλληλοι, ή partner-affiliated.'
      },
      22: {
        value: '$50.000',
        description: 'Ένα χρόνο δωρεάν Growth plan με product analytics και session replay για έως 500K sessions.',
        requirements: '<5 χρόνια. ≤$8M χρηματοδότηση. Υλοποίηση εντός 90 ημερών.'
      },
      23: {
        value: '$50.000',
        description: 'All-in-one analytics, session replay, feature flags, A/B testing και surveys.',
        requirements: '<2 χρόνια. <$5M χρηματοδότηση. Αυτόματη έγκριση.'
      },
      24: {
        value: '$25.000',
        description: 'Πλήρης πρόσβαση Team Plan για customer data platform που συνδέει 450+ εφαρμογές.',
        requirements: '<24 μήνες. <$5M χρηματοδότηση. Νέος στο Segment.'
      },
      25: {
        value: 'Έως $5.000',
        description: 'Πιστώσεις για error tracking, crash reporting και performance monitoring με priority support.',
        requirements: '<2 χρόνια. <$5M χρηματοδότηση. Νέος σε paid Sentry.'
      },
      // === Developer Tools ===
      26: {
        value: 'Έως $60.000',
        description: 'Ένα χρόνο δωρεάν συν 25% έκπτωση τον δεύτερο χρόνο για internal tools και dashboards.',
        requirements: '≤Series A. <$10M χρηματοδότηση. Ίδρυση <10 χρόνια. Νέοι πελάτες.'
      },
      27: {
        value: 'Έως $25.000',
        description: '20 θέσεις GitHub Enterprise δωρεάν για 1 χρόνο με προηγμένα CI/CD, security features και πρόσβαση σε τεχνικούς ειδικούς.',
        requirements: '≤Series B. Νέος στο GitHub Enterprise. Μέσω partner VC/accelerator ή απευθείας.'
      },
      28: {
        value: '$10.000',
        description: 'Πιστώσεις πλατφόρμας αναζήτησης και ανακάλυψης για γρήγορες, σχετικές εμπειρίες αναζήτησης.',
        requirements: '<3 χρόνια. <$5M equity χρηματοδότηση. Νέος στο Algolia.'
      },
      29: {
        value: 'Έως $1.000',
        description: '6 μήνες δωρεάν Business Plan με Notion AI για συνεργασία ομάδας και τεκμηρίωση.',
        requirements: '<100 υπάλληλοι. Μη πληρωτής Notion. Business email.'
      },
      30: {
        value: 'Έως $1.500',
        description: 'Πιστώσεις για συνεργατική πλατφόρμα whiteboarding και οπτικού χώρου εργασίας. Έως $1.500 μέσω partner referrals.',
        requirements: 'Έως Series A. <7 χρόνια. <$10M χρηματοδότηση. <30 υπάλληλοι.'
      },
      31: {
        value: '$1.000',
        description: 'Πιστώσεις πλατφόρμας σχεδίασης για συνεργατικό interface design και prototyping.',
        requirements: 'Startups αρχικού σταδίου. 50% έκπτωση για 6 μήνες.'
      },
      32: {
        value: '50% έκπτωση',
        description: 'Μισή τιμή σε έως 10 θέσεις για την πλήρη σουίτα JetBrains IDE και εργαλεία ομάδας όπως YouTrack.',
        requirements: '<5 χρόνια. <100 υπάλληλοι. Ανανεώσιμο ετησίως έως 5 χρόνια.'
      },
      33: {
        value: '1 χρόνος δωρεάν',
        description: 'Δωρεάν Okta Identity Cloud για έως 25 χρήστες και Auth0 για έως 25.000 εξωτερικούς χρήστες για ένα χρόνο.',
        requirements: '≤25 υπάλληλοι. Νέος πελάτης. Κανονική τιμολόγηση μετά το 1ο χρόνο.'
      },
      34: {
        value: 'Έως 6 μήνες δωρεάν',
        description: 'Σύγχρονο εργαλείο issue tracking και project management για ομάδες ανάπτυξης.',
        requirements: '<50 υπάλληλοι. Απαιτείται σύνδεση με partner.'
      },
      35: {
        value: 'Δωρεάν / με έκπτωση',
        description: 'Δωρεάν ή με έκπτωση πρόσβαση σε Jira, Confluence και Trello για project management.',
        requirements: '≤$10M χρηματοδότηση. VC ή partner accelerator. Νέος πελάτης.'
      },
      // === Database Services ===
      36: {
        value: 'Έως $20.000',
        description: 'Πιστώσεις Atlas cloud database με τεχνική υποστήριξη και πρόσβαση στο MongoDB University.',
        requirements: 'Series A ή νωρίτερα. Software-based προϊόν.'
      },
      37: {
        value: '$12.750',
        description: 'Πιστώσεις Capella, ημέρες consulting και επαγγελματική πιστοποίηση για NoSQL database.',
        requirements: 'Νέος πελάτης Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Open-source εναλλακτική Firebase με Postgres database, authentication και storage.',
        requirements: 'Μέσω AWS Activate πρόγραμμα.'
      },
      39: {
        value: 'Ποικίλλει',
        description: 'Πιστώσεις για serverless MySQL πλατφόρμα με branching και zero-downtime schema changes.',
        requirements: 'Επικοινωνήστε για λεπτομέρειες επιλεξιμότητας.'
      },
      // === Communication & Support ===
      40: {
        value: '$500',
        description: 'Πιστώσεις για voice, video, SMS και messaging APIs για επικοινωνιακές λειτουργίες.',
        requirements: 'Απαιτείται λογαριασμός Twilio/SendGrid/Segment.'
      },
      41: {
        value: '$500',
        description: 'Πιστώσεις για transactional και marketing email APIs με υποστήριξη deliverability.',
        requirements: 'Αρχικό στάδιο. Συχνά μέσω AWS Activate ή accelerator perk packs.'
      },
      42: {
        value: 'Έως 95% έκπτωση',
        description: 'Μεγάλη έκπτωση σε customer messaging πλατφόρμα για engagement, support και marketing.',
        requirements: '≤$1M χρηματοδότηση. <2 χρόνια. <5 υπάλληλοι. Νέος πελάτης.'
      },
      43: {
        value: 'Έως 90% έκπτωση',
        description: 'CRM, marketing automation, sales και εργαλεία εξυπηρέτησης πελατών σε τιμές startup.',
        requirements: 'Seed έως Series A. Σύνδεση με partner ή επαληθεύσιμη χρηματοδότηση.'
      },
      44: {
        value: 'Έως 85% έκπτωση',
        description: 'Εκπτωτική πρόσβαση σε Slack paid plans με πλήρη συνεργασία ομάδας και integrations.',
        requirements: 'Μέσω accelerator, VC portfolio ή partner programs (π.χ. Microsoft Founders Hub).'
      },
      45: {
        value: '6 μήνες δωρεάν',
        description: 'Λογισμικό εξυπηρέτησης πελατών δωρεάν για επιλέξιμα early-stage startups.',
        requirements: 'Νέος πελάτης. Έως Series B. <50 υπάλληλοι.'
      },
      46: {
        value: '50% έκπτωση',
        description: 'Εκπτωτικό sales CRM με deal pipeline tracking, επαφές και automations.',
        requirements: 'Αρχικό στάδιο. Νέοι πελάτες Pipedrive.'
      },
      // === Design & Collaboration ===
      47: {
        value: 'Δωρεάν + εκπτώσεις',
        description: 'Πλατφόρμα σχεδίασης για υλικό marketing, παρουσιάσεις και brand assets.',
        requirements: 'Διαθέσιμο δωρεάν tier. Χωρίς επίσημο πρόγραμμα startup.'
      },
      // === Financial & Legal ===
      48: {
        value: 'Δωρεάν',
        description: 'Δωρεάν διαχείριση cap table, έκδοση μετοχών, SAFEs και αποτιμήσεις 409A για εταιρείες αρχικού σταδίου.',
        requirements: 'Χρηματοδότηση <$1M. ≤25 μέτοχοι. Δωρεάν μέχρι υπέρβαση ορίων.'
      },
      49: {
        value: '$150 έκπτωση',
        description: 'Έκπτωση στην ίδρυση Delaware C-corp με τραπεζικές υπηρεσίες, φορολογία και partner perks.',
        requirements: 'Διαθέσιμο σε 140+ χώρες. Κόστος ίδρυσης $500.'
      },
      50: {
        value: 'Partner perks',
        description: 'Εταιρική κάρτα χωρίς προσωπική εγγύηση και πρόσβαση σε αποκλειστικές προσφορές.',
        requirements: 'Με έδρα τις ΗΠΑ. Απαιτείται EIN. Ελάχιστο υπόλοιπο $50K.'
      },
      51: {
        value: 'Εκπτώσεις λογισμικού',
        description: 'Εταιρική κάρτα και διαχείριση εξόδων με πιστώσεις OpenAI και εκπτώσεις λογισμικού.',
        requirements: 'LLC/Corp/LP με έδρα τις ΗΠΑ. $75K σε τραπεζικό λογαριασμό ΗΠΑ.'
      },
      // === Other Services ===
      53: {
        value: 'Έως $10.000',
        description: 'Πιστώσεις για CRM, marketing automation και σουίτα διαχείρισης υπηρεσιών.',
        requirements: '<Series B. <30 agents. 90% έκπτωση αν ≤$4M χρηματοδότηση.'
      },
      54: {
        value: '40-90% έκπτωση',
        description: 'Έκπτωση σε Dropbox, DocSend και Dropbox Sign για διαχείριση αρχείων.',
        requirements: 'Μέσω partner προγραμμάτων. 40% έκπτωση σε Standard/Advanced.'
      },
      55: {
        value: '1 χρόνος δωρεάν',
        description: 'Δωρεάν χρόνος 40+ εφαρμογών bundle με CRM, email, project management και HR.',
        requirements: 'Νέος χρήστης Zoho. Πιστοποίηση DPIIT (Ινδία) ή partner. Περιορισμένες περιοχές.'
      },
      56: {
        value: 'Έως $9.000',
        description: 'Ένα χρόνο δωρεάν Growth plan για headless CMS και πλατφόρμα περιεχομένου.',
        requirements: '≤20 υπάλληλοι. ≤$5M χρηματοδότηση. Μέσω VC/incubator partners.'
      },
      57: {
        value: '$500+',
        description: 'Πιστώσεις για υποδομή video streaming και encoding με δυνατότητα περισσότερων μέσω partner.',
        requirements: 'Αίτηση. Investor/partner μπορεί να ξεκλειδώσει μεγαλύτερα πακέτα.'
      },
      // === Database Services (continued) ===
      58: {
        value: 'Έως $1.000.000',
        description: 'Έως $1M σε δωρεάν πιστώσεις Snowflake στο AWS για τέσσερα χρόνια μέσω του accelerator ecosystem.',
        requirements: 'Ανάπτυξη στο Snowflake. Μέσω accelerator ecosystem.'
      },
      59: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις serverless Postgres για 12 μήνες με υποστήριξη για startup workloads.',
        requirements: 'Αίτηση. Κυλιόμενη αξιολόγηση για startups.'
      },
      60: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις για managed open-source data services συμπεριλαμβανομένων Kafka, Postgres, Redis και άλλων για 12 μήνες.',
        requirements: 'Κλιμακωτά ανά στάδιο/χρηματοδότηση. Σύνδεση με partner/VC/incubator.'
      },
      61: {
        value: '6 μήνες δωρεάν',
        description: 'Δωρεάν χρήση Redis cloud για 6 μήνες για επιλέξιμα startups.',
        requirements: 'Επιλέξιμα startups. Αίτηση για πρόσβαση.'
      },
      62: {
        value: 'Δωρεάν + πιστώσεις',
        description: 'Δωρεάν Standard tier συν Pro support με πιστώσεις χρήσης και εκπτώσεις για vector database.',
        requirements: '<100 υπάλληλοι. Series A ή νωρίτερα.'
      },
      63: {
        value: '$400',
        description: '$400 σε πιστώσεις συν δωρεάν χρήση σε βασικά tiers για distributed SQL database.',
        requirements: 'Εγγραφή. Δείτε τη σελίδα τιμολόγησης για λεπτομέρειες.'
      },
      64: {
        value: 'Πιστώσεις + υποστήριξη',
        description: 'Πιστώσεις, τεχνική βοήθεια και πρόσβαση στην κοινότητα για real-time data streaming με Apache Kafka.',
        requirements: 'Αίτηση. Διαθέσιμο και AI Accelerator track.'
      },
      // === Analytics & Monitoring (continued) ===
      65: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις Grafana Cloud για 12 μήνες που καλύπτουν logs, metrics, traces, profiling και synthetics.',
        requirements: 'Επιλέξιμα startups. Αίτηση για το πρόγραμμα.'
      },
      66: {
        value: '$50.000',
        description: '1 δισ. events και Enterprise πρόσβαση για 12 μήνες για feature flags, experimentation και analytics.',
        requirements: 'Ίδρυση <5 χρόνια. <$50M χρηματοδότηση.'
      },
      // === Developer Tools (continued) ===
      67: {
        value: '1 χρόνος δωρεάν',
        description: 'GitLab Ultimate δωρεάν για 1 χρόνο (έως 20 θέσεις) για seed-stage startups με εκπτώσεις τον 2ο χρόνο.',
        requirements: 'Seed: έως $5M χρηματοδότηση. Series A/B με εκπτωτική τιμολόγηση.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 πίστωση για 12 μήνες στο Team plan για εργαλεία PR και code review workflow.',
        requirements: 'Αίτηση μέσω email με στοιχεία σταδίου εταιρείας.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 σε πιστώσεις Temporal Cloud για πλατφόρμα ενορχήστρωσης durable workflows.',
        requirements: 'Χρηματοδοτημένα startups. ≤$30M χρηματοδότηση.'
      },
      // === AI & Machine Learning (continued) ===
      70: {
        value: 'Έως 1.000 ώρες H100',
        description: 'Έως 1.000 δωρεάν ώρες H100 compute, 1M δωρεάν serverless GPU requests, συν multi-node tracks.',
        requirements: 'Αίτηση. Πιστώσεις προσαρμοσμένες στους στόχους/use case.'
      },
      71: {
        value: 'Πιστώσεις + εκπτώσεις',
        description: 'GPU cloud πιστώσεις, εκπτώσεις compute και υποστήριξη για AI startups μέσω cohort-based accelerator.',
        requirements: 'Accelerator cohort-based. Αίτηση για συμμετοχή.'
      },
      72: {
        value: 'Έως $1.000.000',
        description: 'Έως $1M σε πιστώσεις AWS για επιλεγμένα startups μέσω 8-εβδομάδου generative AI accelerator.',
        requirements: 'Ανταγωνιστική αίτηση. Ξεχωριστό από το AWS Activate.'
      },
      // === Εργαλεία Ανάπτυξης (συνέχεια) ===
      73: {
        value: '6 μήνες δωρεάν',
        description: '6 μήνες δωρεάν 1Password Business για διαχείριση κωδικών, ασφαλή θησαυροφυλάκια και κοινή χρήση διαπιστευτηρίων ομάδας.',
        requirements: 'Μόνο νέοι λογαριασμοί. Μέσω partner προγραμμάτων (Founder Club, Ramp).'
      },
      74: {
        value: 'Έως $2.000',
        description: 'Πιστώσεις για no-code πλατφόρμα βάσης δεδομένων και διαχείρισης έργων με 50+ έτοιμα πρότυπα.',
        requirements: 'Αρχικό στάδιο. <50 υπάλληλοι. Νέος σε πιστώσεις Airtable. Έως $2K μέσω partner.'
      },
      // === Οικονομικά & Νομικά (συνέχεια) ===
      75: {
        value: 'Πάνω από $4.000',
        description: '40% έκπτωση σε Performance plan τον 1ο χρόνο, 20% τον 2ο, με προσωπικό onboarding για διαχείριση συνδρομών.',
        requirements: 'Partner accelerator/VC δίκτυο. Νέος πελάτης. <$5M χρηματοδότηση.'
      },
      // === Επικοινωνία & Υποστήριξη (συνέχεια) ===
      76: {
        value: 'Έως $7.200',
        description: '6 μήνες δωρεάν Growth plan (έως 15 χρήστες) με βοήθεια onboarding και AI πιστώσεις για επικοινωνία πελατών.',
        requirements: 'Νέος πελάτης. Έως $10M χρηματοδότηση. Απόδειξη χρηματοδότησης ή accelerator.'
      },
      77: {
        value: '6 μήνες δωρεάν',
        description: '6 μήνες δωρεάν πρόσβαση σε κοινόχρηστα εισερχόμενα, βάση γνώσεων, live chat και διαχείριση πελατών.',
        requirements: 'Νέος πελάτης. <$1M ARR. Tech startup <2 χρόνια. Bootstrappers ευπρόσδεκτοι.'
      },
      78: {
        value: 'Έως $12.025',
        description: '50% έκπτωση σε Pro Suite με έως 30 δωρεάν άδειες για 1 χρόνο, συν AI/GTM καθοδήγηση ειδικών.',
        requirements: 'VC-χρηματοδοτούμενο. Τελευταίος γύρος <$3M. <30 χρήστες. Νέος πελάτης. ΗΠΑ/Καναδάς/EMEA.'
      },
      // === Υπηρεσίες Βάσεων Δεδομένων (συνέχεια) ===
      79: {
        value: 'Έως $16.000',
        description: 'Έως $16K σε πιστώσεις AuraDB με καθοδήγηση ειδικού graph engineer, co-marketing και πρόσβαση κοινότητας.',
        requirements: 'Series B ή νωρίτερα. ≤50 υπάλληλοι. <$3M έσοδα. Εταιρεία προϊόντος.'
      }
    },
    fr: {
      // === Infrastructure Cloud ===
      1: {
        value: 'Jusqu\'à $350 000',
        description: 'Jusqu\'à $350K en crédits cloud sur deux ans, plus accès à Firebase et support technique pour les startups éligibles.',
        requirements: 'Seed à Series A. Jusqu\'à $350K pour les startups orientées IA.'
      },
      2: {
        value: 'Jusqu\'à $250 000',
        description: 'Crédits couvrant Workers, Pages, stockage R2, base de données D1 pour jusqu\'à 3 domaines.',
        requirements: 'Levée de $50K à $5M. Affiliation à un accelerator/partenaire. Produit logiciel requis.'
      },
      3: {
        value: 'Jusqu\'à $150 000',
        description: 'Crédits Azure plus GitHub Enterprise (20 postes), Microsoft 365, Visual Studio et crédits OpenAI.',
        requirements: 'Tous les stades bienvenus. Société privée. Aucune exigence de financement pour le niveau de base.'
      },
      4: {
        value: 'Jusqu\'à $120 000',
        description: 'Crédits cloud pour plus de 130 services IBM Cloud avec accès aux API Watson AI et support technique.',
        requirements: 'Stade initial, société privée. Développement sur IBM Cloud.'
      },
      5: {
        value: 'Jusqu\'à $120 000',
        description: 'Crédits cloud par paliers ($1K Launcher, $20K Gold, jusqu\'à $100K Diamond) pour le calcul, le stockage, l\'IA et plus.',
        requirements: 'Proposition d\'utilisation cloud requise. Crédits plafonnés à $120K sur la durée.'
      },
      6: {
        value: 'Jusqu\'à $120 000',
        description: 'Crédits cloud pour VMs Linode, GPUs, stockage avec conseil en architecture. Remises continues en années 2–3.',
        requirements: 'Jusqu\'à Series B. Nouveau chez Akamai. Candidature en ligne simple.'
      },
      7: {
        value: 'Jusqu\'à $100 000',
        description: 'Crédits couvrant EC2, S3, Lambda, RDS, DynamoDB et la plupart des services AWS avec support technique.',
        requirements: 'Pré-Series B. Fondée il y a moins de 10 ans. $1K en libre-service ou jusqu\'à $100K via un partenaire.'
      },
      8: {
        value: 'Jusqu\'à $100 000',
        description: 'Crédits d\'infrastructure pour Droplets, Kubernetes, bases de données gérées et stockage objet.',
        requirements: 'Series A ou moins. ≤$10M levés. Adresse e-mail professionnelle requise.'
      },
      9: {
        value: 'Jusqu\'à €100 000',
        description: 'Crédits d\'infrastructure cloud européenne avec 6 heures de support ingénierie dédié.',
        requirements: 'Stade initial (START : €10K) ou Series A+ (SCALE : jusqu\'à €100K).'
      },
      10: {
        value: 'Jusqu\'à $100 000',
        description: 'Bons de crédit cloud plus 40% de remise sur les achats de VM la première année, avec formation technique et support marketing.',
        requirements: 'Startups autofinancées et soutenues par des VC. Crédits plus élevés via des VC partenaires.'
      },
      11: {
        value: 'Jusqu\'à €36 000',
        description: 'Crédits cloud européens avec jusqu\'à 80% de couverture d\'utilisation pour les scale-ups et jusqu\'à 5 ans d\'avantages pour les premiers inscrits.',
        requirements: 'MVP à Series A+. Crédits par palier (€1K initial, €3,6K seed, €36K croissance).'
      },
      12: {
        value: '$500 + 70% de réduction',
        description: '$500 de crédits OCI initiaux plus 70% de réduction sur les services Oracle Cloud pendant deux ans, avec mentorat et aide à la migration.',
        requirements: 'Tout stade dans le monde (B2B ou B2C). Aucune prise de participation.'
      },
      13: {
        value: 'Variable selon le partenaire',
        description: 'Crédits pour plateforme cloud frontend incluant la mise à l\'échelle automatique et les fonctions edge.',
        requirements: 'Seed à Series A. Via un partenaire VC/accelerator.'
      },
      // === IA & Machine Learning ===
      14: {
        value: '$25 000',
        description: 'Crédits API Claude avec limites de débit prioritaires et accès à des événements exclusifs pour fondateurs.',
        requirements: 'Stade initial. Soutenu par un VC partenaire.'
      },
      15: {
        value: '$5 000',
        description: 'Crédits API pour la recherche et la récupération d\'informations alimentées par l\'IA.',
        requirements: 'Via des programmes partenaires. Contactez pour plus de détails.'
      },
      16: {
        value: '~$4 000+',
        description: '33 millions de caractères d\'accès Scale-tier pour la synthèse vocale et le clonage de voix sur 12 mois.',
        requirements: '<25 employés. Produit monétisé. Adresse e-mail professionnelle.'
      },
      17: {
        value: 'Jusqu\'à $2 500',
        description: 'Crédits pour GPT-4, GPT-4o, DALL-E et d\'autres modèles via des programmes partenaires.',
        requirements: 'Via VC, Microsoft for Startups ou programmes partenaires.'
      },
      18: {
        value: 'Gratuit + réductions',
        description: 'Crédits cloud GPU, formations Deep Learning Institute, tarifs matériel préférentiels, réseau VC et co-marketing.',
        requirements: 'Startups orientées IA à tout stade. Inscription gratuite.'
      },
      19: {
        value: '~25% de réduction',
        description: 'Tarifs API réduits pour les services NLP et de grands modèles de langage avec accompagnement à l\'implémentation.',
        requirements: 'Startups en stade initial utilisant le NLP. Candidature directe ou via des accelerators partenaires.'
      },
      // === Analytique & Monitoring ===
      20: {
        value: 'Jusqu\'à $100 000',
        description: 'Plateforme d\'observabilité complète gratuite pendant 1 an : monitoring d\'infrastructure, APM, logs et sécurité sans limitation de fonctionnalités.',
        requirements: 'Series A ou avant. Nouveau chez Datadog. Recommandation par un VC/accelerator partenaire.'
      },
      21: {
        value: '$50 000+',
        description: 'Un an gratuit sur le plan Growth avec jusqu\'à 1,2 milliard d\'événements, expérimentation, session replay et tarifs réduits à vie.',
        requirements: 'Nouveau client. <$10M levés. <20 employés, ou affilié à un partenaire.'
      },
      22: {
        value: '$50 000',
        description: 'Un an gratuit sur le plan Growth avec analytique produit et session replay pour jusqu\'à 500K sessions.',
        requirements: '<5 ans d\'existence. ≤$8M de financement. Implémentation sous 90 jours.'
      },
      23: {
        value: '$50 000',
        description: 'Analytique tout-en-un, session replay, feature flags, tests A/B et sondages.',
        requirements: '<2 ans d\'existence. <$5M levés. Approbation automatique.'
      },
      24: {
        value: '$25 000',
        description: 'Accès complet au Team Plan pour la plateforme de données client connectant plus de 450 applications.',
        requirements: '<24 mois d\'existence. <$5M de financement. Nouveau chez Segment.'
      },
      25: {
        value: 'Jusqu\'à $5 000',
        description: 'Crédits pour le suivi d\'erreurs, le reporting de crashs et le monitoring de performance avec support prioritaire.',
        requirements: '<2 ans d\'existence. <$5M levés. Nouveau client payant Sentry.'
      },
      // === Outils de développement ===
      26: {
        value: 'Jusqu\'à $60 000',
        description: 'Un an gratuit plus 25% de réduction la deuxième année pour créer des outils internes et des tableaux de bord.',
        requirements: '≤Series A. <$10M levés. Fondée il y a moins de 10 ans. Nouveaux clients.'
      },
      27: {
        value: 'Jusqu\'à $25 000',
        description: '20 postes GitHub Enterprise gratuits pendant 1 an avec CI/CD avancé, fonctionnalités de sécurité et accès à des experts techniques.',
        requirements: '≤Series B. Nouveau chez GitHub Enterprise. Via un VC/accelerator partenaire ou en direct.'
      },
      28: {
        value: '$10 000',
        description: 'Crédits pour la plateforme de recherche et de découverte permettant de créer des expériences de recherche rapides et pertinentes.',
        requirements: '<3 ans d\'existence. <$5M de financement en fonds propres. Nouveau chez Algolia.'
      },
      29: {
        value: 'Jusqu\'à $1 000',
        description: '6 mois gratuits sur le plan Business avec Notion AI pour la collaboration d\'équipe et la documentation.',
        requirements: '<100 employés. Non abonné payant à Notion. Adresse e-mail professionnelle.'
      },
      30: {
        value: 'Jusqu\'à $1 500',
        description: 'Crédits pour le tableau blanc collaboratif et l\'espace de travail visuel. Jusqu\'à $1 500 via des recommandations partenaires.',
        requirements: 'Jusqu\'à Series A. <7 ans d\'existence. <$10M levés. <30 employés.'
      },
      31: {
        value: '$1 000',
        description: 'Crédits pour la plateforme de design collaboratif et de prototypage d\'interfaces.',
        requirements: 'Startups en stade initial. 50% de réduction pendant 6 mois.'
      },
      32: {
        value: '50% de réduction',
        description: 'Licences à moitié prix sur jusqu\'à 10 postes pour la suite complète d\'IDE JetBrains et les outils d\'équipe comme YouTrack.',
        requirements: '<5 ans d\'existence. <100 employés. Renouvelable annuellement jusqu\'à 5 ans.'
      },
      33: {
        value: '1 an gratuit',
        description: 'Okta Identity Cloud gratuit pour jusqu\'à 25 utilisateurs et Auth0 pour jusqu\'à 25 000 utilisateurs externes pendant un an.',
        requirements: '≤25 employés. Nouveau client. Tarifs standards après la 1ère année.'
      },
      34: {
        value: 'Jusqu\'à 6 mois gratuits',
        description: 'Outil moderne de suivi des tickets et de gestion de projet conçu pour les équipes logicielles.',
        requirements: '<50 employés. Affiliation à un partenaire requise.'
      },
      35: {
        value: 'Gratuit / réduit',
        description: 'Accès gratuit ou à prix réduit à Jira, Confluence et Trello pour la gestion de projet.',
        requirements: '≤$10M de financement. Financé par VC ou accelerator partenaire. Nouveau client.'
      },
      // === Services de base de données ===
      36: {
        value: 'Jusqu\'à $20 000',
        description: 'Crédits pour la base de données cloud Atlas avec support technique et accès à MongoDB University.',
        requirements: 'Series A ou avant. Produit basé sur un logiciel.'
      },
      37: {
        value: '$12 750',
        description: 'Crédits Capella, journées de consulting et certification professionnelle pour base de données NoSQL.',
        requirements: 'Nouveau client Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Alternative open source à Firebase avec base de données Postgres, authentification et stockage.',
        requirements: 'Via le programme AWS Activate.'
      },
      39: {
        value: 'Variable',
        description: 'Crédits pour la plateforme MySQL serverless avec branching et modifications de schéma sans interruption.',
        requirements: 'Contactez pour les détails d\'éligibilité.'
      },
      // === Communication & Support ===
      40: {
        value: '$500',
        description: 'Crédits pour les API voix, vidéo, SMS et messagerie pour intégrer des fonctionnalités de communication.',
        requirements: 'Compte Twilio/SendGrid/Segment requis.'
      },
      41: {
        value: '$500',
        description: 'Crédits pour les API d\'e-mails transactionnels et marketing avec support de délivrabilité.',
        requirements: 'Stade initial. Souvent inclus via AWS Activate ou les packs d\'avantages accelerator.'
      },
      42: {
        value: 'Jusqu\'à 95% de réduction',
        description: 'Forte réduction sur la plateforme de messagerie client pour l\'engagement, le support et le marketing.',
        requirements: '≤$1M de financement. <2 ans d\'existence. <5 employés. Nouveau client.'
      },
      43: {
        value: 'Jusqu\'à 90% de réduction',
        description: 'CRM, automatisation marketing, outils de vente et de service client à tarifs startup.',
        requirements: 'Seed à Series A. Affiliation à un partenaire ou financement vérifiable.'
      },
      44: {
        value: 'Jusqu\'à 85% de réduction',
        description: 'Accès à prix réduit aux plans payants Slack avec collaboration d\'équipe complète et intégrations.',
        requirements: 'Via un accelerator, un portefeuille VC ou des programmes partenaires (ex. Microsoft Founders Hub).'
      },
      45: {
        value: '6 mois gratuits',
        description: 'Logiciel de service client et help desk gratuit pour les startups éligibles en stade initial.',
        requirements: 'Nouveau client. Jusqu\'à Series B. <50 employés.'
      },
      46: {
        value: '50% de réduction',
        description: 'CRM de vente à prix réduit avec suivi de pipeline, contacts et automatisations.',
        requirements: 'Stade initial. Nouveaux clients Pipedrive.'
      },
      // === Design & Collaboration ===
      47: {
        value: 'Gratuit + réductions',
        description: 'Plateforme de design pour créer des supports marketing, des présentations et des éléments de marque.',
        requirements: 'Offre gratuite disponible. Pas de programme startup officiel.'
      },
      // === Finance & Juridique ===
      48: {
        value: 'Gratuit',
        description: 'Gestion gratuite de la table de capitalisation, émission d\'actions, SAFEs et valorisations 409A pour les entreprises en stade initial.',
        requirements: 'Levée <$1M. ≤25 actionnaires. Gratuit jusqu\'au dépassement des seuils.'
      },
      49: {
        value: '$150 de réduction',
        description: 'Réduction sur l\'incorporation en Delaware C-corp avec services bancaires, fiscaux et avantages partenaires.',
        requirements: 'Disponible dans plus de 140 pays. Frais d\'incorporation de $500.'
      },
      50: {
        value: 'Avantages partenaires',
        description: 'Carte d\'entreprise sans garantie personnelle et accès à des offres partenaires exclusives.',
        requirements: 'Basé aux États-Unis. EIN requis. Solde minimum de $50K.'
      },
      51: {
        value: 'Réductions logiciels',
        description: 'Carte d\'entreprise et gestion des dépenses avec crédits OpenAI et réductions sur les logiciels.',
        requirements: 'LLC/Corp/LP basée aux États-Unis. $75K sur un compte bancaire professionnel américain.'
      },
      // === Autres services ===
      53: {
        value: 'Jusqu\'à $10 000',
        description: 'Crédits pour la suite CRM, automatisation marketing et gestion de services.',
        requirements: '<Series B. <30 agents. 90% de réduction si ≤$4M levés.'
      },
      54: {
        value: '40–90% de réduction',
        description: 'Accès à prix réduit à Dropbox, DocSend et Dropbox Sign pour la gestion de fichiers.',
        requirements: 'Via des programmes partenaires. 40% de réduction sur Standard/Advanced.'
      },
      55: {
        value: '1 an gratuit',
        description: 'Un an gratuit d\'accès à plus de 40 applications incluant CRM, e-mail, gestion de projet et RH.',
        requirements: 'Nouvel utilisateur Zoho. Certificat DPIIT (Inde) ou partenaire. Régions limitées.'
      },
      56: {
        value: 'Jusqu\'à $9 000',
        description: 'Un an gratuit sur le plan Growth pour le CMS headless et la plateforme de contenu.',
        requirements: '≤20 employés. ≤$5M de financement. Via des partenaires VC/incubateur.'
      },
      57: {
        value: '$500+',
        description: 'Crédits pour l\'infrastructure de streaming et d\'encodage vidéo, avec possibilité d\'obtenir plus via des connexions partenaires.',
        requirements: 'Postulez. Un investisseur/partenaire peut débloquer des forfaits plus importants.'
      },
      // === Services de base de données (suite) ===
      58: {
        value: 'Jusqu\'à $1 000 000',
        description: 'Jusqu\'à $1M en crédits Snowflake gratuits sur AWS sur quatre ans via l\'écosystème d\'accelerators startup.',
        requirements: 'Développement sur Snowflake. Via l\'écosystème d\'accelerators.'
      },
      59: {
        value: 'Jusqu\'à $100 000',
        description: 'Crédits Postgres serverless sur 12 mois avec support adapté aux charges de travail startup.',
        requirements: 'Postulez. Évaluation continue pour les startups.'
      },
      60: {
        value: 'Jusqu\'à $100 000',
        description: 'Crédits pour les services de données open source gérés incluant Kafka, Postgres, Redis et plus sur 12 mois.',
        requirements: 'Par paliers selon le stade/financement. Affiliation à un partenaire/VC/incubateur courante.'
      },
      61: {
        value: '6 mois gratuits',
        description: 'Utilisation gratuite de Redis cloud pendant 6 mois pour les startups éligibles.',
        requirements: 'Startups éligibles. Postulez pour y accéder.'
      },
      62: {
        value: 'Gratuit + crédits',
        description: 'Niveau Standard gratuit plus support Pro avec crédits d\'utilisation et réductions pour la base de données vectorielle.',
        requirements: '<100 employés. Series A ou avant.'
      },
      63: {
        value: '$400',
        description: '$400 de crédits plus allocation gratuite continue sur les niveaux de base pour la base de données SQL distribuée.',
        requirements: 'Inscrivez-vous. Consultez la page tarifaire pour les détails.'
      },
      64: {
        value: 'Crédits + support',
        description: 'Crédits, aide technique et accès communautaire pour le streaming de données en temps réel avec Apache Kafka.',
        requirements: 'Postulez. Programme AI Accelerator également disponible.'
      },
      // === Analytique & Monitoring (suite) ===
      65: {
        value: 'Jusqu\'à $100 000',
        description: 'Crédits Grafana Cloud pendant 12 mois couvrant les logs, métriques, traces, profiling et tests synthétiques.',
        requirements: 'Startups éligibles. Postulez au programme.'
      },
      66: {
        value: '$50 000',
        description: '1 milliard d\'événements et accès Enterprise pendant 12 mois pour les feature flags, l\'expérimentation et l\'analytique.',
        requirements: 'Fondée il y a moins de 5 ans. <$50M de financement.'
      },
      // === Outils de développement (suite) ===
      67: {
        value: '1 an gratuit',
        description: 'GitLab Ultimate gratuit pendant 1 an (jusqu\'à 20 postes) pour les startups en phase seed avec réductions la 2e année.',
        requirements: 'Seed : jusqu\'à $5M de financement. Series A/B avec tarifs réduits.'
      },
      68: {
        value: '$1 500',
        description: '$1 500 de crédit valable 12 mois sur le plan Team pour les outils de workflow PR et revue de code.',
        requirements: 'Postulez par e-mail avec les détails sur le stade de l\'entreprise.'
      },
      69: {
        value: '$6 000',
        description: '$6 000 de crédits Temporal Cloud pour la plateforme d\'orchestration de workflows durables.',
        requirements: 'Startups financées. ≤$30M levés.'
      },
      // === IA & Machine Learning (suite) ===
      70: {
        value: 'Jusqu\'à 1 000 heures H100',
        description: 'Jusqu\'à 1 000 heures de calcul H100 gratuites, 1M de requêtes GPU serverless gratuites, plus des programmes multi-nœuds.',
        requirements: 'Postulez. Crédits adaptés aux objectifs et cas d\'usage.'
      },
      71: {
        value: 'Crédits + réductions',
        description: 'Crédits cloud GPU, réductions sur le calcul et support pour les startups IA via un accelerator par cohortes.',
        requirements: 'Accelerator par cohortes. Postulez pour l\'admission.'
      },
      72: {
        value: 'Jusqu\'à $1 000 000',
        description: 'Jusqu\'à $1M en crédits AWS pour des startups sélectionnées via un programme accelerator d\'IA générative de 8 semaines.',
        requirements: 'Candidature compétitive. Programme distinct d\'AWS Activate.'
      },
      // === Outils de développement (suite) ===
      73: {
        value: '6 mois gratuits',
        description: '6 mois gratuits de 1Password Business pour la gestion des mots de passe, les coffres-forts sécurisés et le partage d\'identifiants d\'équipe.',
        requirements: 'Nouveaux comptes uniquement. Via des programmes partenaires (Founder Club, Ramp).'
      },
      74: {
        value: 'Jusqu\'à $2 000',
        description: 'Crédits pour la plateforme no-code de base de données et gestion de projet avec plus de 50 modèles prêts à l\'emploi.',
        requirements: 'Stade initial. <50 employés. Nouveau chez Airtable. Jusqu\'à $2K via des programmes partenaires.'
      },
      // === Finance & Juridique (suite) ===
      75: {
        value: 'Plus de $4 000',
        description: '40% de réduction sur le plan Performance la 1ère année, 20% la 2e année, avec onboarding personnalisé pour la facturation d\'abonnements.',
        requirements: 'Réseau accelerator/VC partenaire. Nouveau client. Levée <$5M.'
      },
      // === Communication & Support (suite) ===
      76: {
        value: 'Jusqu\'à $7 200',
        description: '6 mois gratuits sur le plan Growth (jusqu\'à 15 utilisateurs) avec aide à l\'onboarding et crédits IA pour les communications client.',
        requirements: 'Nouveau client. Levée jusqu\'à $10M. Justificatif de financement ou preuve d\'accelerator requis.'
      },
      77: {
        value: '6 mois gratuits',
        description: '6 mois d\'accès gratuit aux boîtes de réception partagées, base de connaissances, chat en direct, messagerie in-app et gestion client.',
        requirements: 'Nouveau client. <$1M ARR. Startup tech de moins de 2 ans. Bootstrappers bienvenus.'
      },
      78: {
        value: 'Jusqu\'à $12 025',
        description: '50% de réduction sur Pro Suite avec jusqu\'à 30 licences gratuites pendant 1 an, plus accompagnement par des experts IA/GTM et accès communautaire.',
        requirements: 'Financé par VC. Dernière levée <$3M. <30 utilisateurs. Nouveau client. États-Unis/Canada/EMEA.'
      },
      // === Services de base de données (suite) ===
      79: {
        value: 'Jusqu\'à $16 000',
        description: 'Jusqu\'à $16K en crédits AuraDB avec accompagnement par un expert graph engineer, co-marketing et accès communautaire.',
        requirements: 'Series B ou avant. ≤50 employés. <$3M de revenus. Société produit (pas agences).'
      }
    }
  };

  // URL param ?lang=xx overrides localStorage
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let currentLang = (urlLang && UI[urlLang]) ? urlLang : (localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG);
  if (urlLang && UI[urlLang]) localStorage.setItem(STORAGE_KEY, urlLang);

  function getLang() { return currentLang; }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }

  function ui(key) {
    return UI[currentLang]?.[key] ?? UI.en[key];
  }

  function categoryName(catId) {
    return CATEGORIES_I18N[currentLang]?.[catId] ?? CATEGORIES_I18N.en[catId];
  }

  function perkField(perkId, field) {
    if (currentLang === 'en') return null;
    return PERKS_I18N[currentLang]?.[perkId]?.[field] ?? null;
  }

  return { getLang, setLang, ui, categoryName, perkField, DEFAULT_LANG };
})();
