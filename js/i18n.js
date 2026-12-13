const I18N = (() => {
  'use strict';

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'preferred-lang';

  const LANGUAGES = [
    { code: 'en', flag: '🇬🇧', label: 'English' },
    { code: 'de', flag: '🇩🇪', label: 'Deutsch' },
    { code: 'fr', flag: '🇫🇷', label: 'Français' },
    { code: 'es', flag: '🇪🇸', label: 'Español' },
    { code: 'it', flag: '🇮🇹', label: 'Italiano' },
    { code: 'pt', flag: '🇵🇹', label: 'Português' },
    { code: 'nl', flag: '🇳🇱', label: 'Nederlands' },
    { code: 'da', flag: '🇩🇰', label: 'Dansk' },
    { code: 'sv', flag: '🇸🇪', label: 'Svenska' },
    { code: 'fi', flag: '🇫🇮', label: 'Suomi' },
    { code: 'no', flag: '🇳🇴', label: 'Norsk' },
    { code: 'el', flag: '🇬🇷', label: 'Ελληνικά' }
  ];

  const UI = {
    en: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Every startup perk program in one place. Over <strong>$1.5M+</strong> in potential credits across <strong>68 programs</strong>.',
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
      siteSubtitle: 'Κάθε πρόγραμμα παροχών για startups σε ένα μέρος. Πάνω από <strong>$1.5M+</strong> σε πιθανές πιστώσεις σε <strong>68 προγράμματα</strong>.',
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
      siteSubtitle: 'Alle Startup-Förderprogramme an einem Ort. Über <strong>$1,5M+</strong> an potenziellen Credits in <strong>68 Programmen</strong>.',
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
      siteSubtitle: 'Tous les programmes d\'avantages startup en un seul endroit. Plus de <strong>1,5 M$+</strong> en crédits potentiels répartis sur <strong>68 programmes</strong>.',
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
    },
    es: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Todos los programas de beneficios para startups en un solo lugar. Más de <strong>$1.5M+</strong> en créditos potenciales en <strong>68 programas</strong>.',
      printMeta: 'startupcredits.dev &middot; Actualizado febrero 2026',
      searchPlaceholder: 'Buscar programas...',
      searchAriaLabel: 'Buscar programas para startups',
      downloadAriaLabel: 'Descargar como PDF',
      downloadText: 'Descargar PDF',
      resultsCount: (n) => `${n} programa${n !== 1 ? 's' : ''}`,
      filterAll: 'Todos',
      emptyState: 'No se encontraron programas.',
      clearFilters: 'Limpiar filtros',
      footerUpdated: 'Última actualización: febrero 2026',
      footerSource: 'Datos obtenidos de las páginas oficiales de los programas. Verifique siempre la elegibilidad directamente con cada proveedor.',
      footerPrint: 'Visite el sitio web para enlaces de solicitud directos y las últimas actualizaciones.',
      footerCopyright: 'Hecho con ❤️ por <strong>John Nousis</strong>, cofundador de <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: '¿Quieres contribuir?',
      applyBtn: 'Solicitar',
      dealCredits: 'Créditos gratuitos',
      dealFree: 'Meses gratuitos',
      dealDiscount: 'Descuento',
      switchLang: 'English'
    },
    it: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Tutti i programmi di vantaggi per startup in un unico posto. Oltre <strong>$1.5M+</strong> in crediti potenziali su <strong>68 programmi</strong>.',
      printMeta: 'startupcredits.dev &middot; Aggiornato febbraio 2026',
      searchPlaceholder: 'Cerca programmi...',
      searchAriaLabel: 'Cerca programmi per startup',
      downloadAriaLabel: 'Scarica come PDF',
      downloadText: 'Scarica PDF',
      resultsCount: (n) => `${n} programm${n !== 1 ? 'i' : 'a'}`,
      filterAll: 'Tutti',
      emptyState: 'Nessun programma trovato.',
      clearFilters: 'Cancella filtri',
      footerUpdated: 'Ultimo aggiornamento: febbraio 2026',
      footerSource: 'Dati provenienti dalle pagine ufficiali dei programmi. Verificare sempre l\'idoneità direttamente con ciascun fornitore.',
      footerPrint: 'Visita il sito web per i link di candidatura diretti e gli ultimi aggiornamenti.',
      footerCopyright: 'Creato con ❤️ da <strong>John Nousis</strong>, cofondatore di <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Vuoi contribuire?',
      applyBtn: 'Candidati',
      dealCredits: 'Crediti gratuiti',
      dealFree: 'Mesi gratuiti',
      dealDiscount: 'Sconto',
      switchLang: 'English'
    },
    pt: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Todos os programas de benefícios para startups num só lugar. Mais de <strong>$1.5M+</strong> em créditos potenciais em <strong>68 programas</strong>.',
      printMeta: 'startupcredits.dev &middot; Atualizado fevereiro 2026',
      searchPlaceholder: 'Pesquisar programas...',
      searchAriaLabel: 'Pesquisar programas para startups',
      downloadAriaLabel: 'Transferir como PDF',
      downloadText: 'Transferir PDF',
      resultsCount: (n) => `${n} programa${n !== 1 ? 's' : ''}`,
      filterAll: 'Todos',
      emptyState: 'Nenhum programa encontrado.',
      clearFilters: 'Limpar filtros',
      footerUpdated: 'Última atualização: fevereiro 2026',
      footerSource: 'Dados obtidos das páginas oficiais dos programas. Verifique sempre a elegibilidade diretamente com cada fornecedor.',
      footerPrint: 'Visite o website para ligações de candidatura diretas e as últimas atualizações.',
      footerCopyright: 'Criado com ❤️ por <strong>John Nousis</strong>, cofundador da <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Quer contribuir?',
      applyBtn: 'Candidatar',
      dealCredits: 'Créditos gratuitos',
      dealFree: 'Meses gratuitos',
      dealDiscount: 'Desconto',
      switchLang: 'English'
    },
    nl: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Alle startup-voordelenprogramma\'s op één plek. Meer dan <strong>$1.5M+</strong> aan potentiële credits verdeeld over <strong>68 programma\'s</strong>.',
      printMeta: 'startupcredits.dev &middot; Bijgewerkt februari 2026',
      searchPlaceholder: 'Programma\'s zoeken...',
      searchAriaLabel: 'Zoek startup-voordelenprogramma\'s',
      downloadAriaLabel: 'Downloaden als PDF',
      downloadText: 'PDF downloaden',
      resultsCount: (n) => `${n} programma${n !== 1 ? '\'s' : ''}`,
      filterAll: 'Alle',
      emptyState: 'Geen programma\'s gevonden.',
      clearFilters: 'Filters wissen',
      footerUpdated: 'Laatst bijgewerkt: februari 2026',
      footerSource: 'Gegevens afkomstig van officiële programmapagina\'s. Controleer de geschiktheid altijd rechtstreeks bij elke aanbieder.',
      footerPrint: 'Bezoek de website voor directe aanmeldlinks en de laatste updates.',
      footerCopyright: 'Gemaakt met ❤️ door <strong>John Nousis</strong>, medeoprichter van <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Wil je bijdragen?',
      applyBtn: 'Aanmelden',
      dealCredits: 'Gratis credits',
      dealFree: 'Gratis maanden',
      dealDiscount: 'Korting',
      switchLang: 'English'
    },
    da: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Alle startup-fordelsprogrammer samlet ét sted. Over <strong>$1.5M+</strong> i potentielle kreditter fordelt på <strong>68 programmer</strong>.',
      printMeta: 'startupcredits.dev &middot; Opdateret februar 2026',
      searchPlaceholder: 'Søg programmer...',
      searchAriaLabel: 'Søg efter startup-fordelsprogrammer',
      downloadAriaLabel: 'Download som PDF',
      downloadText: 'Download PDF',
      resultsCount: (n) => `${n} program${n !== 1 ? 'mer' : ''}`,
      filterAll: 'Alle',
      emptyState: 'Ingen programmer fundet.',
      clearFilters: 'Ryd filtre',
      footerUpdated: 'Sidst opdateret: februar 2026',
      footerSource: 'Data hentet fra officielle programsider. Bekræft altid berettigelse direkte hos den enkelte udbyder.',
      footerPrint: 'Besøg hjemmesiden for direkte ansøgningslinks og de seneste opdateringer.',
      footerCopyright: 'Lavet med ❤️ af <strong>John Nousis</strong>, medstifter af <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Vil du bidrage?',
      applyBtn: 'Ansøg',
      dealCredits: 'Gratis kreditter',
      dealFree: 'Gratis måneder',
      dealDiscount: 'Rabat',
      switchLang: 'English'
    },
    sv: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Alla förmånsprogram för startups på ett ställe. Över <strong>$1.5M+</strong> i potentiella krediter fördelat på <strong>68 program</strong>.',
      printMeta: 'startupcredits.dev &middot; Uppdaterad februari 2026',
      searchPlaceholder: 'Sök program...',
      searchAriaLabel: 'Sök efter förmånsprogram för startups',
      downloadAriaLabel: 'Ladda ner som PDF',
      downloadText: 'Ladda ner PDF',
      resultsCount: (n) => `${n} program`,
      filterAll: 'Alla',
      emptyState: 'Inga program hittades.',
      clearFilters: 'Rensa filter',
      footerUpdated: 'Senast uppdaterad: februari 2026',
      footerSource: 'Data hämtad från officiella programsidor. Kontrollera alltid behörighet direkt hos respektive leverantör.',
      footerPrint: 'Besök webbplatsen för direktlänkar till ansökningar och de senaste uppdateringarna.',
      footerCopyright: 'Skapad med ❤️ av <strong>John Nousis</strong>, medgrundare av <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Vill du bidra?',
      applyBtn: 'Ansök',
      dealCredits: 'Gratis krediter',
      dealFree: 'Gratis månader',
      dealDiscount: 'Rabatt',
      switchLang: 'English'
    },
    fi: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Kaikki startup-etuohjelmat yhdessä paikassa. Yli <strong>$1.5M+</strong> potentiaalisia krediittejä <strong>68 ohjelmassa</strong>.',
      printMeta: 'startupcredits.dev &middot; Päivitetty helmikuu 2026',
      searchPlaceholder: 'Hae ohjelmia...',
      searchAriaLabel: 'Hae startup-etuohjelmia',
      downloadAriaLabel: 'Lataa PDF-tiedostona',
      downloadText: 'Lataa PDF',
      resultsCount: (n) => `${n} ohjelma${n !== 1 ? 'a' : ''}`,
      filterAll: 'Kaikki',
      emptyState: 'Ohjelmia ei löytynyt.',
      clearFilters: 'Tyhjennä suodattimet',
      footerUpdated: 'Viimeksi päivitetty: helmikuu 2026',
      footerSource: 'Tiedot on kerätty virallisista ohjelmasivuista. Tarkista kelpoisuus aina suoraan palveluntarjoajalta.',
      footerPrint: 'Käy verkkosivustolla suorien hakemuslinkkien ja viimeisimpien päivitysten saamiseksi.',
      footerCopyright: 'Tehty ❤️ tekijä <strong>John Nousis</strong>, perustajajäsen, <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Haluatko osallistua?',
      applyBtn: 'Hae',
      dealCredits: 'Ilmaiset krediitit',
      dealFree: 'Ilmaiset kuukaudet',
      dealDiscount: 'Alennus',
      switchLang: 'English'
    },
    no: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Alle fordelsordninger for oppstartsbedrifter på ett sted. Over <strong>$1.5M+</strong> i potensielle kreditter fordelt på <strong>68 programmer</strong>.',
      printMeta: 'startupcredits.dev &middot; Oppdatert februar 2026',
      searchPlaceholder: 'Søk programmer...',
      searchAriaLabel: 'Søk etter fordelsordninger for oppstartsbedrifter',
      downloadAriaLabel: 'Last ned som PDF',
      downloadText: 'Last ned PDF',
      resultsCount: (n) => `${n} program${n !== 1 ? 'mer' : ''}`,
      filterAll: 'Alle',
      emptyState: 'Ingen programmer funnet.',
      clearFilters: 'Tøm filtre',
      footerUpdated: 'Sist oppdatert: februar 2026',
      footerSource: 'Data hentet fra offisielle programsider. Bekreft alltid kvalifisering direkte hos den enkelte tilbyder.',
      footerPrint: 'Besøk nettstedet for direkte søknadslenker og de siste oppdateringene.',
      footerCopyright: 'Laget med ❤️ av <strong>John Nousis</strong>, medgründer av <a href="https://www.travelmyth.com/" target="_blank" rel="noopener">Travelmyth</a>',
      footerContribute: 'Vil du bidra?',
      applyBtn: 'Søk',
      dealCredits: 'Gratis kreditter',
      dealFree: 'Gratis måneder',
      dealDiscount: 'Rabatt',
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
    },
    es: {
      cloud: 'Infraestructura Cloud',
      ai: 'IA & Aprendizaje Automático',
      analytics: 'Analítica & Monitoreo',
      devtools: 'Herramientas de Desarrollo',
      database: 'Servicios de Bases de Datos',
      communication: 'Comunicación & Soporte',
      design: 'Diseño & Colaboración',
      financial: 'Finanzas & Legal',
      other: 'Otros Servicios'
    },
    it: {
      cloud: 'Infrastruttura Cloud',
      ai: 'IA & Machine Learning',
      analytics: 'Analitica & Monitoraggio',
      devtools: 'Strumenti per Sviluppatori',
      database: 'Servizi di Database',
      communication: 'Comunicazione & Supporto',
      design: 'Design & Collaborazione',
      financial: 'Finanza & Legale',
      other: 'Altri Servizi'
    },
    pt: {
      cloud: 'Infraestrutura Cloud',
      ai: 'IA & Aprendizagem Automática',
      analytics: 'Analítica & Monitorização',
      devtools: 'Ferramentas de Desenvolvimento',
      database: 'Serviços de Base de Dados',
      communication: 'Comunicação & Suporte',
      design: 'Design & Colaboração',
      financial: 'Finanças & Jurídico',
      other: 'Outros Serviços'
    },
    nl: {
      cloud: 'Cloudinfrastructuur',
      ai: 'AI & Machine Learning',
      analytics: 'Analyse & Monitoring',
      devtools: 'Ontwikkelaarstools',
      database: 'Databasediensten',
      communication: 'Communicatie & Ondersteuning',
      design: 'Design & Samenwerking',
      financial: 'Financieel & Juridisch',
      other: 'Overige Diensten'
    },
    da: {
      cloud: 'Cloudinfrastruktur',
      ai: 'AI & Maskinlæring',
      analytics: 'Analyse & Overvågning',
      devtools: 'Udviklingsværktøjer',
      database: 'Databasetjenester',
      communication: 'Kommunikation & Support',
      design: 'Design & Samarbejde',
      financial: 'Finans & Jura',
      other: 'Øvrige Tjenester'
    },
    sv: {
      cloud: 'Molninfrastruktur',
      ai: 'AI & Maskininlärning',
      analytics: 'Analys & Övervakning',
      devtools: 'Utvecklarverktyg',
      database: 'Databastjänster',
      communication: 'Kommunikation & Support',
      design: 'Design & Samarbete',
      financial: 'Finans & Juridik',
      other: 'Övriga Tjänster'
    },
    fi: {
      cloud: 'Pilvi-infrastruktuuri',
      ai: 'Tekoäly & Koneoppiminen',
      analytics: 'Analytiikka & Seuranta',
      devtools: 'Kehittäjätyökalut',
      database: 'Tietokantapalvelut',
      communication: 'Viestintä & Tuki',
      design: 'Suunnittelu & Yhteistyö',
      financial: 'Talous & Laki',
      other: 'Muut Palvelut'
    },
    no: {
      cloud: 'Skyinfrastruktur',
      ai: 'AI & Maskinlæring',
      analytics: 'Analyse & Overvåkning',
      devtools: 'Utviklerverktøy',
      database: 'Databasetjenester',
      communication: 'Kommunikasjon & Støtte',
      design: 'Design & Samarbeid',
      financial: 'Finans & Jus',
      other: 'Øvrige Tjenester'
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
      // === Kommunikation & Support ===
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
      45: {
        value: '6 Monate kostenlos',
        description: 'Kundenservice- und Helpdesk-Software kostenlos für berechtigte Frühphasen-Startups.',
        requirements: 'Neukunde. Bis Series B. <50 Mitarbeiter.'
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
      74: {
        value: 'Bis zu $500',
        description: 'Credits für No-Code-Datenbank- und Projektmanagement-Plattform mit über 50 vorgefertigten Vorlagen.',
        requirements: 'Frühphase. <50 Mitarbeiter. Neu bei Airtable-Credits. Bis zu $500 über Partner.'
      },
      // === Finanzen & Recht (Fortsetzung) ===
      75: {
        value: 'Über $4.000',
        description: '40% Rabatt auf Performance-Plan im 1. Jahr, 20% im 2. Jahr, mit persönlichem Onboarding für Abo-Abrechnung.',
        requirements: 'Partner-Accelerator/VC-Netzwerk. Neukunde. <$5M Finanzierung.'
      },
      // === Kommunikation & Support (Fortsetzung) ===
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
      },
      80: {
        value: 'KI-Abo für 200 USD pro Monat',
        description: 'Ausgewählte Gründer erhalten ein finanziertes KI-Abo, Zugang zu einem privaten Netzwerk und Hilfe bei Anträgen auf Start-up-Guthaben. Die Anbieter legen die Voraussetzungen fest.',
        requirements: 'Alle Phasen und Länder. Die Bewerbung ist kostenlos. Für die Teilnahme ist ein separater Vertrag mit einer vorgeschlagenen Beteiligung von 7 % erforderlich.'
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
      // === Communication & Support ===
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
      45: {
        value: '6 μήνες δωρεάν',
        description: 'Λογισμικό εξυπηρέτησης πελατών δωρεάν για επιλέξιμα early-stage startups.',
        requirements: 'Νέος πελάτης. Έως Series B. <50 υπάλληλοι.'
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
      74: {
        value: 'Έως $500',
        description: 'Πιστώσεις για no-code πλατφόρμα βάσης δεδομένων και διαχείρισης έργων με 50+ έτοιμα πρότυπα.',
        requirements: 'Αρχικό στάδιο. <50 υπάλληλοι. Νέος σε πιστώσεις Airtable. Έως $500 μέσω partner.'
      },
      // === Οικονομικά & Νομικά (συνέχεια) ===
      75: {
        value: 'Πάνω από $4.000',
        description: '40% έκπτωση σε Performance plan τον 1ο χρόνο, 20% τον 2ο, με προσωπικό onboarding για διαχείριση συνδρομών.',
        requirements: 'Partner accelerator/VC δίκτυο. Νέος πελάτης. <$5M χρηματοδότηση.'
      },
      // === Επικοινωνία & Υποστήριξη (συνέχεια) ===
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
      },
      80: {
        value: 'Συνδρομή AI αξίας 200 USD τον μήνα',
        description: 'Οι ομάδες και οι ιδρυτές που επιλέγονται λαμβάνουν πληρωμένη συνδρομή AI, πρόσβαση σε ιδιωτικό δίκτυο και βοήθεια για αιτήσεις πιστώσεων. Οι πάροχοι ορίζουν τα κριτήρια.',
        requirements: 'Δωρεάν αίτηση από κάθε χώρα και στάδιο ανάπτυξης. Η συμμετοχή απαιτεί ξεχωριστή συμφωνία με προτεινόμενο ποσοστό 7% στο μετοχικό κεφάλαιο.'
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
      // === Communication & Support ===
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
      45: {
        value: '6 mois gratuits',
        description: 'Logiciel de service client et help desk gratuit pour les startups éligibles en stade initial.',
        requirements: 'Nouveau client. Jusqu\'à Series B. <50 employés.'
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
      74: {
        value: 'Jusqu\'à $500',
        description: 'Crédits pour la plateforme no-code de base de données et gestion de projet avec plus de 50 modèles prêts à l\'emploi.',
        requirements: 'Stade initial. <50 employés. Nouveau chez Airtable. Jusqu\'à $500 via des programmes partenaires.'
      },
      // === Finance & Juridique (suite) ===
      75: {
        value: 'Plus de $4 000',
        description: '40% de réduction sur le plan Performance la 1ère année, 20% la 2e année, avec onboarding personnalisé pour la facturation d\'abonnements.',
        requirements: 'Réseau accelerator/VC partenaire. Nouveau client. Levée <$5M.'
      },
      // === Communication & Support (suite) ===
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
      },
      80: {
        value: 'Abonnement IA de 200 USD par mois',
        description: 'Les fondateurs retenus bénéficient d’un abonnement IA financé, d’un réseau privé et d’aide pour demander des crédits. Les fournisseurs fixent les critères d’éligibilité.',
        requirements: 'Candidature gratuite, tous pays et tous stades. Un accord distinct est requis pour participer. La part du capital proposée est de 7 %.'
      }
    },
    es: {
      // === Infraestructura Cloud ===
      1: {
        value: 'Hasta $350,000',
        description: 'Hasta $350K en créditos cloud durante dos años, más acceso a Firebase y soporte técnico para startups elegibles.',
        requirements: 'Seed a Series A. Hasta $350K para startups enfocadas en IA.'
      },
      2: {
        value: 'Hasta $250,000',
        description: 'Créditos que cubren Workers, Pages, almacenamiento R2, base de datos D1 para hasta 3 dominios.',
        requirements: 'Recaudado $50K–$5M. Afiliación a aceleradora/socio. Producto de software requerido.'
      },
      3: {
        value: 'Hasta $150,000',
        description: 'Créditos Azure más GitHub Enterprise (20 puestos), Microsoft 365, Visual Studio y créditos OpenAI.',
        requirements: 'Todas las etapas bienvenidas. Empresa privada. Sin requisito de financiación para el nivel básico.'
      },
      4: {
        value: 'Hasta $120,000',
        description: 'Créditos cloud para más de 130 servicios de IBM Cloud con acceso a las API de Watson AI y soporte técnico.',
        requirements: 'Etapa inicial, empresa privada. Desarrollando sobre IBM Cloud.'
      },
      5: {
        value: 'Hasta $120,000',
        description: 'Créditos cloud por niveles ($1K Launcher, $20K Gold, hasta $100K Diamond) para cómputo, almacenamiento, IA y más.',
        requirements: 'Se debe presentar una propuesta de uso cloud. Créditos limitados a $120K de por vida.'
      },
      6: {
        value: 'Hasta $120,000',
        description: 'Créditos cloud para VMs Linode, GPUs, almacenamiento con orientación en arquitectura. Descuentos continuos en los años 2–3.',
        requirements: 'Hasta Series B. Nuevo en Akamai. Solicitud en línea sencilla.'
      },
      7: {
        value: 'Hasta $100,000',
        description: 'Créditos que cubren EC2, S3, Lambda, RDS, DynamoDB y la mayoría de los servicios de AWS con soporte técnico.',
        requirements: 'Pre-Series B. Fundada hace menos de 10 años. $1K autoservicio o hasta $100K a través de un socio.'
      },
      8: {
        value: 'Hasta $100,000',
        description: 'Créditos de infraestructura para Droplets, Kubernetes, bases de datos administradas y almacenamiento de objetos.',
        requirements: 'Series A o inferior. ≤$10M recaudados. Correo electrónico empresarial requerido.'
      },
      9: {
        value: 'Hasta €100,000',
        description: 'Créditos de infraestructura cloud europea con 6 horas de soporte de ingeniería dedicado.',
        requirements: 'Etapa inicial (START: €10K) o Series A+ (SCALE: hasta €100K).'
      },
      10: {
        value: 'Hasta $100,000',
        description: 'Vales de crédito cloud más 40% de reembolso en compras de VM durante el primer año, con capacitación técnica y soporte de marketing.',
        requirements: 'Startups autofinanciadas y respaldadas por VC. Créditos mayores a través de VCs socios.'
      },
      11: {
        value: 'Hasta €36,000',
        description: 'Créditos cloud europeos con hasta 80% de cobertura de uso para scale-ups y hasta 5 años de ventajas para los primeros en unirse.',
        requirements: 'MVP a Series A+. Créditos por niveles según etapa (€1K inicial, €3.6K seed, €36K crecimiento).'
      },
      12: {
        value: '$500 + 70% de descuento',
        description: '$500 en créditos OCI iniciales más 70% de descuento en servicios de Oracle Cloud durante dos años, con mentoría y soporte de migración.',
        requirements: 'Cualquier etapa a nivel mundial (B2B o B2C). Sin cesión de participación.'
      },
      13: {
        value: 'Varía según el socio',
        description: 'Créditos para plataforma cloud frontend incluyendo escalado automático y funciones edge.',
        requirements: 'Seed a Series A. A través de un socio VC/aceleradora.'
      },
      // === IA & Aprendizaje Automático ===
      14: {
        value: '$25,000',
        description: 'Créditos de API Claude con límites de tasa prioritarios y acceso a eventos exclusivos para fundadores.',
        requirements: 'Etapa inicial. Respaldado por un VC socio.'
      },
      15: {
        value: '$5,000',
        description: 'Créditos de API para investigación y recuperación de información impulsadas por IA.',
        requirements: 'A través de programas de socios. Contactar para más detalles.'
      },
      16: {
        value: '~$4,000+',
        description: '33 millones de caracteres de acceso Scale-tier para síntesis de voz y clonación de voz durante 12 meses.',
        requirements: '<25 empleados. Producto monetizado. Correo electrónico empresarial.'
      },
      17: {
        value: 'Hasta $2,500',
        description: 'Créditos para GPT-4, GPT-4o, DALL-E y otros modelos a través de programas de socios.',
        requirements: 'A través de VC, Microsoft for Startups u otros programas de socios.'
      },
      18: {
        value: 'Gratis + descuentos',
        description: 'Créditos cloud GPU, capacitación del Deep Learning Institute, precios preferenciales en hardware, red de VCs y co-marketing.',
        requirements: 'Startups enfocadas en IA en cualquier etapa. Inscripción gratuita.'
      },
      19: {
        value: '~25% de descuento',
        description: 'Precios de API con descuento para servicios de NLP y modelos de lenguaje de gran tamaño con orientación en la implementación.',
        requirements: 'Startups en etapa inicial que utilizan NLP. Solicitud directa o a través de aceleradoras asociadas.'
      },
      // === Analítica & Monitoreo ===
      20: {
        value: 'Hasta $100,000',
        description: 'Plataforma completa de observabilidad gratuita durante 1 año: monitoreo de infraestructura, APM, logs y seguridad sin límites de funcionalidades.',
        requirements: 'Series A o anterior. Nuevo en Datadog. Referencia de un VC/aceleradora socio.'
      },
      21: {
        value: '$50,000+',
        description: 'Un año gratis del plan Growth con hasta 1.2 mil millones de eventos, experimentación, session replay y precios con descuento de por vida.',
        requirements: 'Nuevo cliente. <$10M recaudados. <20 empleados, o afiliado a un socio.'
      },
      22: {
        value: '$50,000',
        description: 'Un año gratis del plan Growth con analítica de producto y session replay para hasta 500K sesiones.',
        requirements: '<5 años de antigüedad. ≤$8M de financiación. Implementación en 90 días.'
      },
      23: {
        value: '$50,000',
        description: 'Analítica todo en uno, session replay, feature flags, pruebas A/B y encuestas.',
        requirements: '<2 años de antigüedad. <$5M recaudados. Aprobación automática.'
      },
      24: {
        value: '$25,000',
        description: 'Acceso completo al Team Plan para la plataforma de datos de clientes que conecta más de 450 aplicaciones.',
        requirements: '<24 meses de antigüedad. <$5M de financiación. Nuevo en Segment.'
      },
      25: {
        value: 'Hasta $5,000',
        description: 'Créditos para seguimiento de errores, informes de fallos y monitoreo de rendimiento con soporte prioritario.',
        requirements: '<2 años de antigüedad. <$5M recaudados. Nuevo cliente de pago en Sentry.'
      },
      // === Herramientas de Desarrollo ===
      26: {
        value: 'Hasta $60,000',
        description: 'Un año gratis más 25% de descuento el segundo año para crear herramientas internas y paneles de control.',
        requirements: '≤Series A. <$10M recaudados. Fundada hace menos de 10 años. Nuevos clientes.'
      },
      27: {
        value: 'Hasta $25,000',
        description: '20 puestos de GitHub Enterprise gratis durante 1 año con CI/CD avanzado, funciones de seguridad y acceso a expertos técnicos.',
        requirements: '≤Series B. Nuevo en GitHub Enterprise. A través de un VC/aceleradora socio o directamente.'
      },
      28: {
        value: '$10,000',
        description: 'Créditos para la plataforma de búsqueda y descubrimiento para crear experiencias de búsqueda rápidas y relevantes.',
        requirements: '<3 años de antigüedad. <$5M en financiación de capital. Nuevo en Algolia.'
      },
      29: {
        value: 'Hasta $1,000',
        description: '6 meses gratis del plan Business con Notion AI para colaboración de equipo y documentación.',
        requirements: '<100 empleados. No ser cliente de pago de Notion. Correo electrónico empresarial.'
      },
      30: {
        value: 'Hasta $1,500',
        description: 'Créditos para pizarra colaborativa y espacio de trabajo visual. Hasta $1,500 mediante referencias de socios.',
        requirements: 'Hasta Series A. <7 años de antigüedad. <$10M recaudados. <30 empleados.'
      },
      32: {
        value: '50% de descuento',
        description: 'Licencias a mitad de precio en hasta 10 puestos para la suite completa de IDEs de JetBrains y herramientas de equipo como YouTrack.',
        requirements: '<5 años de antigüedad. <100 empleados. Renovable anualmente hasta 5 años.'
      },
      33: {
        value: '1 año gratis',
        description: 'Okta Identity Cloud gratuito para hasta 25 usuarios y Auth0 para hasta 25,000 usuarios externos durante un año.',
        requirements: '≤25 empleados. Nuevo cliente. Precios estándar después del primer año.'
      },
      34: {
        value: 'Hasta 6 meses gratis',
        description: 'Herramienta moderna de seguimiento de incidencias y gestión de proyectos diseñada para equipos de software.',
        requirements: '<50 empleados. Se requiere afiliación a un socio.'
      },
      35: {
        value: 'Gratis / con descuento',
        description: 'Acceso gratuito o con descuento a Jira, Confluence y Trello para gestión de proyectos.',
        requirements: '≤$10M de financiación. Financiado por VC o aceleradora asociada. Nuevo cliente.'
      },
      // === Servicios de Bases de Datos ===
      36: {
        value: 'Hasta $20,000',
        description: 'Créditos para la base de datos cloud Atlas con soporte técnico y acceso a MongoDB University.',
        requirements: 'Series A o anterior. Producto basado en software.'
      },
      37: {
        value: '$12,750',
        description: 'Créditos Capella, días de consultoría y certificación profesional para base de datos NoSQL.',
        requirements: 'Nuevo cliente de Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Alternativa open source a Firebase con base de datos Postgres, autenticación y almacenamiento.',
        requirements: 'A través del programa AWS Activate.'
      },
      // === Comunicación & Soporte ===
      42: {
        value: 'Hasta 95% de descuento',
        description: 'Gran descuento en la plataforma de mensajería al cliente para engagement, soporte y marketing.',
        requirements: '≤$1M de financiación. <2 años de antigüedad. <5 empleados. Nuevo cliente.'
      },
      43: {
        value: 'Hasta 90% de descuento',
        description: 'CRM, automatización de marketing, herramientas de ventas y atención al cliente a precios para startups.',
        requirements: 'Seed a Series A. Asociación con un socio o financiación verificable.'
      },
      45: {
        value: '6 meses gratis',
        description: 'Software de atención al cliente y help desk gratuito para startups elegibles en etapa inicial.',
        requirements: 'Nuevo cliente. Hasta Series B. <50 empleados.'
      },
      // === Diseño & Colaboración ===
      47: {
        value: 'Gratis + descuentos',
        description: 'Plataforma de diseño para crear materiales de marketing, presentaciones y activos de marca.',
        requirements: 'Plan gratuito disponible. Sin programa formal para startups.'
      },
      // === Finanzas & Legal ===
      48: {
        value: 'Gratis',
        description: 'Gestión gratuita de tabla de capitalización, emisión de acciones, SAFEs y valoraciones 409A para empresas en etapa inicial.',
        requirements: 'Recaudado <$1M. ≤25 accionistas. Gratis hasta superar los umbrales.'
      },
      49: {
        value: '$150 de descuento',
        description: 'Descuento en la constitución como Delaware C-corp con banca, impuestos y beneficios de socios.',
        requirements: 'Disponible en más de 140 países. Tarifa de constitución de $500.'
      },
      50: {
        value: 'Beneficios de socios',
        description: 'Tarjeta corporativa sin garantía personal y acceso a ofertas exclusivas de socios.',
        requirements: 'Con sede en EE.UU. Se requiere EIN. Saldo mínimo de $50K.'
      },
      51: {
        value: 'Descuentos en software',
        description: 'Tarjeta corporativa y gestión de gastos con créditos OpenAI y descuentos en software.',
        requirements: 'LLC/Corp/LP con sede en EE.UU. $75K en cuenta bancaria empresarial estadounidense.'
      },
      // === Otros Servicios ===
      55: {
        value: '1 año gratis',
        description: 'Un año gratis del paquete de más de 40 aplicaciones incluyendo CRM, correo electrónico, gestión de proyectos y RR.HH.',
        requirements: 'Nuevo usuario de Zoho. Certificado DPIIT (India) o socio. Regiones limitadas.'
      },
      56: {
        value: 'Hasta $9,000',
        description: 'Un año gratis del plan Growth para CMS headless y plataforma de contenido.',
        requirements: '≤20 empleados. ≤$5M de financiación. A través de socios VC/incubadora.'
      },
      57: {
        value: '$500+',
        description: 'Créditos para infraestructura de streaming y codificación de video con posibilidad de obtener más a través de conexiones con socios.',
        requirements: 'Postúlese. Un inversor/socio puede desbloquear paquetes más grandes.'
      },
      // === Servicios de Bases de Datos (continuación) ===
      58: {
        value: 'Hasta $1,000,000',
        description: 'Hasta $1M en créditos Snowflake gratuitos en AWS durante cuatro años a través del ecosistema de aceleradoras para startups.',
        requirements: 'Desarrollando sobre Snowflake. A través del ecosistema de aceleradoras.'
      },
      59: {
        value: 'Hasta $100,000',
        description: 'Créditos de Postgres serverless durante 12 meses con soporte para cargas de trabajo de startups.',
        requirements: 'Postúlese. Evaluación continua para startups.'
      },
      60: {
        value: 'Hasta $100,000',
        description: 'Créditos para servicios de datos open source administrados incluyendo Kafka, Postgres, Redis y más durante 12 meses.',
        requirements: 'Por niveles según etapa/financiación. Afiliación a socio/VC/incubadora común.'
      },
      61: {
        value: '6 meses gratis',
        description: 'Uso gratuito de Redis cloud durante 6 meses para startups que califiquen.',
        requirements: 'Startups que califiquen. Postúlese para obtener acceso.'
      },
      62: {
        value: 'Gratis + créditos',
        description: 'Nivel Standard gratuito más soporte Pro con créditos de uso y descuentos para base de datos vectorial.',
        requirements: '<100 empleados. Series A o anterior.'
      },
      63: {
        value: '$400',
        description: '$400 en créditos más asignación gratuita continua en los niveles básicos para base de datos SQL distribuida.',
        requirements: 'Regístrese. Consulte la página de precios para más detalles.'
      },
      64: {
        value: 'Créditos + soporte',
        description: 'Créditos, ayuda técnica y acceso a la comunidad para streaming de datos en tiempo real con Apache Kafka.',
        requirements: 'Postúlese. Programa AI Accelerator también disponible.'
      },
      // === Analítica & Monitoreo (continuación) ===
      65: {
        value: 'Hasta $100,000',
        description: 'Créditos de Grafana Cloud durante 12 meses que cubren logs, métricas, trazas, profiling y pruebas sintéticas.',
        requirements: 'Startups elegibles. Postúlese al programa.'
      },
      // === Herramientas de Desarrollo (continuación) ===
      67: {
        value: '1 año gratis',
        description: 'GitLab Ultimate gratis durante 1 año (hasta 20 puestos) para startups en fase seed con descuentos en el segundo año.',
        requirements: 'Seed: hasta $5M de financiación. Series A/B con precios con descuento.'
      },
      68: {
        value: '$1,500',
        description: '$1,500 de crédito válido por 12 meses en el plan Team para herramientas de flujo de trabajo de PR y revisión de código.',
        requirements: 'Postúlese por correo electrónico con los detalles de la etapa de la empresa.'
      },
      69: {
        value: '$6,000',
        description: '$6,000 en créditos de Temporal Cloud para la plataforma de orquestación de flujos de trabajo duraderos.',
        requirements: 'Startups financiadas. ≤$30M recaudados.'
      },
      // === IA & Aprendizaje Automático (continuación) ===
      70: {
        value: 'Hasta 1,000 horas H100',
        description: 'Hasta 1,000 horas de cómputo H100 gratuitas, 1M de solicitudes GPU serverless gratuitas, más programas multi-nodo.',
        requirements: 'Postúlese. Créditos adaptados a los objetivos y caso de uso.'
      },
      71: {
        value: 'Créditos + descuentos',
        description: 'Créditos cloud GPU, descuentos en cómputo y soporte para startups de IA a través de una aceleradora por cohortes.',
        requirements: 'Aceleradora por cohortes. Postúlese para la admisión.'
      },
      72: {
        value: 'Hasta $1,000,000',
        description: 'Hasta $1M en créditos AWS para startups seleccionadas a través de un programa acelerador de IA generativa de 8 semanas.',
        requirements: 'Solicitud competitiva. Programa separado de AWS Activate.'
      },
      // === Herramientas de Desarrollo (continuación) ===
      74: {
        value: 'Hasta $500',
        description: 'Créditos para la plataforma no-code de base de datos y gestión de proyectos con más de 50 plantillas prediseñadas.',
        requirements: 'Etapa inicial. <50 empleados. Nuevo en créditos de Airtable. Hasta $500 a través de programas de socios.'
      },
      // === Finanzas & Legal (continuación) ===
      75: {
        value: 'Más de $4,000',
        description: '40% de descuento en el plan Performance el primer año, 20% el segundo año, con onboarding personalizado para facturación de suscripciones.',
        requirements: 'Red de aceleradora/VC socio. Nuevo cliente. Recaudado <$5M.'
      },
      // === Comunicación & Soporte (continuación) ===
      77: {
        value: '6 meses gratis',
        description: '6 meses de acceso gratuito a bandejas de entrada compartidas, base de conocimiento, chat en vivo, mensajería in-app y gestión de clientes.',
        requirements: 'Nuevo cliente. <$1M ARR. Startup tecnológica de menos de 2 años. Bootstrappers bienvenidos.'
      },
      78: {
        value: 'Hasta $12,025',
        description: '50% de descuento en Pro Suite con hasta 30 licencias gratuitas durante 1 año, más orientación de expertos en IA/GTM y acceso a la comunidad.',
        requirements: 'Respaldado por VC. Última ronda recaudada <$3M. <30 usuarios. Nuevo cliente. EE.UU./Canadá/EMEA.'
      },
      // === Servicios de Bases de Datos (continuación) ===
      79: {
        value: 'Hasta $16,000',
        description: 'Hasta $16K en créditos AuraDB con orientación de un experto en graph engineering, co-marketing y acceso a la comunidad.',
        requirements: 'Series B o anterior. ≤50 empleados. <$3M de ingresos. Empresa de producto (no agencias).'
      },
      80: {
        value: 'Suscripción de IA de 200 USD al mes',
        description: 'Los fundadores seleccionados reciben una suscripción de IA financiada, acceso a una red privada y ayuda para solicitar créditos. Cada proveedor fija sus requisitos.',
        requirements: 'Solicitud gratuita desde cualquier país y en cualquier etapa. Para participar se requiere un acuerdo aparte con una propuesta del 7 % del capital de la empresa.'
      }
    },
    it: {
      // === Infrastruttura Cloud ===
      1: {
        value: 'Fino a $350.000',
        description: 'Fino a $350K in crediti cloud nell\'arco di due anni, più accesso a Firebase e supporto tecnico per startup idonee.',
        requirements: 'Da Seed a Series A. Fino a $350K per startup incentrate sull\'IA.'
      },
      2: {
        value: 'Fino a $250.000',
        description: 'Crediti per Workers, Pages, storage R2, database D1 per un massimo di 3 domini.',
        requirements: 'Raccolti $50K–$5M. Affiliazione ad acceleratore/partner. Prodotto software richiesto.'
      },
      3: {
        value: 'Fino a $150.000',
        description: 'Crediti Azure più GitHub Enterprise (20 postazioni), Microsoft 365, Visual Studio e crediti OpenAI.',
        requirements: 'Tutte le fasi benvenute. Azienda privata. Nessun requisito di finanziamento per il livello base.'
      },
      4: {
        value: 'Fino a $120.000',
        description: 'Crediti cloud per oltre 130 servizi IBM Cloud con accesso alle API Watson AI e supporto tecnico.',
        requirements: 'Fase iniziale, azienda privata. Sviluppo su IBM Cloud.'
      },
      5: {
        value: 'Fino a $120.000',
        description: 'Crediti cloud a livelli ($1K Launcher, $20K Gold, fino a $100K Diamond) per computing, storage, IA e altro.',
        requirements: 'Necessario presentare una proposta di utilizzo cloud. Crediti limitati a $120K a vita.'
      },
      6: {
        value: 'Fino a $120.000',
        description: 'Crediti cloud per VM Linode, GPU, storage con consulenza sull\'architettura. Sconti continuativi negli anni 2–3.',
        requirements: 'Fino a Series B. Nuovo su Akamai. Candidatura online semplice.'
      },
      7: {
        value: 'Fino a $100.000',
        description: 'Crediti per EC2, S3, Lambda, RDS, DynamoDB e la maggior parte dei servizi AWS con supporto tecnico.',
        requirements: 'Pre-Series B. Fondata da meno di 10 anni. $1K self-service o fino a $100K tramite partner.'
      },
      8: {
        value: 'Fino a $100.000',
        description: 'Crediti infrastrutturali per Droplets, Kubernetes, database gestiti e object storage.',
        requirements: 'Series A o inferiore. ≤$10M raccolti. E-mail aziendale richiesta.'
      },
      9: {
        value: 'Fino a €100.000',
        description: 'Crediti per infrastruttura cloud europea con 6 ore di supporto tecnico dedicato.',
        requirements: 'Fase iniziale (START: €10K) o Series A+ (SCALE: fino a €100K).'
      },
      10: {
        value: 'Fino a $100.000',
        description: 'Voucher di crediti cloud più rimborso del 40% sugli acquisti di VM nel primo anno, con formazione tecnica e supporto marketing.',
        requirements: 'Startup autofinanziate e supportate da VC. Crediti maggiori tramite VC partner.'
      },
      11: {
        value: 'Fino a €36.000',
        description: 'Crediti cloud europei con copertura dell\'utilizzo fino all\'80% per scale-up e fino a 5 anni di vantaggi per i primi aderenti.',
        requirements: 'Da MVP a Series A+. Crediti a livelli per fase (€1K iniziale, €3,6K seed, €36K crescita).'
      },
      12: {
        value: '$500 + 70% di sconto',
        description: '$500 in crediti OCI iniziali più il 70% di sconto sui servizi Oracle Cloud per due anni, con mentoring e supporto alla migrazione.',
        requirements: 'Qualsiasi fase a livello mondiale (B2B o B2C). Nessuna cessione di quote.'
      },
      13: {
        value: 'Varia in base al partner',
        description: 'Crediti per piattaforma cloud frontend con scalabilità automatica e funzioni edge.',
        requirements: 'Da Seed a Series A. Tramite partner VC/acceleratore.'
      },
      // === IA & Machine Learning ===
      14: {
        value: '$25.000',
        description: 'Crediti API Claude con limiti di frequenza prioritari e accesso a eventi esclusivi per fondatori.',
        requirements: 'Fase iniziale. Supportato da un VC partner.'
      },
      15: {
        value: '$5.000',
        description: 'Crediti API per ricerca e recupero di informazioni basati sull\'IA.',
        requirements: 'Tramite programmi partner. Contattare per i dettagli.'
      },
      16: {
        value: '~$4.000+',
        description: '33 milioni di caratteri di accesso Scale-tier per sintesi vocale e clonazione vocale per 12 mesi.',
        requirements: '<25 dipendenti. Prodotto monetizzato. E-mail aziendale.'
      },
      17: {
        value: 'Fino a $2.500',
        description: 'Crediti per GPT-4, GPT-4o, DALL-E e altri modelli tramite programmi partner.',
        requirements: 'Tramite VC, Microsoft for Startups o programmi partner.'
      },
      18: {
        value: 'Gratuito + sconti',
        description: 'Crediti cloud GPU, formazione Deep Learning Institute, prezzi preferenziali sull\'hardware, rete VC e co-marketing.',
        requirements: 'Startup incentrate sull\'IA in qualsiasi fase. Iscrizione gratuita.'
      },
      19: {
        value: '~25% di sconto',
        description: 'Prezzi API scontati per servizi NLP e modelli linguistici di grandi dimensioni con guida all\'implementazione.',
        requirements: 'Startup in fase iniziale che utilizzano NLP. Candidatura diretta o tramite acceleratori partner.'
      },
      // === Analitica & Monitoraggio ===
      20: {
        value: 'Fino a $100.000',
        description: 'Piattaforma completa di osservabilità gratuita per 1 anno: monitoraggio infrastruttura, APM, log e sicurezza senza limiti di funzionalità.',
        requirements: 'Series A o precedente. Nuovo su Datadog. Referenza da VC/acceleratore partner.'
      },
      21: {
        value: '$50.000+',
        description: 'Un anno gratuito del piano Growth con fino a 1,2 miliardi di eventi, sperimentazione, session replay e prezzi scontati a vita.',
        requirements: 'Nuovo cliente. <$10M raccolti. <20 dipendenti, o affiliato a un partner.'
      },
      22: {
        value: '$50.000',
        description: 'Un anno gratuito del piano Growth con analisi di prodotto e session replay per un massimo di 500K sessioni.',
        requirements: '<5 anni di attività. ≤$8M di finanziamento. Implementazione entro 90 giorni.'
      },
      23: {
        value: '$50.000',
        description: 'Analisi tutto-in-uno, session replay, feature flag, test A/B e sondaggi.',
        requirements: '<2 anni di attività. <$5M raccolti. Approvazione automatica.'
      },
      24: {
        value: '$25.000',
        description: 'Accesso completo al Team Plan per la piattaforma dati clienti che collega oltre 450 applicazioni.',
        requirements: '<24 mesi di attività. <$5M di finanziamento. Nuovo su Segment.'
      },
      25: {
        value: 'Fino a $5.000',
        description: 'Crediti per il tracciamento degli errori, report di crash e monitoraggio delle prestazioni con supporto prioritario.',
        requirements: '<2 anni di attività. <$5M raccolti. Nuovo cliente pagante su Sentry.'
      },
      // === Strumenti per Sviluppatori ===
      26: {
        value: 'Fino a $60.000',
        description: 'Un anno gratuito più il 25% di sconto il secondo anno per la creazione di strumenti interni e dashboard.',
        requirements: '≤Series A. <$10M raccolti. Fondata da meno di 10 anni. Nuovi clienti.'
      },
      27: {
        value: 'Fino a $25.000',
        description: '20 postazioni GitHub Enterprise gratuite per 1 anno con CI/CD avanzato, funzionalità di sicurezza e accesso a esperti tecnici.',
        requirements: '≤Series B. Nuovo su GitHub Enterprise. Tramite partner VC/acceleratore o direttamente.'
      },
      28: {
        value: '$10.000',
        description: 'Crediti per la piattaforma di ricerca e scoperta per creare esperienze di ricerca rapide e pertinenti.',
        requirements: '<3 anni di attività. <$5M di finanziamento in equity. Nuovo su Algolia.'
      },
      29: {
        value: 'Fino a $1.000',
        description: '6 mesi gratuiti del piano Business con Notion AI per collaborazione di team e documentazione.',
        requirements: '<100 dipendenti. Non essere cliente pagante di Notion. E-mail aziendale.'
      },
      30: {
        value: 'Fino a $1.500',
        description: 'Crediti per lavagna collaborativa e spazio di lavoro visuale. Fino a $1.500 tramite referenze partner.',
        requirements: 'Fino a Series A. <7 anni di attività. <$10M raccolti. <30 dipendenti.'
      },
      32: {
        value: '50% di sconto',
        description: 'Licenze a metà prezzo su un massimo di 10 postazioni per l\'intera suite IDE JetBrains e strumenti di team come YouTrack.',
        requirements: '<5 anni di attività. <100 dipendenti. Rinnovabile annualmente fino a 5 anni.'
      },
      33: {
        value: '1 anno gratuito',
        description: 'Okta Identity Cloud gratuito per un massimo di 25 utenti e Auth0 per un massimo di 25.000 utenti esterni per un anno.',
        requirements: '≤25 dipendenti. Nuovo cliente. Prezzi standard dopo il primo anno.'
      },
      34: {
        value: 'Fino a 6 mesi gratuiti',
        description: 'Strumento moderno di tracciamento dei problemi e gestione dei progetti progettato per team di sviluppo software.',
        requirements: '<50 dipendenti. Affiliazione a un partner richiesta.'
      },
      35: {
        value: 'Gratuito / scontato',
        description: 'Accesso gratuito o scontato a Jira, Confluence e Trello per la gestione dei progetti.',
        requirements: '≤$10M di finanziamento. Finanziato da VC o acceleratore partner. Nuovo cliente.'
      },
      // === Servizi di Database ===
      36: {
        value: 'Fino a $20.000',
        description: 'Crediti per il database cloud Atlas con supporto tecnico e accesso a MongoDB University.',
        requirements: 'Series A o precedente. Prodotto basato su software.'
      },
      37: {
        value: '$12.750',
        description: 'Crediti Capella, giornate di consulenza e certificazione professionale per database NoSQL.',
        requirements: 'Nuovo cliente Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Alternativa open source a Firebase con database Postgres, autenticazione e storage.',
        requirements: 'Tramite il programma AWS Activate.'
      },
      // === Comunicazione & Supporto ===
      42: {
        value: 'Fino al 95% di sconto',
        description: 'Sconto significativo sulla piattaforma di messaggistica clienti per engagement, supporto e marketing.',
        requirements: '≤$1M di finanziamento. <2 anni di attività. <5 dipendenti. Nuovo cliente.'
      },
      43: {
        value: 'Fino al 90% di sconto',
        description: 'CRM, automazione del marketing, strumenti di vendita e assistenza clienti a prezzi per startup.',
        requirements: 'Da Seed a Series A. Associazione con partner o finanziamento verificabile.'
      },
      45: {
        value: '6 mesi gratuiti',
        description: 'Software di assistenza clienti e help desk gratuito per startup idonee in fase iniziale.',
        requirements: 'Nuovo cliente. Fino a Series B. <50 dipendenti.'
      },
      // === Design & Collaborazione ===
      47: {
        value: 'Gratuito + sconti',
        description: 'Piattaforma di design per la creazione di materiali di marketing, presentazioni e risorse di brand.',
        requirements: 'Piano gratuito disponibile. Nessun programma formale per startup.'
      },
      // === Finanza & Legale ===
      48: {
        value: 'Gratuito',
        description: 'Gestione gratuita della cap table, emissione di equity, SAFE e valutazioni 409A per aziende in fase iniziale.',
        requirements: 'Raccolto <$1M. ≤25 stakeholder. Gratuito fino al superamento delle soglie.'
      },
      49: {
        value: '$150 di sconto',
        description: 'Sconto sull\'incorporazione come Delaware C-corp con servizi bancari, fiscali e vantaggi partner.',
        requirements: 'Disponibile in oltre 140 paesi. Costo di incorporazione $500.'
      },
      50: {
        value: 'Vantaggi partner',
        description: 'Carta aziendale senza garanzia personale e accesso a offerte esclusive dei partner.',
        requirements: 'Con sede negli USA. EIN richiesto. Saldo minimo di $50K.'
      },
      51: {
        value: 'Sconti software',
        description: 'Carta aziendale e gestione delle spese con crediti OpenAI e sconti software.',
        requirements: 'LLC/Corp/LP con sede negli USA. $75K in un conto bancario aziendale statunitense.'
      },
      // === Altri Servizi ===
      55: {
        value: '1 anno gratuito',
        description: 'Un anno gratuito del pacchetto di oltre 40 applicazioni tra cui CRM, e-mail, gestione progetti e HR.',
        requirements: 'Nuovo utente Zoho. Certificato DPIIT (India) o partner. Regioni limitate.'
      },
      56: {
        value: 'Fino a $9.000',
        description: 'Un anno gratuito del piano Growth per CMS headless e piattaforma di contenuti.',
        requirements: '≤20 dipendenti. ≤$5M di finanziamento. Tramite partner VC/incubatore.'
      },
      57: {
        value: '$500+',
        description: 'Crediti per infrastruttura di streaming e codifica video con possibilità di ottenere di più tramite connessioni partner.',
        requirements: 'Candidarsi. Un investitore/partner può sbloccare pacchetti più grandi.'
      },
      // === Servizi di Database (continuazione) ===
      58: {
        value: 'Fino a $1.000.000',
        description: 'Fino a $1M in crediti Snowflake gratuiti su AWS nell\'arco di quattro anni tramite l\'ecosistema di acceleratori per startup.',
        requirements: 'Sviluppo su Snowflake. Tramite l\'ecosistema di acceleratori.'
      },
      59: {
        value: 'Fino a $100.000',
        description: 'Crediti Postgres serverless per 12 mesi con supporto per i carichi di lavoro delle startup.',
        requirements: 'Candidarsi. Valutazione continua per startup.'
      },
      60: {
        value: 'Fino a $100.000',
        description: 'Crediti per servizi dati open source gestiti tra cui Kafka, Postgres, Redis e altri per 12 mesi.',
        requirements: 'A livelli in base a fase/finanziamento. Affiliazione a partner/VC/incubatore comune.'
      },
      61: {
        value: '6 mesi gratuiti',
        description: 'Utilizzo gratuito di Redis cloud per 6 mesi per startup idonee.',
        requirements: 'Startup idonee. Candidarsi per l\'accesso.'
      },
      62: {
        value: 'Gratuito + crediti',
        description: 'Livello Standard gratuito più supporto Pro con crediti di utilizzo e sconti per database vettoriale.',
        requirements: '<100 dipendenti. Series A o precedente.'
      },
      63: {
        value: '$400',
        description: '$400 in crediti più quota gratuita continuativa sui livelli base per database SQL distribuito.',
        requirements: 'Registrarsi. Consultare la pagina dei prezzi per i dettagli.'
      },
      64: {
        value: 'Crediti + supporto',
        description: 'Crediti, assistenza tecnica e accesso alla community per lo streaming di dati in tempo reale con Apache Kafka.',
        requirements: 'Candidarsi. Programma AI Accelerator disponibile.'
      },
      // === Analitica & Monitoraggio (continuazione) ===
      65: {
        value: 'Fino a $100.000',
        description: 'Crediti Grafana Cloud per 12 mesi che coprono log, metriche, tracce, profiling e test sintetici.',
        requirements: 'Startup idonee. Candidarsi al programma.'
      },
      // === Strumenti per Sviluppatori (continuazione) ===
      67: {
        value: '1 anno gratuito',
        description: 'GitLab Ultimate gratuito per 1 anno (fino a 20 postazioni) per startup in fase seed con sconti nel secondo anno.',
        requirements: 'Seed: fino a $5M di finanziamento. Series A/B con prezzi scontati.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 di credito valido per 12 mesi sul piano Team per strumenti di workflow PR e revisione del codice.',
        requirements: 'Candidarsi via e-mail con i dettagli della fase aziendale.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 in crediti Temporal Cloud per la piattaforma di orchestrazione di workflow durevoli.',
        requirements: 'Startup finanziate. ≤$30M raccolti.'
      },
      // === IA & Machine Learning (continuazione) ===
      70: {
        value: 'Fino a 1.000 ore H100',
        description: 'Fino a 1.000 ore di computing H100 gratuite, 1M di richieste GPU serverless gratuite, più programmi multi-nodo.',
        requirements: 'Candidarsi. Crediti personalizzati in base agli obiettivi e al caso d\'uso.'
      },
      71: {
        value: 'Crediti + sconti',
        description: 'Crediti cloud GPU, sconti sul computing e supporto per startup IA tramite un acceleratore a coorti.',
        requirements: 'Acceleratore a coorti. Candidarsi per l\'ammissione.'
      },
      72: {
        value: 'Fino a $1.000.000',
        description: 'Fino a $1M in crediti AWS per startup selezionate tramite un programma acceleratore di IA generativa di 8 settimane.',
        requirements: 'Candidatura competitiva. Programma separato da AWS Activate.'
      },
      // === Strumenti per Sviluppatori (continuazione) ===
      74: {
        value: 'Fino a $500',
        description: 'Crediti per la piattaforma no-code di database e gestione progetti con oltre 50 modelli predefiniti.',
        requirements: 'Fase iniziale. <50 dipendenti. Nuovo ai crediti Airtable. Fino a $500 tramite programmi partner.'
      },
      // === Finanza & Legale (continuazione) ===
      75: {
        value: 'Oltre $4.000',
        description: '40% di sconto sul piano Performance il primo anno, 20% il secondo anno, con onboarding personalizzato per la fatturazione degli abbonamenti.',
        requirements: 'Rete di acceleratore/VC partner. Nuovo cliente. Raccolto <$5M.'
      },
      // === Comunicazione & Supporto (continuazione) ===
      77: {
        value: '6 mesi gratuiti',
        description: '6 mesi di accesso gratuito a caselle di posta condivise, knowledge base, chat dal vivo, messaggistica in-app e gestione clienti.',
        requirements: 'Nuovo cliente. <$1M ARR. Startup tecnologica di meno di 2 anni. Bootstrapper benvenuti.'
      },
      78: {
        value: 'Fino a $12.025',
        description: '50% di sconto su Pro Suite con fino a 30 licenze gratuite per 1 anno, più consulenza di esperti IA/GTM e accesso alla community.',
        requirements: 'Supportato da VC. Ultimo round raccolto <$3M. <30 utenti. Nuovo cliente. USA/Canada/EMEA.'
      },
      // === Servizi di Database (continuazione) ===
      79: {
        value: 'Fino a $16.000',
        description: 'Fino a $16K in crediti AuraDB con consulenza di un esperto in graph engineering, co-marketing e accesso alla community.',
        requirements: 'Series B o precedente. ≤50 dipendenti. <$3M di ricavi. Azienda di prodotto (non agenzie).'
      },
      80: {
        value: 'Abbonamento IA da 200 USD al mese',
        description: 'I fondatori selezionati ricevono un abbonamento IA finanziato, accesso a una rete privata e aiuto per richiedere crediti. I fornitori stabiliscono i requisiti.',
        requirements: 'Candidatura gratuita da qualsiasi paese e in qualsiasi fase. Per partecipare serve un accordo separato con una proposta di cessione del 7% del capitale.'
      }
    },
    pt: {
      // === Infraestrutura Cloud ===
      1: {
        value: 'Até $350.000',
        description: 'Até $350K em créditos cloud ao longo de dois anos, mais acesso ao Firebase e suporte técnico para startups elegíveis.',
        requirements: 'Seed a Series A. Até $350K para startups focadas em IA.'
      },
      2: {
        value: 'Até $250.000',
        description: 'Créditos para Workers, Pages, armazenamento R2, base de dados D1 para até 3 domínios.',
        requirements: 'Angariaram $50K–$5M. Afiliação a aceleradora/parceiro. Produto de software obrigatório.'
      },
      3: {
        value: 'Até $150.000',
        description: 'Créditos Azure mais GitHub Enterprise (20 lugares), Microsoft 365, Visual Studio e créditos OpenAI.',
        requirements: 'Todas as fases são bem-vindas. Empresa privada. Sem requisito de financiamento para o nível básico.'
      },
      4: {
        value: 'Até $120.000',
        description: 'Créditos cloud para mais de 130 serviços IBM Cloud com acesso às APIs Watson AI e suporte técnico.',
        requirements: 'Fase inicial, empresa privada. A desenvolver na IBM Cloud.'
      },
      5: {
        value: 'Até $120.000',
        description: 'Créditos cloud por escalões ($1K Launcher, $20K Gold, até $100K Diamond) para computação, armazenamento, IA e mais.',
        requirements: 'É necessário submeter uma proposta de utilização cloud. Créditos limitados a $120K vitalícios.'
      },
      6: {
        value: 'Até $120.000',
        description: 'Créditos cloud para VMs Linode, GPUs, armazenamento com orientação de arquitetura. Descontos contínuos nos anos 2–3.',
        requirements: 'Até Series B. Novo na Akamai. Candidatura online simples.'
      },
      7: {
        value: 'Até $100.000',
        description: 'Créditos para EC2, S3, Lambda, RDS, DynamoDB e a maioria dos serviços AWS com suporte técnico.',
        requirements: 'Pré-Series B. Fundada há menos de 10 anos. $1K self-service ou até $100K via parceiro.'
      },
      8: {
        value: 'Até $100.000',
        description: 'Créditos de infraestrutura para Droplets, Kubernetes, bases de dados geridas e armazenamento de objetos.',
        requirements: 'Series A ou inferior. ≤$10M angariados. E-mail empresarial obrigatório.'
      },
      9: {
        value: 'Até €100.000',
        description: 'Créditos de infraestrutura cloud europeia com 6 horas de suporte técnico dedicado.',
        requirements: 'Fase inicial (START: €10K) ou Series A+ (SCALE: até €100K).'
      },
      10: {
        value: 'Até $100.000',
        description: 'Vouchers de créditos cloud mais 40% de reembolso em compras de VMs no primeiro ano, com formação técnica e apoio de marketing.',
        requirements: 'Startups autofinanciadas e apoiadas por VCs. Créditos superiores via VCs parceiros.'
      },
      11: {
        value: 'Até €36.000',
        description: 'Créditos cloud europeus com cobertura de até 80% da utilização para scale-ups e até 5 anos de vantagens para os primeiros aderentes.',
        requirements: 'MVP a Series A+. Créditos por escalão de fase (€1K inicial, €3,6K seed, €36K crescimento).'
      },
      12: {
        value: '$500 + 70% de desconto',
        description: '$500 em créditos OCI iniciais mais 70% de desconto nos serviços Oracle Cloud durante dois anos, com mentoria e apoio à migração.',
        requirements: 'Qualquer fase a nível mundial (B2B ou B2C). Sem cedência de participação.'
      },
      13: {
        value: 'Varia conforme o parceiro',
        description: 'Créditos para plataforma cloud de frontend com escalabilidade automática e funções edge.',
        requirements: 'Seed a Series A. Via parceiro VC/aceleradora.'
      },
      // === IA & Aprendizagem Automática ===
      14: {
        value: '$25.000',
        description: 'Créditos API Claude com limites de taxa prioritários e acesso a eventos exclusivos para fundadores.',
        requirements: 'Fase inicial. Apoiada por uma VC parceira.'
      },
      15: {
        value: '$5.000',
        description: 'Créditos API para pesquisa e recuperação de informação com recurso a IA.',
        requirements: 'Através de programas de parceiros. Contactar para mais detalhes.'
      },
      16: {
        value: '~$4.000+',
        description: '33 milhões de caracteres de acesso Scale-tier para síntese de voz e clonagem de voz durante 12 meses.',
        requirements: '<25 colaboradores. Produto monetizado. E-mail empresarial.'
      },
      17: {
        value: 'Até $2.500',
        description: 'Créditos para GPT-4, GPT-4o, DALL-E e outros modelos através de programas de parceiros.',
        requirements: 'Via VC, Microsoft for Startups ou programas de parceiros.'
      },
      18: {
        value: 'Gratuito + descontos',
        description: 'Créditos cloud GPU, formação no Deep Learning Institute, preços preferenciais em hardware, rede de VCs e co-marketing.',
        requirements: 'Startups focadas em IA em qualquer fase. Adesão gratuita.'
      },
      19: {
        value: '~25% de desconto',
        description: 'Preços API com desconto para serviços de NLP e modelos de linguagem de grande escala com orientação na implementação.',
        requirements: 'Startups em fase inicial que utilizam NLP. Candidatura direta ou via aceleradoras parceiras.'
      },
      // === Analítica & Monitorização ===
      20: {
        value: 'Até $100.000',
        description: 'Plataforma completa de observabilidade gratuita durante 1 ano: monitorização de infraestrutura, APM, logs e segurança sem limites de funcionalidades.',
        requirements: 'Series A ou anterior. Novo na Datadog. Referência de VC/aceleradora parceira.'
      },
      21: {
        value: '$50.000+',
        description: 'Um ano gratuito do plano Growth com até 1,2 mil milhões de eventos, experimentação, session replay e preços com desconto vitalício.',
        requirements: 'Novo cliente. <$10M angariados. <20 colaboradores, ou afiliado a um parceiro.'
      },
      22: {
        value: '$50.000',
        description: 'Um ano gratuito do plano Growth com analítica de produto e session replay para até 500K sessões.',
        requirements: '<5 anos de atividade. ≤$8M de financiamento. Implementação em 90 dias.'
      },
      23: {
        value: '$50.000',
        description: 'Analítica tudo-em-um, session replay, feature flags, testes A/B e inquéritos.',
        requirements: '<2 anos de atividade. <$5M angariados. Aprovação automática.'
      },
      24: {
        value: '$25.000',
        description: 'Acesso completo ao Team Plan para plataforma de dados de clientes que liga mais de 450 aplicações.',
        requirements: '<24 meses de atividade. <$5M de financiamento. Novo no Segment.'
      },
      25: {
        value: 'Até $5.000',
        description: 'Créditos para rastreamento de erros, relatórios de falhas e monitorização de desempenho com suporte prioritário.',
        requirements: '<2 anos de atividade. <$5M angariados. Novo cliente pago no Sentry.'
      },
      // === Ferramentas de Desenvolvimento ===
      26: {
        value: 'Até $60.000',
        description: 'Um ano gratuito mais 25% de desconto no segundo ano para a criação de ferramentas internas e dashboards.',
        requirements: '≤Series A. <$10M angariados. Fundada há menos de 10 anos. Novos clientes.'
      },
      27: {
        value: 'Até $25.000',
        description: '20 lugares GitHub Enterprise gratuitos durante 1 ano com CI/CD avançado, funcionalidades de segurança e acesso a especialistas técnicos.',
        requirements: '≤Series B. Novo no GitHub Enterprise. Via parceiro VC/aceleradora ou diretamente.'
      },
      28: {
        value: '$10.000',
        description: 'Créditos para a plataforma de pesquisa e descoberta para criar experiências de pesquisa rápidas e relevantes.',
        requirements: '<3 anos de atividade. <$5M de financiamento em equity. Novo na Algolia.'
      },
      29: {
        value: 'Até $1.000',
        description: '6 meses gratuitos do plano Business com Notion AI para colaboração de equipa e documentação.',
        requirements: '<100 colaboradores. Não ser cliente pago do Notion. E-mail empresarial.'
      },
      30: {
        value: 'Até $1.500',
        description: 'Créditos para quadro branco colaborativo e espaço de trabalho visual. Até $1.500 via referências de parceiros.',
        requirements: 'Até Series A. <7 anos de atividade. <$10M angariados. <30 colaboradores.'
      },
      32: {
        value: '50% de desconto',
        description: 'Licenças a metade do preço em até 10 lugares para toda a suite de IDEs JetBrains e ferramentas de equipa como o YouTrack.',
        requirements: '<5 anos de atividade. <100 colaboradores. Renovável anualmente até 5 anos.'
      },
      33: {
        value: '1 ano gratuito',
        description: 'Okta Identity Cloud gratuito para até 25 utilizadores e Auth0 para até 25.000 utilizadores externos durante um ano.',
        requirements: '≤25 colaboradores. Novo cliente. Preços normais após o primeiro ano.'
      },
      34: {
        value: 'Até 6 meses gratuitos',
        description: 'Ferramenta moderna de rastreamento de problemas e gestão de projetos concebida para equipas de desenvolvimento de software.',
        requirements: '<50 colaboradores. Afiliação a parceiro obrigatória.'
      },
      35: {
        value: 'Gratuito / com desconto',
        description: 'Acesso gratuito ou com desconto ao Jira, Confluence e Trello para gestão de projetos.',
        requirements: '≤$10M de financiamento. Financiada por VC ou aceleradora parceira. Novo cliente.'
      },
      // === Serviços de Base de Dados ===
      36: {
        value: 'Até $20.000',
        description: 'Créditos para a base de dados cloud Atlas com suporte técnico e acesso à MongoDB University.',
        requirements: 'Series A ou anterior. Produto baseado em software.'
      },
      37: {
        value: '$12.750',
        description: 'Créditos Capella, dias de consultoria e certificação profissional para base de dados NoSQL.',
        requirements: 'Novo cliente Couchbase Capella.'
      },
      38: {
        value: '$300',
        description: 'Alternativa open source ao Firebase com base de dados Postgres, autenticação e armazenamento.',
        requirements: 'Através do programa AWS Activate.'
      },
      // === Comunicação & Suporte ===
      42: {
        value: 'Até 95% de desconto',
        description: 'Desconto significativo na plataforma de mensagens para clientes para engagement, suporte e marketing.',
        requirements: '≤$1M de financiamento. <2 anos de atividade. <5 colaboradores. Novo cliente.'
      },
      43: {
        value: 'Até 90% de desconto',
        description: 'CRM, automação de marketing, ferramentas de vendas e apoio ao cliente a preços para startups.',
        requirements: 'Seed a Series A. Associação a parceiro ou financiamento verificável.'
      },
      45: {
        value: '6 meses gratuitos',
        description: 'Software de apoio ao cliente e help desk gratuito para startups elegíveis em fase inicial.',
        requirements: 'Novo cliente. Até Series B. <50 colaboradores.'
      },
      // === Design & Colaboração ===
      47: {
        value: 'Gratuito + descontos',
        description: 'Plataforma de design para criação de materiais de marketing, apresentações e recursos de marca.',
        requirements: 'Plano gratuito disponível. Sem programa formal para startups.'
      },
      // === Finanças & Jurídico ===
      48: {
        value: 'Gratuito',
        description: 'Gestão gratuita de cap table, emissão de equity, SAFEs e avaliações 409A para empresas em fase inicial.',
        requirements: 'Angariaram <$1M. ≤25 stakeholders. Gratuito até os limites serem excedidos.'
      },
      49: {
        value: '$150 de desconto',
        description: 'Desconto na constituição de uma Delaware C-corp com serviços bancários, fiscais e vantagens de parceiros.',
        requirements: 'Disponível em mais de 140 países. Custo de constituição de $500.'
      },
      50: {
        value: 'Vantagens de parceiros',
        description: 'Cartão empresarial sem garantia pessoal e acesso a ofertas exclusivas de parceiros.',
        requirements: 'Sediada nos EUA. EIN obrigatório. Saldo mínimo de $50K.'
      },
      51: {
        value: 'Descontos em software',
        description: 'Cartão empresarial e gestão de despesas com créditos OpenAI e descontos em software.',
        requirements: 'LLC/Corp/LP sediada nos EUA. $75K numa conta bancária empresarial nos EUA.'
      },
      // === Outros Serviços ===
      55: {
        value: '1 ano gratuito',
        description: 'Um ano gratuito do pacote de mais de 40 aplicações incluindo CRM, e-mail, gestão de projetos e RH.',
        requirements: 'Novo utilizador Zoho. Certificado DPIIT (Índia) ou parceiro. Regiões limitadas.'
      },
      56: {
        value: 'Até $9.000',
        description: 'Um ano gratuito do plano Growth para CMS headless e plataforma de conteúdos.',
        requirements: '≤20 colaboradores. ≤$5M de financiamento. Via parceiros VC/incubadora.'
      },
      57: {
        value: '$500+',
        description: 'Créditos para infraestrutura de streaming e codificação de vídeo com possibilidade de obter mais através de ligações a parceiros.',
        requirements: 'Candidatar-se. Um investidor/parceiro pode desbloquear pacotes maiores.'
      },
      // === Serviços de Base de Dados (continuação) ===
      58: {
        value: 'Até $1.000.000',
        description: 'Até $1M em créditos Snowflake gratuitos na AWS ao longo de quatro anos através do ecossistema de aceleradoras para startups.',
        requirements: 'A desenvolver na Snowflake. Através do ecossistema de aceleradoras.'
      },
      59: {
        value: 'Até $100.000',
        description: 'Créditos Postgres serverless durante 12 meses com suporte para cargas de trabalho de startups.',
        requirements: 'Candidatar-se. Avaliação contínua para startups.'
      },
      60: {
        value: 'Até $100.000',
        description: 'Créditos para serviços de dados open source geridos incluindo Kafka, Postgres, Redis e outros durante 12 meses.',
        requirements: 'Por escalões conforme fase/financiamento. Afiliação a parceiro/VC/incubadora é comum.'
      },
      61: {
        value: '6 meses gratuitos',
        description: 'Utilização gratuita do Redis cloud durante 6 meses para startups elegíveis.',
        requirements: 'Startups elegíveis. Candidatar-se para acesso.'
      },
      62: {
        value: 'Gratuito + créditos',
        description: 'Nível Standard gratuito mais suporte Pro com créditos de utilização e descontos para base de dados vetorial.',
        requirements: '<100 colaboradores. Series A ou anterior.'
      },
      63: {
        value: '$400',
        description: '$400 em créditos mais quota gratuita contínua nos níveis básicos para base de dados SQL distribuída.',
        requirements: 'Registar-se. Consultar a página de preços para mais detalhes.'
      },
      64: {
        value: 'Créditos + suporte',
        description: 'Créditos, assistência técnica e acesso à comunidade para streaming de dados em tempo real com Apache Kafka.',
        requirements: 'Candidatar-se. Programa AI Accelerator também disponível.'
      },
      // === Analítica & Monitorização (continuação) ===
      65: {
        value: 'Até $100.000',
        description: 'Créditos Grafana Cloud durante 12 meses cobrindo logs, métricas, traces, profiling e testes sintéticos.',
        requirements: 'Startups elegíveis. Candidatar-se ao programa.'
      },
      // === Ferramentas de Desenvolvimento (continuação) ===
      67: {
        value: '1 ano gratuito',
        description: 'GitLab Ultimate gratuito durante 1 ano (até 20 lugares) para startups em fase seed com descontos no segundo ano.',
        requirements: 'Seed: até $5M de financiamento. Series A/B com preços com desconto.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 de crédito válido durante 12 meses no plano Team para ferramentas de workflow de PR e revisão de código.',
        requirements: 'Candidatar-se via e-mail com detalhes da fase da empresa.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 em créditos Temporal Cloud para a plataforma de orquestração de workflows duráveis.',
        requirements: 'Startups financiadas. ≤$30M angariados.'
      },
      // === IA & Aprendizagem Automática (continuação) ===
      70: {
        value: 'Até 1.000 horas H100',
        description: 'Até 1.000 horas de computação H100 gratuitas, 1M de pedidos GPU serverless gratuitos, mais programas multi-nó.',
        requirements: 'Candidatar-se. Créditos adaptados aos objetivos e caso de utilização.'
      },
      71: {
        value: 'Créditos + descontos',
        description: 'Créditos cloud GPU, descontos em computação e suporte para startups de IA através de uma aceleradora por coortes.',
        requirements: 'Aceleradora por coortes. Candidatar-se para admissão.'
      },
      72: {
        value: 'Até $1.000.000',
        description: 'Até $1M em créditos AWS para startups selecionadas através de um programa acelerador de IA generativa de 8 semanas.',
        requirements: 'Candidatura competitiva. Programa separado do AWS Activate.'
      },
      // === Ferramentas de Desenvolvimento (continuação) ===
      74: {
        value: 'Até $500',
        description: 'Créditos para plataforma no-code de base de dados e gestão de projetos com mais de 50 modelos predefinidos.',
        requirements: 'Fase inicial. <50 colaboradores. Novo nos créditos Airtable. Até $500 via programas de parceiros.'
      },
      // === Finanças & Jurídico (continuação) ===
      75: {
        value: 'Mais de $4.000',
        description: '40% de desconto no plano Performance no primeiro ano, 20% no segundo ano, com onboarding personalizado para faturação de subscrições.',
        requirements: 'Rede de aceleradora/VC parceira. Novo cliente. Angariaram <$5M.'
      },
      // === Comunicação & Suporte (continuação) ===
      77: {
        value: '6 meses gratuitos',
        description: '6 meses de acesso gratuito a caixas de correio partilhadas, base de conhecimento, chat em direto, mensagens in-app e gestão de clientes.',
        requirements: 'Novo cliente. <$1M ARR. Startup tecnológica com menos de 2 anos. Bootstrappers são bem-vindos.'
      },
      78: {
        value: 'Até $12.025',
        description: '50% de desconto no Pro Suite com até 30 licenças gratuitas durante 1 ano, mais orientação de especialistas em IA/GTM e acesso à comunidade.',
        requirements: 'Apoiada por VC. Última ronda angariada <$3M. <30 utilizadores. Novo cliente. EUA/Canadá/EMEA.'
      },
      // === Serviços de Base de Dados (continuação) ===
      79: {
        value: 'Até $16.000',
        description: 'Até $16K em créditos AuraDB com orientação de um especialista em graph engineering, co-marketing e acesso à comunidade.',
        requirements: 'Series B ou anterior. ≤50 colaboradores. <$3M de receitas. Empresa de produto (não agências).'
      },
      80: {
        value: 'Subscrição de IA de 200 USD por mês',
        description: 'Os fundadores selecionados recebem uma subscrição de IA financiada, acesso a uma rede privada e apoio na candidatura a créditos. Os fornecedores definem os critérios.',
        requirements: 'Candidatura gratuita em qualquer fase e país. A participação requer um acordo separado com uma proposta de cedência de 7% do capital da empresa.'
      }
    },
    nl: {
      // === Cloudinfrastructuur ===
      1: {
        value: 'Tot $350.000',
        description: 'Tot $350K aan cloudtegoed over twee jaar, plus Firebase-toegang en technische ondersteuning voor in aanmerking komende startups.',
        requirements: 'Seed tot Series A. Tot $350K voor AI-gerichte startups.'
      },
      2: {
        value: 'Tot $250.000',
        description: 'Tegoed voor Workers, Pages, R2-opslag en D1-database voor maximaal 3 domeinen.',
        requirements: '$50K\u2013$5M opgehaald. Affiliatie met accelerator/partner. Softwareproduct vereist.'
      },
      3: {
        value: 'Tot $150.000',
        description: 'Azure-tegoed plus GitHub Enterprise (20 licenties), Microsoft 365, Visual Studio en OpenAI-tegoed.',
        requirements: 'Alle stadia welkom. Niet-beursgenoteerd. Geen financieringsvereiste voor het basispakket.'
      },
      4: {
        value: 'Tot $120.000',
        description: 'Cloudtegoed voor meer dan 130 IBM Cloud-diensten met toegang tot Watson AI API\'s en technische ondersteuning.',
        requirements: 'Vroege fase, niet-beursgenoteerd. Bouwend op IBM Cloud.'
      },
      5: {
        value: 'Tot $120.000',
        description: 'Gestaffeld cloudtegoed ($1K Launcher, $20K Gold, tot $100K Diamond) voor rekenkracht, opslag, AI en meer.',
        requirements: 'Voorstel voor cloudgebruik vereist. Maximaal $120K aan tegoed gedurende de looptijd.'
      },
      6: {
        value: 'Tot $120.000',
        description: 'Cloudtegoed voor Linode VM\'s, GPU\'s en opslag met architectuurbegeleiding. Doorlopende kortingen in jaar 2\u20133.',
        requirements: 'Tot Series B. Nieuw bij Akamai. Eenvoudige online aanmelding.'
      },
      7: {
        value: 'Tot $100.000',
        description: 'Tegoed voor EC2, S3, Lambda, RDS, DynamoDB en de meeste AWS-diensten met technische ondersteuning.',
        requirements: 'Pre-Series B. Opgericht minder dan 10 jaar geleden. $1K zelfservice of tot $100K via partner.'
      },
      8: {
        value: 'Tot $100.000',
        description: 'Infrastructuurtegoed voor Droplets, Kubernetes, beheerde databases en objectopslag.',
        requirements: 'Series A of lager. \u226410M opgehaald. Zakelijk e-mailadres vereist.'
      },
      9: {
        value: 'Tot \u20AC100.000',
        description: 'Europees cloudinfrastructuurtegoed met 6 uur toegewijde technische ondersteuning.',
        requirements: 'Vroege fase (START: \u20AC10K) of Series A+ (SCALE: tot \u20AC100K).'
      },
      10: {
        value: 'Tot $100.000',
        description: 'Cloudtegoedvouchers plus 40% korting op VM-aankopen in het eerste jaar, met technische training en marketingondersteuning.',
        requirements: 'Zelfgefinancierde en door VC gesteunde startups. Hoger tegoed via partner-VC\'s.'
      },
      11: {
        value: 'Tot \u20AC36.000',
        description: 'Europees cloudtegoed met tot 80% gebruiksdekking voor scale-ups en tot 5 jaar voordelen voor vroege deelnemers.',
        requirements: 'MVP tot Series A+. Tegoed gestaffeld per fase (\u20AC1K vroeg, \u20AC3,6K seed, \u20AC36K groei).'
      },
      12: {
        value: '$500 + 70% korting',
        description: '$500 aan initi\u00EBle OCI-tegoeden plus 70% korting op Oracle Cloud-diensten gedurende twee jaar, met mentorschap en migratieondersteuning.',
        requirements: 'Elk stadium wereldwijd (B2B of B2C). Geen aandelenafstand.'
      },
      13: {
        value: 'Varieert per partner',
        description: 'Frontend-cloudplatformtegoed inclusief automatische schaalbaarheid en edge-functies.',
        requirements: 'Seed tot Series A. Via VC/accelerator-partner.'
      },
      // === AI & Machine Learning ===
      14: {
        value: '$25.000',
        description: 'Claude API-tegoed met voorrangslimieten en toegang tot exclusieve oprichtersevenementen.',
        requirements: 'Vroege fase. Gesteund door partner-VC.'
      },
      15: {
        value: '$5.000',
        description: 'API-tegoed voor AI-gestuurde onderzoeks- en informatiewinningmogelijkheden.',
        requirements: 'Via partnerprogramma\'s. Neem contact op voor details.'
      },
      16: {
        value: '~$4.000+',
        description: '33 miljoen tekens Scale-tier toegang voor tekst-naar-spraak en stemklonen gedurende 12 maanden.',
        requirements: '<25 werknemers. Product met inkomsten. Zakelijk e-mailadres.'
      },
      17: {
        value: 'Tot $2.500',
        description: 'Tegoed voor GPT-4, GPT-4o, DALL-E en andere modellen via partnerprogramma\'s.',
        requirements: 'Via VC, Microsoft for Startups of partnerprogramma\'s.'
      },
      18: {
        value: 'Gratis + kortingen',
        description: 'GPU-cloudtegoed, Deep Learning Institute-training, voorkeursprijzen voor hardware, VC-netwerken en co-marketing.',
        requirements: 'AI-gerichte startups in elk stadium. Gratis deelname.'
      },
      19: {
        value: '~25% korting',
        description: 'Gereduceerde API-prijzen voor NLP- en grote taalmodeldiensten met implementatiebegeleiding.',
        requirements: 'Startups in de vroege fase die NLP inzetten. Rechtstreeks aanmelden of via partneraccelerators.'
      },
      // === Analyse & Monitoring ===
      20: {
        value: 'Tot $100.000',
        description: 'Volledig observabiliteitsplatform 1 jaar gratis: infrastructuurmonitoring, APM, logs en beveiliging zonder functielimieten.',
        requirements: 'Series A of eerder. Nieuw bij Datadog. Doorverwijzing van partner-VC/accelerator.'
      },
      21: {
        value: '$50.000+',
        description: 'Een jaar gratis Growth-plan met tot 1,2 miljard events, experimenten, sessieopnames en levenslang gereduceerde prijzen.',
        requirements: 'Nieuwe klant. <$10M opgehaald. <20 werknemers, of partnergeaffilieerd.'
      },
      22: {
        value: '$50.000',
        description: 'Een jaar gratis Growth-plan met productanalyse en sessieopnames voor maximaal 500K sessies.',
        requirements: '<5 jaar oud. \u22648M financiering. Moet binnen 90 dagen ge\u00EFmplementeerd worden.'
      },
      23: {
        value: '$50.000',
        description: 'Alles-in-\u00E9\u00E9n analyse, sessieopnames, feature flags, A/B-testen en enqu\u00EAtes.',
        requirements: '<2 jaar oud. <$5M opgehaald. Automatisch goedgekeurd.'
      },
      24: {
        value: '$25.000',
        description: 'Volledige Team Plan-toegang voor klantdataplatform dat 450+ apps verbindt.',
        requirements: '<24 maanden oud. <$5M financiering. Nieuw bij Segment.'
      },
      25: {
        value: 'Tot $5.000',
        description: 'Tegoed voor foutopsporing, crashrapportage en prestatiemonitoring met prioriteitsondersteuning.',
        requirements: '<2 jaar oud. <$5M opgehaald. Nieuw bij betaald Sentry.'
      },
      // === Ontwikkelaarstools ===
      26: {
        value: 'Tot $60.000',
        description: 'Een jaar gratis plus 25% korting op het tweede jaar voor het bouwen van interne tools en dashboards.',
        requirements: '\u2264Series A. <$10M opgehaald. Opgericht minder dan 10 jaar geleden. Nieuwe klanten.'
      },
      27: {
        value: 'Tot $25.000',
        description: '20 licenties GitHub Enterprise gratis voor 1 jaar met geavanceerde CI/CD, beveiligingsfuncties en toegang tot technische experts.',
        requirements: '\u2264Series B. Nieuw bij GitHub Enterprise. Via partner-VC/accelerator of rechtstreeks.'
      },
      28: {
        value: '$10.000',
        description: 'Tegoed voor zoek- en ontdekkingsplatform om snelle, relevante zoekervaringen te bouwen.',
        requirements: '<3 jaar oud. <$5M aandelenfinanciering. Nieuw bij Algolia.'
      },
      29: {
        value: 'Tot $1.000',
        description: '6 maanden gratis Business Plan met Notion AI voor teamsamenwerking en documentatie.',
        requirements: '<100 werknemers. Niet-betalende Notion-klant. Zakelijk e-mailadres.'
      },
      30: {
        value: 'Tot $1.500',
        description: 'Tegoed voor collaboratief whiteboarden en visueel werkruimteplatform. Tot $1.500 via partnerdoorverwijzingen.',
        requirements: 'Tot Series A. <7 jaar oud. <$10M opgehaald. <30 werknemers.'
      },
      32: {
        value: '50% korting',
        description: 'Halve prijs op licenties voor maximaal 10 gebruikers voor de volledige JetBrains IDE-suite en teamtools zoals YouTrack.',
        requirements: '<5 jaar oud. <100 werknemers. Jaarlijks verlengbaar tot 5 jaar.'
      },
      33: {
        value: '1 jaar gratis',
        description: 'Gratis Okta Identity Cloud voor maximaal 25 gebruikers en Auth0 voor maximaal 25.000 externe gebruikers gedurende \u00E9\u00E9n jaar.',
        requirements: '\u226425 werknemers. Nieuwe klant. Standaardtarief na 1 jaar.'
      },
      34: {
        value: 'Tot 6 maanden gratis',
        description: 'Moderne issue-tracking en projectmanagementtool gebouwd voor softwareteams.',
        requirements: '<50 werknemers. Partneraffiliatie vereist.'
      },
      35: {
        value: 'Gratis / met korting',
        description: 'Gratis of gereduceerde toegang tot Jira, Confluence en Trello voor projectmanagement.',
        requirements: '\u226410M financiering. Door VC gefinancierd of partneraccelerator. Nieuwe klant.'
      },
      // === Databasediensten ===
      36: {
        value: 'Tot $20.000',
        description: 'Atlas-clouddatabasetegoed met technische ondersteuning en toegang tot MongoDB University.',
        requirements: 'Series A of eerder. Softwaregebaseerd product.'
      },
      37: {
        value: '$12.750',
        description: 'Capella-tegoed, adviesdagen en professionele certificering voor NoSQL-database.',
        requirements: 'Nieuwe Couchbase Capella-klant.'
      },
      38: {
        value: '$300',
        description: 'Open-source Firebase-alternatief met Postgres-database, authenticatie en opslag.',
        requirements: 'Via het AWS Activate-programma.'
      },
      // === Communicatie & Ondersteuning ===
      42: {
        value: 'Tot 95% korting',
        description: 'Hoge korting op klantberichtenplatform voor engagement, ondersteuning en marketing.',
        requirements: '\u2264$1M financiering. <2 jaar oud. <5 werknemers. Nieuwe klant.'
      },
      43: {
        value: 'Tot 90% korting',
        description: 'CRM, marketingautomatisering, verkoop- en klantenservicetools tegen startupprijzen.',
        requirements: 'Seed tot Series A. Partnerassociatie of verifieerbare financiering.'
      },
      45: {
        value: '6 maanden gratis',
        description: 'Klantenservice- en helpdesksoftware gratis voor in aanmerking komende startups in de vroege fase.',
        requirements: 'Nieuwe klant. Tot Series B. <50 werknemers.'
      },
      // === Design & Samenwerking ===
      47: {
        value: 'Gratis + kortingen',
        description: 'Designplatform voor het maken van marketingmateriaal, presentaties en merkuitingen.',
        requirements: 'Gratis tier beschikbaar. Geen formeel startupprogramma.'
      },
      // === Financieel & Juridisch ===
      48: {
        value: 'Gratis',
        description: 'Gratis cap table-beheer, aandelenuitgifte, SAFE\'s en 409A-waarderingen voor bedrijven in de vroege fase.',
        requirements: '<$1M opgehaald. \u226425 aandeelhouders. Gratis tot drempelwaarden overschreden worden.'
      },
      49: {
        value: '$150 korting',
        description: 'Gereduceerde Delaware C-corp oprichting met bankieren, belasting- en partnervoordelen.',
        requirements: 'Beschikbaar in meer dan 140 landen. $500 oprichtingskosten.'
      },
      50: {
        value: 'Partnervoordelen',
        description: 'Zakelijke creditcard zonder persoonlijke garantie en toegang tot exclusieve partnerdeals.',
        requirements: 'Gevestigd in de VS. EIN vereist. Minimaal $50K kassaldo.'
      },
      51: {
        value: 'Softwarekortingen',
        description: 'Zakelijke creditcard en onkostenbeheer met OpenAI-tegoed en softwarekortingen.',
        requirements: 'In de VS gevestigde LLC/Corp/LP. $75K op een Amerikaanse zakelijke bankrekening.'
      },
      // === Overige Diensten ===
      55: {
        value: '1 jaar gratis',
        description: 'Gratis jaar van 40+ applicatiebundel inclusief CRM, e-mail, projectmanagement en HR.',
        requirements: 'Nieuwe Zoho-gebruiker. DPIIT-certificaat (India) of partner. Beperkte regio\'s.'
      },
      56: {
        value: 'Tot $9.000',
        description: 'Een jaar gratis Growth-plan voor headless CMS en contentplatform.',
        requirements: '\u226420 werknemers. \u2264$5M financiering. Via VC/incubator-partners.'
      },
      57: {
        value: '$500+',
        description: 'Tegoed voor videostreaming- en encodinginfrastructuur met mogelijkheid tot meer via partnerverbindingen.',
        requirements: 'Aanmelden. Investeerder/partner kan grotere pakketten vrijgeven.'
      },
      // === Databasediensten (vervolg) ===
      58: {
        value: 'Tot $1.000.000',
        description: 'Tot $1M aan gratis Snowflake-tegoed op AWS over vier jaar via het startup-accelerator-ecosysteem.',
        requirements: 'Bouwend op Snowflake. Via het accelerator-ecosysteem.'
      },
      59: {
        value: 'Tot $100.000',
        description: 'Serverless Postgres-tegoed voor 12 maanden met ondersteuning voor startup-workloads.',
        requirements: 'Aanmelden. Doorlopende beoordeling voor startups.'
      },
      60: {
        value: 'Tot $100.000',
        description: 'Tegoed voor beheerde open-source datadiensten waaronder Kafka, Postgres, Redis en meer gedurende 12 maanden.',
        requirements: 'Gestaffeld per fase/financiering. Partner/VC/incubator-affiliatie gebruikelijk.'
      },
      61: {
        value: '6 maanden gratis',
        description: 'Gratis Redis-cloudgebruik gedurende 6 maanden voor in aanmerking komende startups.',
        requirements: 'In aanmerking komende startups. Aanmelden voor toegang.'
      },
      62: {
        value: 'Gratis + tegoed',
        description: 'Gratis Standard-tier plus Pro-ondersteuning met gebruikstegoed en kortingen voor vectordatabase.',
        requirements: '<100 werknemers. Series A of eerder.'
      },
      63: {
        value: '$400',
        description: '$400 aan tegoed plus doorlopende gratis toewijzing op basistiers voor gedistribueerde SQL-database.',
        requirements: 'Registreer. Zie de prijspagina voor details.'
      },
      64: {
        value: 'Tegoed + ondersteuning',
        description: 'Tegoed, technische hulp en communitytoegang voor realtime datastreaming met Apache Kafka.',
        requirements: 'Aanmelden. AI Accelerator-track ook beschikbaar.'
      },
      // === Analyse & Monitoring (vervolg) ===
      65: {
        value: 'Tot $100.000',
        description: 'Grafana Cloud-tegoed voor 12 maanden voor logs, metrics, traces, profiling en synthetische monitoring.',
        requirements: 'In aanmerking komende startups. Aanmelden voor het programma.'
      },
      // === Ontwikkelaarstools (vervolg) ===
      67: {
        value: '1 jaar gratis',
        description: 'GitLab Ultimate gratis voor 1 jaar (tot 20 licenties) voor seed-fase startups met kortingen in jaar 2.',
        requirements: 'Seed: tot $5M financiering. Series A/B krijgen gereduceerde prijzen.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 tegoed geldig voor 12 maanden op het Team-plan voor PR- en code-review werkstroomtools.',
        requirements: 'Aanmelden per e-mail met details over het bedrijfsstadium.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 aan Temporal Cloud-tegoed voor duurzaam werkstroomorkestratieplatform.',
        requirements: 'Gefinancierde startups. \u2264$30M opgehaald.'
      },
      // === AI & Machine Learning (vervolg) ===
      70: {
        value: 'Tot 1.000 H100-uren',
        description: 'Tot 1.000 gratis H100-rekenuren, 1M gratis serverless GPU-verzoeken, plus multi-node tracks.',
        requirements: 'Aanmelden. Tegoed afgestemd op doelen/gebruik.'
      },
      71: {
        value: 'Tegoed + kortingen',
        description: 'GPU-cloudtegoed, rekenkortingen en ondersteuning voor AI-startups via een cohortgebaseerd acceleratorprogramma.',
        requirements: 'Cohortgebaseerd acceleratorprogramma. Aanmelden voor toelating.'
      },
      72: {
        value: 'Tot $1.000.000',
        description: 'Tot $1M aan AWS-tegoed voor geselecteerde startups via een 8-weeks generatief AI-acceleratorprogramma.',
        requirements: 'Competitieve aanmelding. Los van AWS Activate.'
      },
      // === Ontwikkelaarstools (vervolg) ===
      74: {
        value: 'Tot $500',
        description: 'Tegoed voor no-code database- en projectmanagementplatform met meer dan 50 kant-en-klare sjablonen.',
        requirements: 'Vroege fase. <50 werknemers. Nieuw bij Airtable-tegoed. Tot $500 via partnerprogramma\'s.'
      },
      // === Financieel & Juridisch (vervolg) ===
      75: {
        value: 'Meer dan $4.000',
        description: '40% korting op het Performance-plan in jaar 1, 20% korting in jaar 2, met persoonlijke onboarding voor abonnementsfacturering.',
        requirements: 'Partneraccelerator/VC-netwerk. Nieuwe klant. <$5M opgehaald.'
      },
      // === Communicatie & Ondersteuning (vervolg) ===
      77: {
        value: '6 maanden gratis',
        description: '6 maanden gratis toegang tot gedeelde inboxen, kennisbank, livechat, in-app berichten en klantbeheer.',
        requirements: 'Nieuwe klant. <$1M ARR. Techstartup jonger dan 2 jaar. Bootstrappers welkom.'
      },
      78: {
        value: 'Tot $12.025',
        description: '50% korting op Pro Suite met tot 30 gratis licenties gedurende 1 jaar, plus begeleiding door AI/GTM-experts en communitytoegang.',
        requirements: 'Door VC gesteund. Laatste ronde <$3M opgehaald. <30 gebruikers. Nieuwe klant. VS/Canada/EMEA.'
      },
      // === Databasediensten (vervolg) ===
      79: {
        value: 'Tot $16.000',
        description: 'Tot $16K aan AuraDB-tegoed met begeleiding door een graph-engineer, co-marketing en communitytoegang.',
        requirements: 'Series B of eerder. \u226450 werknemers. <$3M omzet. Productbedrijf (geen bureaus).'
      },
      80: {
        value: 'AI-abonnement van 200 USD per maand',
        description: 'Geselecteerde oprichters krijgen hun AI-abonnement vergoed, krijgen toegang tot een besloten netwerk en hulp bij het aanvragen van tegoeden. De aanbieders bepalen de voorwaarden.',
        requirements: 'Gratis aanmelden vanuit elk land en in elke fase. Deelname vereist een aparte overeenkomst met een voorgesteld aandelenbelang van 7%.'
      }
    },
    da: {
      // === Cloudinfrastruktur ===
      1: {
        value: 'Op til $350.000',
        description: 'Op til $350K i cloud-kreditter over to \u00E5r, plus Firebase-adgang og teknisk support til kvalificerede startups.',
        requirements: 'Seed til Series A. Op til $350K for AI-fokuserede startups.'
      },
      2: {
        value: 'Op til $250.000',
        description: 'Kreditter til Workers, Pages, R2-lagring og D1-database for op til 3 dom\u00E6ner.',
        requirements: '$50K\u2013$5M rejst. Accelerator-/partnertilknytning. Softwareprodukt p\u00E5kr\u00E6vet.'
      },
      3: {
        value: 'Op til $150.000',
        description: 'Azure-kreditter plus GitHub Enterprise (20 pladser), Microsoft 365, Visual Studio og OpenAI-kreditter.',
        requirements: 'Alle stadier velkomne. Privatejet. Intet finansieringskrav for basispakken.'
      },
      4: {
        value: 'Op til $120.000',
        description: 'Cloud-kreditter til over 130 IBM Cloud-tjenester med adgang til Watson AI API\'er og teknisk support.',
        requirements: 'Tidlig fase, privatejet. Bygger p\u00E5 IBM Cloud.'
      },
      5: {
        value: 'Op til $120.000',
        description: 'Differentierede cloud-kreditter ($1K Launcher, $20K Gold, op til $100K Diamond) til beregning, lagring, AI og mere.',
        requirements: 'Skal indsende forslag til cloud-forbrug. Kreditter begr\u00E6nset til $120K i alt.'
      },
      6: {
        value: 'Op til $120.000',
        description: 'Cloud-kreditter til Linode VM\'er, GPU\'er og lagring med arkitekturvejledning. Fortsatte rabatter i \u00E5r 2\u20133.',
        requirements: 'Op til Series B. Ny hos Akamai. Enkel online ans\u00F8gning.'
      },
      7: {
        value: 'Op til $100.000',
        description: 'Kreditter til EC2, S3, Lambda, RDS, DynamoDB og de fleste AWS-tjenester med teknisk support.',
        requirements: 'Pre-Series B. Grundlagt for <10 \u00E5r siden. $1K selvbetjening eller op til $100K via partner.'
      },
      8: {
        value: 'Op til $100.000',
        description: 'Infrastrukturkreditter til Droplets, Kubernetes, administrerede databaser og objektlagring.',
        requirements: 'Series A eller tidligere. \u226410M rejst. Erhvervs-e-mail p\u00E5kr\u00E6vet.'
      },
      9: {
        value: 'Op til \u20AC100.000',
        description: 'Europ\u00E6isk cloudinfrastruktur-kreditter med 6 timers dedikeret teknisk support.',
        requirements: 'Tidlig fase (START: \u20AC10K) eller Series A+ (SCALE: op til \u20AC100K).'
      },
      10: {
        value: 'Op til $100.000',
        description: 'Cloud-kreditkuponer plus 40% rabat p\u00E5 VM-k\u00F8b i det f\u00F8rste \u00E5r, med teknisk tr\u00E6ning og marketingsupport.',
        requirements: 'Selvfinansierede og VC-st\u00F8ttede startups. H\u00F8jere kreditter via partner-VC\'er.'
      },
      11: {
        value: 'Op til \u20AC36.000',
        description: 'Europ\u00E6isk cloud-kreditter med op til 80% brugsd\u00E6kning for scale-ups og op til 5 \u00E5rs fordele for tidlige deltagere.',
        requirements: 'MVP til Series A+. Kreditter differentieret efter fase (\u20AC1K tidlig, \u20AC3,6K seed, \u20AC36K v\u00E6kst).'
      },
      12: {
        value: '$500 + 70% rabat',
        description: '$500 i indledende OCI-kreditter plus 70% rabat p\u00E5 Oracle Cloud-tjenester i to \u00E5r, med mentorskab og migreringssupport.',
        requirements: 'Alle stadier verden over (B2B eller B2C). Ingen egenkapitalafgivelse.'
      },
      13: {
        value: 'Varierer efter partner',
        description: 'Frontend-cloudplatform-kreditter inklusive automatisk skalering og edge-funktioner.',
        requirements: 'Seed til Series A. Via VC/accelerator-partner.'
      },
      // === AI & Maskinl\u00E6ring ===
      14: {
        value: '$25.000',
        description: 'Claude API-kreditter med prioriterede hastighedsgr\u00E6nser og adgang til eksklusive stifterarrangementer.',
        requirements: 'Tidlig fase. St\u00F8ttet af partner-VC.'
      },
      15: {
        value: '$5.000',
        description: 'API-kreditter til AI-drevet forskning og informationsindhentning.',
        requirements: 'Via partnerprogrammer. Kontakt for detaljer.'
      },
      16: {
        value: '~$4.000+',
        description: '33 millioner tegn Scale-tier adgang til tekst-til-tale og stemmekloning over 12 m\u00E5neder.',
        requirements: '<25 medarbejdere. Produkt med indtjening. Erhvervs-e-mail.'
      },
      17: {
        value: 'Op til $2.500',
        description: 'Kreditter til GPT-4, GPT-4o, DALL-E og andre modeller via partnerprogrammer.',
        requirements: 'Via VC, Microsoft for Startups eller partnerprogrammer.'
      },
      18: {
        value: 'Gratis + rabatter',
        description: 'GPU-cloud-kreditter, Deep Learning Institute-tr\u00E6ning, foretrukne hardwarepriser, VC-netv\u00E6rk og co-marketing.',
        requirements: 'AI-fokuserede startups i alle stadier. Gratis at deltage.'
      },
      19: {
        value: '~25% rabat',
        description: 'Reducerede API-priser for NLP- og store sprogmodel-tjenester med implementeringsvejledning.',
        requirements: 'Startups i tidlig fase, der anvender NLP. Ans\u00F8g direkte eller via partneracceleratorer.'
      },
      // === Analyse & Overv\u00E5gning ===
      20: {
        value: 'Op til $100.000',
        description: 'Fuld observerbarhedsplatform gratis i 1 \u00E5r: infrastrukturovev\u00E5gning, APM, logs og sikkerhed uden funktionsbegr\u00E6nsninger.',
        requirements: 'Series A eller tidligere. Ny hos Datadog. Henvisning fra partner-VC/accelerator.'
      },
      21: {
        value: '$50.000+',
        description: 'Et \u00E5r gratis Growth-plan med op til 1,2 milliarder events, eksperimenter, sessionsgenafspilning og livslange rabatpriser.',
        requirements: 'Ny kunde. <$10M rejst. <20 medarbejdere, eller partnertilknyttet.'
      },
      22: {
        value: '$50.000',
        description: 'Et \u00E5r gratis Growth-plan med produktanalyse og sessionsgenafspilning for op til 500K sessioner.',
        requirements: '<5 \u00E5r gammel. \u22648M i finansiering. Skal implementeres inden for 90 dage.'
      },
      23: {
        value: '$50.000',
        description: 'Alt-i-\u00E9n analyse, sessionsgenafspilning, feature flags, A/B-test og sp\u00F8rgeskemaer.',
        requirements: '<2 \u00E5r gammel. <$5M rejst. Automatisk godkendt.'
      },
      24: {
        value: '$25.000',
        description: 'Fuld Team Plan-adgang til kundedataplatform, der forbinder over 450 apps.',
        requirements: '<24 m\u00E5neder gammel. <$5M i finansiering. Ny hos Segment.'
      },
      25: {
        value: 'Op til $5.000',
        description: 'Kreditter til fejlsporing, nedbrudsrapportering og ydeevneoverv\u00E5gning med prioriteret support.',
        requirements: '<2 \u00E5r gammel. <$5M rejst. Ny hos betalt Sentry.'
      },
      // === Udviklingsv\u00E6rkt\u00F8jer ===
      26: {
        value: 'Op til $60.000',
        description: 'Et \u00E5r gratis plus 25% rabat p\u00E5 det andet \u00E5r til opbygning af interne v\u00E6rkt\u00F8jer og dashboards.',
        requirements: '\u2264Series A. <$10M rejst. Grundlagt for <10 \u00E5r siden. Nye kunder.'
      },
      27: {
        value: 'Op til $25.000',
        description: '20 pladser GitHub Enterprise gratis i 1 \u00E5r med avanceret CI/CD, sikkerhedsfunktioner og adgang til tekniske eksperter.',
        requirements: '\u2264Series B. Ny hos GitHub Enterprise. Via partner-VC/accelerator eller direkte.'
      },
      28: {
        value: '$10.000',
        description: 'Kreditter til s\u00F8ge- og opdagelsesplatform til opbygning af hurtige, relevante s\u00F8geoplevelser.',
        requirements: '<3 \u00E5r gammel. <$5M egenkapitalfinansiering. Ny hos Algolia.'
      },
      29: {
        value: 'Op til $1.000',
        description: '6 m\u00E5neder gratis Business Plan med Notion AI til teamsamarbejde og dokumentation.',
        requirements: '<100 medarbejdere. Ikke-betalende Notion-kunde. Erhvervs-e-mail.'
      },
      30: {
        value: 'Op til $1.500',
        description: 'Kreditter til kollaborativ whiteboarding og visuel arbejdspladsplatform. Op til $1.500 via partnerhenvisninger.',
        requirements: 'Op til Series A. <7 \u00E5r gammel. <$10M rejst. <30 medarbejdere.'
      },
      32: {
        value: '50% rabat',
        description: 'Halv pris p\u00E5 licenser til op til 10 pladser for den fulde JetBrains IDE-suite og teamv\u00E6rkt\u00F8jer som YouTrack.',
        requirements: '<5 \u00E5r gammel. <100 medarbejdere. Kan fornyes \u00E5rligt i op til 5 \u00E5r.'
      },
      33: {
        value: '1 \u00E5r gratis',
        description: 'Gratis Okta Identity Cloud til op til 25 brugere og Auth0 til op til 25.000 eksterne brugere i \u00E9t \u00E5r.',
        requirements: '\u226425 medarbejdere. Ny kunde. Standardpris efter 1 \u00E5r.'
      },
      34: {
        value: 'Op til 6 m\u00E5neder gratis',
        description: 'Moderne issue tracking og projektstyringsv\u00E6rkt\u00F8j bygget til softwareteams.',
        requirements: '<50 medarbejdere. Partnertilknytning p\u00E5kr\u00E6vet.'
      },
      35: {
        value: 'Gratis / med rabat',
        description: 'Gratis eller nedsat adgang til Jira, Confluence og Trello til projektstyring.',
        requirements: '\u226410M i finansiering. VC-finansieret eller partneraccelerator. Ny kunde.'
      },
      // === Databasetjenester ===
      36: {
        value: 'Op til $20.000',
        description: 'Atlas cloud-databasekreditter med teknisk support og adgang til MongoDB University.',
        requirements: 'Series A eller tidligere. Softwarebaseret produkt.'
      },
      37: {
        value: '$12.750',
        description: 'Capella-kreditter, konsulentdage og professionel certificering for NoSQL-database.',
        requirements: 'Ny Couchbase Capella-kunde.'
      },
      38: {
        value: '$300',
        description: 'Open source Firebase-alternativ med Postgres-database, autentificering og lagring.',
        requirements: 'Via AWS Activate-programmet.'
      },
      // === Kommunikation & Support ===
      42: {
        value: 'Op til 95% rabat',
        description: 'Stor rabat p\u00E5 kundebeskedplatform til engagement, support og marketing.',
        requirements: '\u2264$1M i finansiering. <2 \u00E5r gammel. <5 medarbejdere. Ny kunde.'
      },
      43: {
        value: 'Op til 90% rabat',
        description: 'CRM, marketingautomatisering, salgs- og kundeservicev\u00E6rkt\u00F8jer til startuppriser.',
        requirements: 'Seed til Series A. Partnertilknytning eller verificerbar finansiering.'
      },
      45: {
        value: '6 m\u00E5neder gratis',
        description: 'Kundeservice- og helpdesk-software gratis for kvalificerede startups i tidlig fase.',
        requirements: 'Ny kunde. Op til Series B. <50 medarbejdere.'
      },
      // === Design & Samarbejde ===
      47: {
        value: 'Gratis + rabatter',
        description: 'Designplatform til oprettelse af marketingmaterialer, pr\u00E6sentationer og brandaktiver.',
        requirements: 'Gratis niveau tilg\u00E6ngeligt. Intet formelt startupprogram.'
      },
      // === Finans & Jura ===
      48: {
        value: 'Gratis',
        description: 'Gratis cap table-styring, aktieudstedelse, SAFE\'er og 409A-vurderinger for virksomheder i tidlig fase.',
        requirements: 'Rejst <$1M. \u226425 interessenter. Gratis indtil t\u00E6rskelv\u00E6rdier overskrides.'
      },
      49: {
        value: '$150 rabat',
        description: 'Nedsat Delaware C-corp stiftelse med bankforbindelse, skat og partnerfordele.',
        requirements: 'Tilg\u00E6ngelig i over 140 lande. $500 i stiftelsesgebyr.'
      },
      50: {
        value: 'Partnerfordele',
        description: 'Erhvervskreditkort uden personlig kaution og adgang til eksklusive partnertilbud.',
        requirements: 'USA-baseret. EIN p\u00E5kr\u00E6vet. Minimum $50K i kassebeholdning.'
      },
      51: {
        value: 'Softwarerabatter',
        description: 'Erhvervskreditkort og udgiftsstyring med OpenAI-kreditter og softwarerabatter.',
        requirements: 'USA-baseret LLC/Corp/LP. $75K p\u00E5 en amerikansk erhvervsbankkonto.'
      },
      // === \u00D8vrige Tjenester ===
      55: {
        value: '1 \u00E5r gratis',
        description: 'Gratis \u00E5r med 40+ applikationspakke inklusive CRM, e-mail, projektstyring og HR.',
        requirements: 'Ny Zoho-bruger. DPIIT-certifikat (Indien) eller partner. Begr\u00E6nsede regioner.'
      },
      56: {
        value: 'Op til $9.000',
        description: 'Et \u00E5r gratis Growth-plan for headless CMS og indholdsplatform.',
        requirements: '\u226420 medarbejdere. \u2264$5M i finansiering. Via VC/inkubator-partnere.'
      },
      57: {
        value: '$500+',
        description: 'Kreditter til videostreaming- og kodningsinfrastruktur med mulighed for mere via partnerforbindelser.',
        requirements: 'Ans\u00F8g. Investor/partner kan frigive st\u00F8rre pakker.'
      },
      // === Databasetjenester (fortsat) ===
      58: {
        value: 'Op til $1.000.000',
        description: 'Op til $1M i gratis Snowflake-kreditter p\u00E5 AWS over fire \u00E5r via startup-accelerator-\u00F8kosystemet.',
        requirements: 'Bygger p\u00E5 Snowflake. Via accelerator-\u00F8kosystemet.'
      },
      59: {
        value: 'Op til $100.000',
        description: 'Serverless Postgres-kreditter over 12 m\u00E5neder med support til startup-arbejdsbelastninger.',
        requirements: 'Ans\u00F8g. L\u00F8bende vurdering for startups.'
      },
      60: {
        value: 'Op til $100.000',
        description: 'Kreditter til administrerede open source-datatjenester inklusive Kafka, Postgres, Redis og mere over 12 m\u00E5neder.',
        requirements: 'Differentieret efter fase/finansiering. Partner/VC/inkubator-tilknytning almindelig.'
      },
      61: {
        value: '6 m\u00E5neder gratis',
        description: 'Gratis Redis-cloudforbrug i 6 m\u00E5neder for kvalificerede startups.',
        requirements: 'Kvalificerede startups. Ans\u00F8g om adgang.'
      },
      62: {
        value: 'Gratis + kreditter',
        description: 'Gratis Standard-niveau plus Pro-support med forbrugskreditter og rabatter til vektordatabase.',
        requirements: '<100 medarbejdere. Series A eller tidligere.'
      },
      63: {
        value: '$400',
        description: '$400 i kreditter plus l\u00F8bende gratis tildeling p\u00E5 basisniveauer for distribueret SQL-database.',
        requirements: 'Tilmeld dig. Se prissiden for detaljer.'
      },
      64: {
        value: 'Kreditter + support',
        description: 'Kreditter, teknisk hj\u00E6lp og f\u00E6llesskabsadgang til realtids-datastreaming med Apache Kafka.',
        requirements: 'Ans\u00F8g. AI Accelerator-spor ogs\u00E5 tilg\u00E6ngeligt.'
      },
      // === Analyse & Overv\u00E5gning (fortsat) ===
      65: {
        value: 'Op til $100.000',
        description: 'Grafana Cloud-kreditter i 12 m\u00E5neder til logs, metrikker, traces, profilering og syntetisk overv\u00E5gning.',
        requirements: 'Kvalificerede startups. Ans\u00F8g om programmet.'
      },
      // === Udviklingsv\u00E6rkt\u00F8jer (fortsat) ===
      67: {
        value: '1 \u00E5r gratis',
        description: 'GitLab Ultimate gratis i 1 \u00E5r (op til 20 pladser) for seed-fase startups med rabatter i \u00E5r 2.',
        requirements: 'Seed: op til $5M i finansiering. Series A/B f\u00E5r nedsat pris.'
      },
      68: {
        value: '$1.500',
        description: '$1.500 kredit gyldig i 12 m\u00E5neder p\u00E5 Team-planen til PR- og code review-arbejdsgangsv\u00E6rkt\u00F8jer.',
        requirements: 'Ans\u00F8g via e-mail med oplysninger om virksomhedens stadie.'
      },
      69: {
        value: '$6.000',
        description: '$6.000 i Temporal Cloud-kreditter til holdbar workflow-orkestreringsplatform.',
        requirements: 'Finansierede startups. \u2264$30M rejst.'
      },
      // === AI & Maskinl\u00E6ring (fortsat) ===
      70: {
        value: 'Op til 1.000 H100-timer',
        description: 'Op til 1.000 gratis H100-beregningstimer, 1M gratis serverless GPU-foresp\u00F8rgsler, plus multi-node-spor.',
        requirements: 'Ans\u00F8g. Kreditter tilpasset m\u00E5l/brugssituation.'
      },
      71: {
        value: 'Kreditter + rabatter',
        description: 'GPU-cloud-kreditter, beregningsrabatter og support til AI-startups via et kohortebaseret acceleratorprogram.',
        requirements: 'Kohortebaseret acceleratorprogram. Ans\u00F8g om optagelse.'
      },
      72: {
        value: 'Op til $1.000.000',
        description: 'Op til $1M i AWS-kreditter til udvalgte startups via et 8-ugers generativt AI-acceleratorprogram.',
        requirements: 'Konkurrencepr\u00E6get ans\u00F8gning. Adskilt fra AWS Activate.'
      },
      // === Udviklingsv\u00E6rkt\u00F8jer (fortsat) ===
      74: {
        value: 'Op til $500',
        description: 'Kreditter til no-code database- og projektstyringsplatform med over 50 f\u00E6rdige skabeloner.',
        requirements: 'Tidlig fase. <50 medarbejdere. Ny hos Airtable-kreditter. Op til $500 via partnerprogrammer.'
      },
      // === Finans & Jura (fortsat) ===
      75: {
        value: 'Over $4.000',
        description: '40% rabat p\u00E5 Performance-planen i \u00E5r 1, 20% rabat i \u00E5r 2, med personlig onboarding til abonnementsfakturering.',
        requirements: 'Partneraccelerator/VC-netv\u00E6rk. Ny kunde. Rejst <$5M.'
      },
      // === Kommunikation & Support (fortsat) ===
      77: {
        value: '6 m\u00E5neder gratis',
        description: '6 m\u00E5neder gratis adgang til delte indbakker, vidensbase, live chat, in-app-beskeder og kundestyring.',
        requirements: 'Ny kunde. <$1M ARR. Tech-startup under 2 \u00E5r gammel. Bootstrappere velkomne.'
      },
      78: {
        value: 'Op til $12.025',
        description: '50% rabat p\u00E5 Pro Suite med op til 30 gratis licenser i 1 \u00E5r, plus vejledning fra AI/GTM-eksperter og f\u00E6llesskabsadgang.',
        requirements: 'VC-st\u00F8ttet. Seneste runde <$3M rejst. <30 brugere. Ny kunde. USA/Canada/EMEA.'
      },
      // === Databasetjenester (fortsat) ===
      79: {
        value: 'Op til $16.000',
        description: 'Op til $16K i AuraDB-kreditter med vejledning fra en grafingeni\u00F8r, co-marketing og f\u00E6llesskabsadgang.',
        requirements: 'Series B eller tidligere. \u226450 medarbejdere. <$3M i oms\u00E6tning. Produktvirksomhed (ikke bureauer).'
      },
      80: {
        value: 'AI-abonnement til 200 USD om måneden',
        description: 'Udvalgte stiftere får betalt et AI-abonnement, adgang til et privat netværk og hjælp til at søge om kreditter. Udbyderne fastsætter kravene.',
        requirements: 'Gratis ansøgning fra alle lande og i alle faser. Deltagelse kræver en særskilt aftale med en foreslået ejerandel på 7 %.'
      }
    },
    sv: {
      // === Molninfrastruktur ===
      1: {
        value: 'Upp till $350 000',
        description: 'Upp till $350K i molnkrediter under tv\u00E5 \u00E5r, plus Firebase-\u00E5tkomst och teknisk support f\u00F6r kvalificerade startups.',
        requirements: 'Seed till Series A. Upp till $350K f\u00F6r AI-fokuserade startups.'
      },
      2: {
        value: 'Upp till $250 000',
        description: 'Krediter f\u00F6r Workers, Pages, R2-lagring och D1-databas f\u00F6r upp till 3 dom\u00E4ner.',
        requirements: '$50K\u2013$5M insamlat. Accelerator-/partneranknytning. Mjukvaruprodukt kr\u00E4vs.'
      },
      3: {
        value: 'Upp till $150 000',
        description: 'Azure-krediter plus GitHub Enterprise (20 platser), Microsoft 365, Visual Studio och OpenAI-krediter.',
        requirements: 'Alla stadier v\u00E4lkomna. Privat\u00E4gt. Inget finansieringskrav f\u00F6r grundniv\u00E5n.'
      },
      4: {
        value: 'Upp till $120 000',
        description: 'Molnkrediter f\u00F6r \u00F6ver 130 IBM Cloud-tj\u00E4nster med tillg\u00E5ng till Watson AI API:er och teknisk support.',
        requirements: 'Tidig fas, privat\u00E4gt. Bygger p\u00E5 IBM Cloud.'
      },
      5: {
        value: 'Upp till $120 000',
        description: 'Stegvisa molnkrediter ($1K Launcher, $20K Gold, upp till $100K Diamond) f\u00F6r ber\u00E4kning, lagring, AI med mera.',
        requirements: 'M\u00E5ste l\u00E4mna in f\u00F6rslag f\u00F6r molnanv\u00E4ndning. Krediter begr\u00E4nsade till $120K totalt.'
      },
      6: {
        value: 'Upp till $120 000',
        description: 'Molnkrediter f\u00F6r Linode VM:ar, GPU:er och lagring med arkitekturv\u00E4gledning. Fortsatta rabatter under \u00E5r 2\u20133.',
        requirements: 'Upp till Series B. Ny hos Akamai. Enkel onlineans\u00F6kan.'
      },
      7: {
        value: 'Upp till $100 000',
        description: 'Krediter f\u00F6r EC2, S3, Lambda, RDS, DynamoDB och de flesta AWS-tj\u00E4nster med teknisk support.',
        requirements: 'Pre-Series B. Grundat f\u00F6r <10 \u00E5r sedan. $1K sj\u00E4lvbetj\u00E4ning eller upp till $100K via partner.'
      },
      8: {
        value: 'Upp till $100 000',
        description: 'Infrastrukturkrediter f\u00F6r Droplets, Kubernetes, hanterade databaser och objektlagring.',
        requirements: 'Series A eller tidigare. \u226410M insamlat. F\u00F6retags-e-post kr\u00E4vs.'
      },
      9: {
        value: 'Upp till \u20AC100 000',
        description: 'Europeiska molninfrastrukturkrediter med 6 timmars dedikerad teknisk support.',
        requirements: 'Tidig fas (START: \u20AC10K) eller Series A+ (SCALE: upp till \u20AC100K).'
      },
      10: {
        value: 'Upp till $100 000',
        description: 'Molnkreditkuponger plus 40% rabatt p\u00E5 VM-k\u00F6p under f\u00F6rsta \u00E5ret, med teknisk utbildning och marknadsf\u00F6ringsst\u00F6d.',
        requirements: 'Sj\u00E4lvfinansierade och VC-st\u00F6dda startups. H\u00F6gre krediter via partner-VC:er.'
      },
      11: {
        value: 'Upp till \u20AC36 000',
        description: 'Europeiska molnkrediter med upp till 80% t\u00E4ckning f\u00F6r scale-ups och upp till 5 \u00E5rs f\u00F6rm\u00E5ner f\u00F6r tidiga deltagare.',
        requirements: 'MVP till Series A+. Krediter stegvis efter fas (\u20AC1K tidig, \u20AC3,6K seed, \u20AC36K tillv\u00E4xt).'
      },
      12: {
        value: '$500 + 70% rabatt',
        description: '$500 i initiala OCI-krediter plus 70% rabatt p\u00E5 Oracle Cloud-tj\u00E4nster under tv\u00E5 \u00E5r, med mentorskap och migreringsst\u00F6d.',
        requirements: 'Alla stadier v\u00E4rlden \u00F6ver (B2B eller B2C). Ingen \u00E4garandel tas.'
      },
      13: {
        value: 'Varierar efter partner',
        description: 'Frontend-molnplattformskrediter inklusive automatisk skalning och edge-funktioner.',
        requirements: 'Seed till Series A. Via VC/accelerator-partner.'
      },
      // === AI & Maskinl\u00E4rning ===
      14: {
        value: '$25 000',
        description: 'Claude API-krediter med prioriterade hastighetsgr\u00E4nser och tillg\u00E5ng till exklusiva grundarevent.',
        requirements: 'Tidig fas. St\u00F6dd av partner-VC.'
      },
      15: {
        value: '$5 000',
        description: 'API-krediter f\u00F6r AI-driven forskning och informationsh\u00E4mtning.',
        requirements: 'Via partnerprogram. Kontakta f\u00F6r detaljer.'
      },
      16: {
        value: '~$4 000+',
        description: '33 miljoner tecken Scale-tier-\u00E5tkomst f\u00F6r text-till-tal och r\u00F6stkloning under 12 m\u00E5nader.',
        requirements: '<25 anst\u00E4llda. Int\u00E4ktsgenererande produkt. F\u00F6retags-e-post.'
      },
      17: {
        value: 'Upp till $2 500',
        description: 'Krediter f\u00F6r GPT-4, GPT-4o, DALL-E och andra modeller via partnerprogram.',
        requirements: 'Via VC, Microsoft for Startups eller partnerprogram.'
      },
      18: {
        value: 'Gratis + rabatter',
        description: 'GPU-molnkrediter, Deep Learning Institute-utbildning, f\u00F6rm\u00E5nliga h\u00E5rdvarupriser, VC-n\u00E4tverk och sammarknadsf\u00F6ring.',
        requirements: 'AI-fokuserade startups i alla stadier. Gratis att g\u00E5 med.'
      },
      19: {
        value: '~25% rabatt',
        description: 'Rabatterade API-priser f\u00F6r NLP- och stora spr\u00E5kmodelltj\u00E4nster med implementeringsv\u00E4gledning.',
        requirements: 'Startups i tidig fas som anv\u00E4nder NLP. Ans\u00F6k direkt eller via partneracceleratorer.'
      },
      // === Analys & \u00D6vervakning ===
      20: {
        value: 'Upp till $100 000',
        description: 'Fullst\u00E4ndig observerbarhetsplattform gratis i 1 \u00E5r: infrastruktur\u00F6vervakning, APM, loggar och s\u00E4kerhet utan funktionsbegr\u00E4nsningar.',
        requirements: 'Series A eller tidigare. Ny hos Datadog. H\u00E4nvisning fr\u00E5n partner-VC/accelerator.'
      },
      21: {
        value: '$50 000+',
        description: 'Ett \u00E5r gratis Growth-plan med upp till 1,2 miljarder h\u00E4ndelser, experiment, sessions\u00E5teruppspelning och livsl\u00E5ng rabatterad priss\u00E4ttning.',
        requirements: 'Ny kund. <$10M insamlat. <20 anst\u00E4llda, eller partneranknuten.'
      },
      22: {
        value: '$50 000',
        description: 'Ett \u00E5r gratis Growth-plan med produktanalys och sessions\u00E5teruppspelning f\u00F6r upp till 500K sessioner.',
        requirements: '<5 \u00E5r gammalt. \u22648M i finansiering. M\u00E5ste implementeras inom 90 dagar.'
      },
      23: {
        value: '$50 000',
        description: 'Allt-i-ett-analys, sessions\u00E5teruppspelning, feature flags, A/B-testning och enk\u00E4ter.',
        requirements: '<2 \u00E5r gammalt. <$5M insamlat. Automatiskt godk\u00E4nt.'
      },
      24: {
        value: '$25 000',
        description: 'Fullst\u00E4ndig Team Plan-\u00E5tkomst till kunddataplattform som kopplar samman \u00F6ver 450 appar.',
        requirements: '<24 m\u00E5nader gammalt. <$5M i finansiering. Ny hos Segment.'
      },
      25: {
        value: 'Upp till $5 000',
        description: 'Krediter f\u00F6r felsp\u00E5rning, kraschrapportering och prestanda\u00F6vervakning med prioriterad support.',
        requirements: '<2 \u00E5r gammalt. <$5M insamlat. Ny hos betald Sentry.'
      },
      // === Utvecklarverktyg ===
      26: {
        value: 'Upp till $60 000',
        description: 'Ett \u00E5r gratis plus 25% rabatt p\u00E5 det andra \u00E5ret f\u00F6r att bygga interna verktyg och dashboards.',
        requirements: '\u2264Series A. <$10M insamlat. Grundat f\u00F6r <10 \u00E5r sedan. Nya kunder.'
      },
      27: {
        value: 'Upp till $25 000',
        description: '20 platser GitHub Enterprise gratis i 1 \u00E5r med avancerad CI/CD, s\u00E4kerhetsfunktioner och tillg\u00E5ng till tekniska experter.',
        requirements: '\u2264Series B. Ny hos GitHub Enterprise. Via partner-VC/accelerator eller direkt.'
      },
      28: {
        value: '$10 000',
        description: 'Krediter f\u00F6r s\u00F6k- och uppt\u00E4cktsplattform f\u00F6r att bygga snabba, relevanta s\u00F6kupplevelser.',
        requirements: '<3 \u00E5r gammalt. <$5M i eget kapital. Ny hos Algolia.'
      },
      29: {
        value: 'Upp till $1 000',
        description: '6 m\u00E5nader gratis Business Plan med Notion AI f\u00F6r teamsamarbete och dokumentation.',
        requirements: '<100 anst\u00E4llda. Icke-betalande Notion-kund. F\u00F6retags-e-post.'
      },
      30: {
        value: 'Upp till $1 500',
        description: 'Krediter f\u00F6r kollaborativ whiteboard och visuell arbetsplatsplattform. Upp till $1 500 via partnerh\u00E4nvisningar.',
        requirements: 'Upp till Series A. <7 \u00E5r gammalt. <$10M insamlat. <30 anst\u00E4llda.'
      },
      32: {
        value: '50% rabatt',
        description: 'Halvt pris p\u00E5 licenser f\u00F6r upp till 10 platser f\u00F6r hela JetBrains IDE-sviten och teamverktyg som YouTrack.',
        requirements: '<5 \u00E5r gammalt. <100 anst\u00E4llda. Kan f\u00F6rnyas \u00E5rligen i upp till 5 \u00E5r.'
      },
      33: {
        value: '1 \u00E5r gratis',
        description: 'Gratis Okta Identity Cloud f\u00F6r upp till 25 anv\u00E4ndare och Auth0 f\u00F6r upp till 25 000 externa anv\u00E4ndare i ett \u00E5r.',
        requirements: '\u226425 anst\u00E4llda. Ny kund. Standardpris efter 1 \u00E5r.'
      },
      34: {
        value: 'Upp till 6 m\u00E5nader gratis',
        description: 'Modernt \u00E4rendehantering- och projektledningsverktyg byggt f\u00F6r mjukvaruteam.',
        requirements: '<50 anst\u00E4llda. Partneranknytning kr\u00E4vs.'
      },
      35: {
        value: 'Gratis / rabatterat',
        description: 'Gratis eller rabatterad \u00E5tkomst till Jira, Confluence och Trello f\u00F6r projekthantering.',
        requirements: '\u226410M i finansiering. VC-finansierad eller partneraccelerator. Ny kund.'
      },
      // === Databastj\u00E4nster ===
      36: {
        value: 'Upp till $20 000',
        description: 'Atlas molndatabaskrediter med teknisk support och tillg\u00E5ng till MongoDB University.',
        requirements: 'Series A eller tidigare. Mjukvarubaserad produkt.'
      },
      37: {
        value: '$12 750',
        description: 'Capella-krediter, konsultdagar och professionell certifiering f\u00F6r NoSQL-databas.',
        requirements: 'Ny Couchbase Capella-kund.'
      },
      38: {
        value: '$300',
        description: 'Firebase-alternativ med \u00F6ppen k\u00E4llkod med Postgres-databas, autentisering och lagring.',
        requirements: 'Via AWS Activate-programmet.'
      },
      // === Kommunikation & Support ===
      42: {
        value: 'Upp till 95% rabatt',
        description: 'Kraftig rabatt p\u00E5 kundmeddelandeplattform f\u00F6r engagemang, support och marknadsf\u00F6ring.',
        requirements: '\u2264$1M i finansiering. <2 \u00E5r gammalt. <5 anst\u00E4llda. Ny kund.'
      },
      43: {
        value: 'Upp till 90% rabatt',
        description: 'CRM, marknadsf\u00F6ringsautomation, f\u00F6rs\u00E4ljnings- och kundtj\u00E4nstverktyg till startuppriser.',
        requirements: 'Seed till Series A. Partneranknytning eller verifierbar finansiering.'
      },
      45: {
        value: '6 m\u00E5nader gratis',
        description: 'Kundtj\u00E4nst- och helpdesk-programvara gratis f\u00F6r kvalificerade startups i tidig fas.',
        requirements: 'Ny kund. Upp till Series B. <50 anst\u00E4llda.'
      },
      // === Design & Samarbete ===
      47: {
        value: 'Gratis + rabatter',
        description: 'Designplattform f\u00F6r att skapa marknadsf\u00F6ringsmaterial, presentationer och varum\u00E4rkestillg\u00E5ngar.',
        requirements: 'Gratis niv\u00E5 tillg\u00E4nglig. Inget formellt startupprogram.'
      },
      // === Finans & Juridik ===
      48: {
        value: 'Gratis',
        description: 'Gratis cap table-hantering, aktieemission, SAFE:er och 409A-v\u00E4rderingar f\u00F6r f\u00F6retag i tidig fas.',
        requirements: 'Samlat in <$1M. \u226425 intressenter. Gratis tills tr\u00F6skelv\u00E4rden \u00F6verskrids.'
      },
      49: {
        value: '$150 rabatt',
        description: 'Rabatterad Delaware C-corp-registrering med bankf\u00F6rbindelse, skatt och partnerf\u00F6rm\u00E5ner.',
        requirements: 'Tillg\u00E4ngligt i \u00F6ver 140 l\u00E4nder. $500 i registreringsavgift.'
      },
      50: {
        value: 'Partnerf\u00F6rm\u00E5ner',
        description: 'F\u00F6retagskreditkort utan personlig borgen och tillg\u00E5ng till exklusiva partnererbjudanden.',
        requirements: 'USA-baserat. EIN kr\u00E4vs. Minst $50K i kassabeh\u00E5llning.'
      },
      51: {
        value: 'Mjukvarurabatter',
        description: 'F\u00F6retagskreditkort och utgiftshantering med OpenAI-krediter och mjukvarurabatter.',
        requirements: 'USA-baserat LLC/Corp/LP. $75K p\u00E5 ett amerikanskt f\u00F6retagsbankkonto.'
      },
      // === \u00D6vriga Tj\u00E4nster ===
      55: {
        value: '1 \u00E5r gratis',
        description: 'Gratis \u00E5r med 40+ applikationspaket inklusive CRM, e-post, projekthantering och HR.',
        requirements: 'Ny Zoho-anv\u00E4ndare. DPIIT-certifikat (Indien) eller partner. Begr\u00E4nsade regioner.'
      },
      56: {
        value: 'Upp till $9 000',
        description: 'Ett \u00E5r gratis Growth-plan f\u00F6r headless CMS och inneh\u00E5llsplattform.',
        requirements: '\u226420 anst\u00E4llda. \u2264$5M i finansiering. Via VC/inkubator-partners.'
      },
      57: {
        value: '$500+',
        description: 'Krediter f\u00F6r videostreaming- och kodningsinfrastruktur med m\u00F6jlighet till mer via partnerf\u00F6rbindelser.',
        requirements: 'Ans\u00F6k. Investerare/partner kan l\u00E5sa upp st\u00F6rre paket.'
      },
      // === Databastj\u00E4nster (forts\u00E4ttning) ===
      58: {
        value: 'Upp till $1 000 000',
        description: 'Upp till $1M i gratis Snowflake-krediter p\u00E5 AWS under fyra \u00E5r via startup-acceleratorns ekosystem.',
        requirements: 'Bygger p\u00E5 Snowflake. Via acceleratorns ekosystem.'
      },
      59: {
        value: 'Upp till $100 000',
        description: 'Serverl\u00F6sa Postgres-krediter under 12 m\u00E5nader med st\u00F6d f\u00F6r startup-arbetsbelastningar.',
        requirements: 'Ans\u00F6k. L\u00F6pande granskning f\u00F6r startups.'
      },
      60: {
        value: 'Upp till $100 000',
        description: 'Krediter f\u00F6r hanterade datatj\u00E4nster med \u00F6ppen k\u00E4llkod inklusive Kafka, Postgres, Redis med mera under 12 m\u00E5nader.',
        requirements: 'Stegvis efter fas/finansiering. Partner/VC/inkubator-anknytning vanligt.'
      },
      61: {
        value: '6 m\u00E5nader gratis',
        description: 'Gratis Redis-molnanv\u00E4ndning i 6 m\u00E5nader f\u00F6r kvalificerade startups.',
        requirements: 'Kvalificerade startups. Ans\u00F6k om \u00E5tkomst.'
      },
      62: {
        value: 'Gratis + krediter',
        description: 'Gratis Standard-niv\u00E5 plus Pro-support med anv\u00E4ndningskrediter och rabatter f\u00F6r vektordatabas.',
        requirements: '<100 anst\u00E4llda. Series A eller tidigare.'
      },
      63: {
        value: '$400',
        description: '$400 i krediter plus l\u00F6pande gratis tilldelning p\u00E5 grundniv\u00E5er f\u00F6r distribuerad SQL-databas.',
        requirements: 'Registrera dig. Se prissidan f\u00F6r detaljer.'
      },
      64: {
        value: 'Krediter + support',
        description: 'Krediter, teknisk hj\u00E4lp och communitytillg\u00E5ng f\u00F6r realtidsdatastr\u00F6mning med Apache Kafka.',
        requirements: 'Ans\u00F6k. AI Accelerator-sp\u00E5r ocks\u00E5 tillg\u00E4ngligt.'
      },
      // === Analys & \u00D6vervakning (forts\u00E4ttning) ===
      65: {
        value: 'Upp till $100 000',
        description: 'Grafana Cloud-krediter under 12 m\u00E5nader f\u00F6r loggar, m\u00E4tv\u00E4rden, traces, profilering och syntetisk \u00F6vervakning.',
        requirements: 'Kvalificerade startups. Ans\u00F6k om programmet.'
      },
      // === Utvecklarverktyg (forts\u00E4ttning) ===
      67: {
        value: '1 \u00E5r gratis',
        description: 'GitLab Ultimate gratis i 1 \u00E5r (upp till 20 platser) f\u00F6r seed-fas startups med rabatter under \u00E5r 2.',
        requirements: 'Seed: upp till $5M i finansiering. Series A/B f\u00E5r rabatterat pris.'
      },
      68: {
        value: '$1 500',
        description: '$1 500 kredit giltig i 12 m\u00E5nader p\u00E5 Team-planen f\u00F6r PR- och kodgranskningsverktyg.',
        requirements: 'Ans\u00F6k via e-post med information om f\u00F6retagets stadium.'
      },
      69: {
        value: '$6 000',
        description: '$6 000 i Temporal Cloud-krediter f\u00F6r h\u00E5llbar arbetsfl\u00F6desorkestreringsplattform.',
        requirements: 'Finansierade startups. \u2264$30M insamlat.'
      },
      // === AI & Maskinl\u00E4rning (forts\u00E4ttning) ===
      70: {
        value: 'Upp till 1 000 H100-timmar',
        description: 'Upp till 1 000 gratis H100-ber\u00E4kningstimmar, 1M gratis serverl\u00F6sa GPU-f\u00F6rfr\u00E5gningar, plus flernodsp\u00E5r.',
        requirements: 'Ans\u00F6k. Krediter anpassade efter m\u00E5l/anv\u00E4ndningsfall.'
      },
      71: {
        value: 'Krediter + rabatter',
        description: 'GPU-molnkrediter, ber\u00E4kningsrabatter och support f\u00F6r AI-startups via ett kohortbaserat acceleratorprogram.',
        requirements: 'Kohortbaserat acceleratorprogram. Ans\u00F6k om antagning.'
      },
      72: {
        value: 'Upp till $1 000 000',
        description: 'Upp till $1M i AWS-krediter f\u00F6r utvalda startups via ett 8 veckors generativt AI-acceleratorprogram.',
        requirements: 'Konkurrensutsatt ans\u00F6kan. Separat fr\u00E5n AWS Activate.'
      },
      // === Utvecklarverktyg (forts\u00E4ttning) ===
      74: {
        value: 'Upp till $500',
        description: 'Krediter f\u00F6r no-code databas- och projekthanteringsplattform med \u00F6ver 50 f\u00E4rdiga mallar.',
        requirements: 'Tidig fas. <50 anst\u00E4llda. Ny hos Airtable-krediter. Upp till $500 via partnerprogram.'
      },
      // === Finans & Juridik (forts\u00E4ttning) ===
      75: {
        value: '\u00D6ver $4 000',
        description: '40% rabatt p\u00E5 Performance-planen \u00E5r 1, 20% rabatt \u00E5r 2, med personlig onboarding f\u00F6r prenumerationsfakturering.',
        requirements: 'Partneraccelerator/VC-n\u00E4tverk. Ny kund. Insamlat <$5M.'
      },
      // === Kommunikation & Support (forts\u00E4ttning) ===
      77: {
        value: '6 m\u00E5nader gratis',
        description: '6 m\u00E5nader gratis tillg\u00E5ng till delade inkorgar, kunskapsbas, livechatt, meddelanden i appen och kundhantering.',
        requirements: 'Ny kund. <$1M ARR. Tech-startup under 2 \u00E5r gammalt. Bootstrappare v\u00E4lkomna.'
      },
      78: {
        value: 'Upp till $12 025',
        description: '50% rabatt p\u00E5 Pro Suite med upp till 30 gratis licenser i 1 \u00E5r, plus v\u00E4gledning fr\u00E5n AI/GTM-experter och communitytillg\u00E5ng.',
        requirements: 'VC-st\u00F6dd. Senaste rundan <$3M insamlat. <30 anv\u00E4ndare. Ny kund. USA/Kanada/EMEA.'
      },
      // === Databastj\u00E4nster (forts\u00E4ttning) ===
      79: {
        value: 'Upp till $16 000',
        description: 'Upp till $16K i AuraDB-krediter med v\u00E4gledning fr\u00E5n grafingeni\u00F6r, sammarknadsf\u00F6ring och communitytillg\u00E5ng.',
        requirements: 'Series B eller tidigare. \u226450 anst\u00E4llda. <$3M i int\u00E4kter. Produktf\u00F6retag (inte byr\u00E5er).'
      },
      80: {
        value: 'AI-abonnemang för 200 USD i månaden',
        description: 'Utvalda grundare får ett betalt AI-abonnemang, tillgång till ett privat nätverk och hjälp att ansöka om krediter. Leverantörerna bestämmer villkoren.',
        requirements: 'Kostnadsfri ansökan från alla länder och i alla skeden. För att delta krävs ett separat avtal med en föreslagen ägarandel på 7 %.'
      }
    },
    fi: {
      // === Pilvi-infrastruktuuri ===
      1: {
        value: 'Jopa $350 000',
        description: 'Jopa $350K pilvikrediittej\u00E4 kahdelle vuodelle, sek\u00E4 Firebase-k\u00E4ytt\u00F6oikeus ja tekninen tuki hyv\u00E4ksytyille startupeille.',
        requirements: 'Seed\u2013Series A. Jopa $350K teko\u00E4lypainotteisille startupeille.'
      },
      2: {
        value: 'Jopa $250 000',
        description: 'Krediittej\u00E4 Workers-, Pages-, R2-tallennus- ja D1-tietokantapalveluihin enint\u00E4\u00E4n 3 verkkotunnukselle.',
        requirements: 'Ker\u00E4nnyt $50K\u2013$5M. Kiihdytt\u00E4m\u00F6-/kumppanuusyhteys. Ohjelmistotuote vaaditaan.'
      },
      3: {
        value: 'Jopa $150 000',
        description: 'Azure-krediittej\u00E4 sek\u00E4 GitHub Enterprise (20 paikkaa), Microsoft 365, Visual Studio ja OpenAI-krediittej\u00E4.',
        requirements: 'Kaikki vaiheet tervetulleita. Yksityisomistuksessa. Perustasolle ei rahoitusvaatimusta.'
      },
      4: {
        value: 'Jopa $120 000',
        description: 'Pilvikrediittej\u00E4 yli 130 IBM Cloud -palveluun sek\u00E4 Watson AI -rajapintojen ja teknisen tuen k\u00E4ytt\u00F6oikeus.',
        requirements: 'Alkuvaiheen, yksityisomistuksessa oleva yritys. Rakentaa IBM Cloud -alustalle.'
      },
      5: {
        value: 'Jopa $120 000',
        description: 'Porrastetut pilvikrediitit ($1K Launcher, $20K Gold, jopa $100K Diamond) laskentaan, tallennukseen, teko\u00E4lyyn ja muuhun.',
        requirements: 'Edellytt\u00E4\u00E4 pilvenk\u00E4ytt\u00F6suunnitelman toimittamista. Elinik\u00E4iset krediitit enint\u00E4\u00E4n $120K.'
      },
      6: {
        value: 'Jopa $120 000',
        description: 'Pilvikrediittej\u00E4 Linode VM:ille, GPU:ille ja tallennukseen sek\u00E4 arkkitehtuurineuvontaa. Jatkuvat alennukset vuosina 2\u20133.',
        requirements: 'Korkeintaan Series B. Uusi Akamain asiakas. Yksinkertainen verkkohakemus.'
      },
      7: {
        value: 'Jopa $100 000',
        description: 'Krediittej\u00E4 EC2-, S3-, Lambda-, RDS-, DynamoDB- ja useimpiin AWS-palveluihin teknisen tuen kanssa.',
        requirements: 'Ennen Series B:t\u00E4. Perustettu <10 vuotta sitten. $1K itsepalvelu tai jopa $100K kumppanin kautta.'
      },
      8: {
        value: 'Jopa $100 000',
        description: 'Infrastruktuurikrediittej\u00E4 Dropleteille, Kubernetesille, hallituille tietokannoille ja objektivarastoinnille.',
        requirements: 'Series A tai aiempi. \u226410M ker\u00E4tty\u00E4 rahoitusta. Yritys-s\u00E4hk\u00F6posti vaaditaan.'
      },
      9: {
        value: 'Jopa \u20AC100 000',
        description: 'Eurooppalaisia pilvi-infrastruktuurikrediittej\u00E4 ja 6 tuntia dedikoitua teknist\u00E4 tukea.',
        requirements: 'Alkuvaihe (START: \u20AC10K) tai Series A+ (SCALE: jopa \u20AC100K).'
      },
      10: {
        value: 'Jopa $100 000',
        description: 'Pilvikrediittikuponkeja sek\u00E4 40 % hyvitys VM-ostoista ensimm\u00E4isen\u00E4 vuonna, teknist\u00E4 koulutusta ja markkinointitukea.',
        requirements: 'Omarahoitteiset ja VC-rahoitetut startupit. Suuremmat krediitit kumppani-VC:iden kautta.'
      },
      11: {
        value: 'Jopa \u20AC36 000',
        description: 'Eurooppalaisia pilvikrediittej\u00E4 jopa 80 % k\u00E4ytt\u00F6katteella scale-upeille ja jopa 5 vuoden edut varhaisille liittyjille.',
        requirements: 'MVP:st\u00E4 Series A+:aan. Krediitit porrastettu vaiheen mukaan (\u20AC1K varhainen, \u20AC3,6K seed, \u20AC36K kasvu).'
      },
      12: {
        value: '$500 + 70 % alennus',
        description: '$500 alkuper\u00E4isi\u00E4 OCI-krediittej\u00E4 ja 70 % alennus Oracle Cloud -palveluista kahdeksi vuodeksi, mentorointia ja siirtym\u00E4tukea.',
        requirements: 'Kaikki vaiheet maailmanlaajuisesti (B2B tai B2C). Omistusosuutta ei vaadita.'
      },
      13: {
        value: 'Vaihtelee kumppanin mukaan',
        description: 'Frontend-pilvialustakrediittej\u00E4 sis\u00E4lt\u00E4en automaattisen skaalauksen ja reunafunktiot.',
        requirements: 'Seed\u2013Series A. VC-/kiihdytt\u00E4m\u00F6kumppanin kautta.'
      },
      // === Teko\u00E4ly & Koneoppiminen ===
      14: {
        value: '$25 000',
        description: 'Claude API -krediittej\u00E4 priorisoiduilla nopeusrajoituksilla ja p\u00E4\u00E4sy eksklusiivisiin perustajatapahtumiin.',
        requirements: 'Alkuvaiheen startup. VC-kumppanin tukema.'
      },
      15: {
        value: '$5 000',
        description: 'API-krediittej\u00E4 teko\u00E4lypohjaiseen tutkimukseen ja tiedonhakuominaisuuksiin.',
        requirements: 'Kumppaniohjelmien kautta. Ota yhteytt\u00E4 lis\u00E4tietoja varten.'
      },
      16: {
        value: '~$4 000+',
        description: '33 miljoonaa merkki\u00E4 Scale-tason k\u00E4ytt\u00F6oikeutta teksti-puheeksi-muunnokseen ja \u00E4\u00E4nen kloonaukseen 12 kuukauden ajan.',
        requirements: '<25 ty\u00F6ntekij\u00E4\u00E4. Tuotteistettu tuote. Yritys-s\u00E4hk\u00F6posti.'
      },
      17: {
        value: 'Jopa $2 500',
        description: 'Krediittej\u00E4 GPT-4-, GPT-4o-, DALL-E- ja muille malleille kumppaniohjelmien kautta.',
        requirements: 'VC:n, Microsoft for Startupsin tai kumppaniohjelmien kautta.'
      },
      18: {
        value: 'Ilmainen + alennuksia',
        description: 'GPU-pilvikrediittej\u00E4, Deep Learning Institute -koulutusta, edullisia laitteistohintoja, VC-verkostoja ja yhteismarkkinointia.',
        requirements: 'Teko\u00E4lyyn keskittyv\u00E4t startupit kaikissa vaiheissa. Ilmainen liittyminen.'
      },
      19: {
        value: '~25 % alennus',
        description: 'Alennetut API-hinnat NLP- ja suurten kielimallien palveluihin toteutusohjauksella.',
        requirements: 'Alkuvaiheen NLP:t\u00E4 hy\u00F6dynt\u00E4v\u00E4t startupit. Hae suoraan tai kumppani-kiihdytt\u00E4m\u00F6iden kautta.'
      },
      // === Analytiikka & Seuranta ===
      20: {
        value: 'Jopa $100 000',
        description: 'T\u00E4ysi havainnointialusta ilmaiseksi 1 vuodeksi: infrastruktuurin seuranta, APM, lokit ja tietoturva ilman ominaisuusrajoituksia.',
        requirements: 'Series A tai aiempi. Uusi Datadog-asiakas. Suositus kumppani-VC:lt\u00E4/kiihdytt\u00E4m\u00F6lt\u00E4.'
      },
      21: {
        value: '$50 000+',
        description: 'Vuosi ilmaiseksi Growth-paketti jopa 1,2 miljardin tapahtuman, kokeilun, istuntojen toiston ja elinik\u00E4isen alennetun hinnoittelun kanssa.',
        requirements: 'Uusi asiakas. <$10M ker\u00E4tty. <20 ty\u00F6ntekij\u00E4\u00E4, tai kumppanuusliit\u00E4nt\u00E4.'
      },
      22: {
        value: '$50 000',
        description: 'Vuosi ilmaiseksi Growth-paketti tuoteanalytiikalla ja istuntojen toistolla jopa 500K istunnolle.',
        requirements: '<5 vuotta vanha. \u22648M rahoitusta. K\u00E4ytt\u00F6\u00F6notto 90 p\u00E4iv\u00E4n sis\u00E4ll\u00E4.'
      },
      23: {
        value: '$50 000',
        description: 'Kaikki yhdess\u00E4: analytiikka, istuntojen toisto, ominaisuusliput, A/B-testaus ja kyselyt.',
        requirements: '<2 vuotta vanha. <$5M ker\u00E4tty. Automaattinen hyv\u00E4ksynt\u00E4.'
      },
      24: {
        value: '$25 000',
        description: 'T\u00E4ysi Team Plan -k\u00E4ytt\u00F6oikeus asiakasdataalustaan, joka yhdist\u00E4\u00E4 yli 450 sovellusta.',
        requirements: '<24 kuukautta vanha. <$5M rahoitusta. Uusi Segment-asiakas.'
      },
      25: {
        value: 'Jopa $5 000',
        description: 'Krediittej\u00E4 virheiden seurantaan, kaatumisraportointiin ja suorituskyvyn seurantaan priorisoidun tuen kanssa.',
        requirements: '<2 vuotta vanha. <$5M ker\u00E4tty. Uusi maksullisen Sentryn asiakas.'
      },
      // === Kehitt\u00E4j\u00E4ty\u00F6kalut ===
      26: {
        value: 'Jopa $60 000',
        description: 'Vuosi ilmaiseksi sek\u00E4 25 % alennus toisesta vuodesta sis\u00E4isten ty\u00F6kalujen ja hallintapaneelien rakentamiseen.',
        requirements: '\u2264Series A. <$10M ker\u00E4tty. Perustettu <10 vuotta sitten. Uudet asiakkaat.'
      },
      27: {
        value: 'Jopa $25 000',
        description: '20 paikkaa GitHub Enterprise ilmaiseksi 1 vuodeksi edistyneell\u00E4 CI/CD:ll\u00E4, tietoturvaominaisuuksilla ja teknisten asiantuntijoiden tuella.',
        requirements: '\u2264Series B. Uusi GitHub Enterprise -asiakas. Kumppani-VC:n/kiihdytt\u00E4m\u00F6n tai suoran hakemuksen kautta.'
      },
      28: {
        value: '$10 000',
        description: 'Haku- ja l\u00F6yt\u00F6alustakrediittej\u00E4 nopeiden ja osuvien hakukokemusten rakentamiseen.',
        requirements: '<3 vuotta vanha. <$5M oman p\u00E4\u00E4oman rahoitusta. Uusi Algolia-asiakas.'
      },
      29: {
        value: 'Jopa $1 000',
        description: '6 kuukautta ilmaiseksi Business Plan Notion AI:lla tiimiyhteisty\u00F6h\u00F6n ja dokumentointiin.',
        requirements: '<100 ty\u00F6ntekij\u00E4\u00E4. Ei-maksava Notion-asiakas. Yritys-s\u00E4hk\u00F6posti.'
      },
      30: {
        value: 'Jopa $1 500',
        description: 'Krediittej\u00E4 yhteistoiminnalliseen valkotaulu- ja visuaaliseen ty\u00F6tila-alustaan. Jopa $1 500 kumppanisuositusten kautta.',
        requirements: 'Korkeintaan Series A. <7 vuotta vanha. <$10M ker\u00E4tty. <30 ty\u00F6ntekij\u00E4\u00E4.'
      },
      32: {
        value: '50 % alennus',
        description: 'Puoleen hintaan lisenssit jopa 10 paikalle koko JetBrains IDE -valikoimaan ja tiimiv\u00E4lineisiin kuten YouTrack.',
        requirements: '<5 vuotta vanha. <100 ty\u00F6ntekij\u00E4\u00E4. Uusittavissa vuosittain jopa 5 vuoden ajan.'
      },
      33: {
        value: '1 vuosi ilmaiseksi',
        description: 'Ilmainen Okta Identity Cloud jopa 25 k\u00E4ytt\u00E4j\u00E4lle ja Auth0 jopa 25 000 ulkoiselle k\u00E4ytt\u00E4j\u00E4lle vuodeksi.',
        requirements: '\u226425 ty\u00F6ntekij\u00E4\u00E4. Uusi asiakas. Normaali hinnoittelu 1 vuoden j\u00E4lkeen.'
      },
      34: {
        value: 'Jopa 6 kuukautta ilmaiseksi',
        description: 'Moderni teht\u00E4vienhallinta- ja projektinhallintaty\u00F6kalu ohjelmistotiimeille.',
        requirements: '<50 ty\u00F6ntekij\u00E4\u00E4. Kumppanuusliit\u00E4nt\u00E4 vaaditaan.'
      },
      35: {
        value: 'Ilmainen / alennettu',
        description: 'Ilmainen tai alennettu p\u00E4\u00E4sy Jiraan, Confluenceen ja Trelloon projektinhallintaan.',
        requirements: '\u226410M rahoitusta. VC-rahoitettu tai kumppani-kiihdytt\u00E4m\u00F6. Uusi asiakas.'
      },
      // === Tietokantapalvelut ===
      36: {
        value: 'Jopa $20 000',
        description: 'Atlas-pilvi-tietokantakrediittej\u00E4 teknisen tuen ja MongoDB University -k\u00E4ytt\u00F6oikeuden kanssa.',
        requirements: 'Series A tai aiempi. Ohjelmistopohjainen tuote.'
      },
      37: {
        value: '$12 750',
        description: 'Capella-krediittej\u00E4, konsultointip\u00E4ivi\u00E4 ja ammatillinen sertifiointi NoSQL-tietokantaan.',
        requirements: 'Uusi Couchbase Capella -asiakas.'
      },
      38: {
        value: '$300',
        description: 'Avoimen l\u00E4hdekoodin Firebase-vaihtoehto Postgres-tietokannalla, todennuksella ja tallennuksella.',
        requirements: 'AWS Activate -ohjelman kautta.'
      },
      // === Viestint\u00E4 & Tuki ===
      42: {
        value: 'Jopa 95 % alennus',
        description: 'Huomattava alennus asiakasviestint\u00E4alustasta sitoutumiseen, tukeen ja markkinointiin.',
        requirements: '\u2264$1M rahoitusta. <2 vuotta vanha. <5 ty\u00F6ntekij\u00E4\u00E4. Uusi asiakas.'
      },
      43: {
        value: 'Jopa 90 % alennus',
        description: 'CRM, markkinoinnin automaatio, myynti- ja asiakaspalveluty\u00F6kalut startup-hinnoittelulla.',
        requirements: 'Seed\u2013Series A. Kumppanuusliit\u00E4nt\u00E4 tai todennettavissa oleva rahoitus.'
      },
      45: {
        value: '6 kuukautta ilmaiseksi',
        description: 'Asiakaspalvelu- ja tukipalveluohjelmisto ilmaiseksi hyv\u00E4ksytyille alkuvaiheen startupeille.',
        requirements: 'Uusi asiakas. Korkeintaan Series B. <50 ty\u00F6ntekij\u00E4\u00E4.'
      },
      // === Suunnittelu & Yhteisty\u00F6 ===
      47: {
        value: 'Ilmainen + alennuksia',
        description: 'Suunnittelualusta markkinointimateriaalien, esitysten ja br\u00E4ndiresurssien luomiseen.',
        requirements: 'Ilmainen taso saatavilla. Ei virallista startup-ohjelmaa.'
      },
      // === Talous & Laki ===
      48: {
        value: 'Ilmainen',
        description: 'Ilmainen cap table -hallinta, osakeannit, SAFE-sopimukset ja 409A-arvostukset alkuvaiheen yrityksille.',
        requirements: 'Ker\u00E4nnyt <$1M. \u226425 sidosryhm\u00E4\u00E4. Ilmainen kunnes kynnysarvot ylittyv\u00E4t.'
      },
      49: {
        value: '$150 alennus',
        description: 'Alennettu Delaware C-corp -rekister\u00F6inti pankkipalveluineen, veroneuvontoineen ja kumppanietoineen.',
        requirements: 'Saatavilla yli 140 maassa. $500 rekister\u00F6intimaksu.'
      },
      50: {
        value: 'Kumppaniedut',
        description: 'Yritysluottokortti ilman henkil\u00F6kohtaista takausta ja p\u00E4\u00E4sy eksklusiivisiin kumppanitarjouksiin.',
        requirements: 'USA-pohjainen. EIN vaaditaan. V\u00E4hint\u00E4\u00E4n $50K kassavaroja.'
      },
      51: {
        value: 'Ohjelmistoalennuksia',
        description: 'Yritysluottokortti ja kulujenhallinta OpenAI-krediiteill\u00E4 ja ohjelmistoalennuksilla.',
        requirements: 'USA-pohjainen LLC/Corp/LP. $75K yhdysvaltalaisella yritys-pankkitilill\u00E4.'
      },
      // === Muut Palvelut ===
      55: {
        value: '1 vuosi ilmaiseksi',
        description: 'Ilmainen vuosi yli 40 sovelluksen pakettia sis\u00E4lt\u00E4en CRM:n, s\u00E4hk\u00F6postin, projektinhallinnan ja HR:n.',
        requirements: 'Uusi Zoho-k\u00E4ytt\u00E4j\u00E4. DPIIT-sertifikaatti (Intia) tai kumppani. Rajoitettu saatavuus.'
      },
      56: {
        value: 'Jopa $9 000',
        description: 'Vuosi ilmaiseksi Growth-paketti headless CMS- ja sis\u00E4lt\u00F6alustalle.',
        requirements: '\u226420 ty\u00F6ntekij\u00E4\u00E4. \u2264$5M rahoitusta. VC-/inkubaattorikumppanien kautta.'
      },
      57: {
        value: '$500+',
        description: 'Krediittej\u00E4 videosuoratoisto- ja koodausinfrastruktuuriin sek\u00E4 mahdollisuus suurempiin paketteihin kumppaniyhteyksill\u00E4.',
        requirements: 'Hae. Sijoittaja/kumppani voi avata suurempia paketteja.'
      },
      // === Tietokantapalvelut (jatkuu) ===
      58: {
        value: 'Jopa $1 000 000',
        description: 'Jopa $1M ilmaisia Snowflake-krediittej\u00E4 AWS:ll\u00E4 nelj\u00E4n vuoden aikana startup-kiihdytt\u00E4m\u00F6ekosysteemin kautta.',
        requirements: 'Rakentaa Snowflaken p\u00E4\u00E4lle. Kiihdytt\u00E4m\u00F6ekosysteemin kautta.'
      },
      59: {
        value: 'Jopa $100 000',
        description: 'Palvelimettomia Postgres-krediittej\u00E4 12 kuukauden ajan startup-ty\u00F6kuormien tuella.',
        requirements: 'Hae. Jatkuva arviointi startupeille.'
      },
      60: {
        value: 'Jopa $100 000',
        description: 'Krediittej\u00E4 hallittuihin avoimen l\u00E4hdekoodin datapalveluihin mukaan lukien Kafka, Postgres, Redis ja muut 12 kuukauden ajan.',
        requirements: 'Porrastettu vaiheen/rahoituksen mukaan. Kumppani-/VC-/inkubaattoriliit\u00E4nt\u00E4 yleinen.'
      },
      61: {
        value: '6 kuukautta ilmaiseksi',
        description: 'Ilmainen Redis-pilven k\u00E4ytt\u00F6 6 kuukauden ajan hyv\u00E4ksytyille startupeille.',
        requirements: 'Hyv\u00E4ksytyt startupit. Hae k\u00E4ytt\u00F6oikeutta.'
      },
      62: {
        value: 'Ilmainen + krediittej\u00E4',
        description: 'Ilmainen Standard-taso sek\u00E4 Pro-tuki k\u00E4ytt\u00F6krediiteill\u00E4 ja alennuksilla vektoritietokantaan.',
        requirements: '<100 ty\u00F6ntekij\u00E4\u00E4. Series A tai aiempi.'
      },
      63: {
        value: '$400',
        description: '$400 krediittej\u00E4 sek\u00E4 jatkuva ilmainen k\u00E4ytt\u00F6oikeus perustasolla hajautetulle SQL-tietokannalle.',
        requirements: 'Rekister\u00F6idy. Katso hinnoittelusivu lis\u00E4tietoja varten.'
      },
      64: {
        value: 'Krediittej\u00E4 + tuki',
        description: 'Krediittej\u00E4, teknist\u00E4 apua ja yhteis\u00F6p\u00E4\u00E4sy reaaliaikaiseen datasuoratoistoon Apache Kafkalla.',
        requirements: 'Hae. AI Accelerator -polku my\u00F6s saatavilla.'
      },
      // === Analytiikka & Seuranta (jatkuu) ===
      65: {
        value: 'Jopa $100 000',
        description: 'Grafana Cloud -krediittej\u00E4 12 kuukauden ajan lokeihin, mittareihin, j\u00E4ljityksiin, profilointiin ja synteettiseen seurantaan.',
        requirements: 'Hyv\u00E4ksytyt startupit. Hae ohjelmaan.'
      },
      // === Kehitt\u00E4j\u00E4ty\u00F6kalut (jatkuu) ===
      67: {
        value: '1 vuosi ilmaiseksi',
        description: 'GitLab Ultimate ilmaiseksi 1 vuodeksi (jopa 20 paikkaa) seed-vaiheen startupeille sek\u00E4 alennukset toisena vuonna.',
        requirements: 'Seed: jopa $5M rahoitusta. Series A/B saa alennetun hinnoittelun.'
      },
      68: {
        value: '$1 500',
        description: '$1 500 krediitti voimassa 12 kuukautta Team-paketissa PR- ja koodikatselmointity\u00F6kaluihin.',
        requirements: 'Hae s\u00E4hk\u00F6postitse yrityksen vaiheen tiedoilla.'
      },
      69: {
        value: '$6 000',
        description: '$6 000 Temporal Cloud -krediittej\u00E4 kest\u00E4v\u00E4\u00E4n ty\u00F6nkulkujen orkestrointialustaan.',
        requirements: 'Rahoitetut startupit. \u2264$30M ker\u00E4tty.'
      },
      // === Teko\u00E4ly & Koneoppiminen (jatkuu) ===
      70: {
        value: 'Jopa 1 000 H100-tuntia',
        description: 'Jopa 1 000 ilmaista H100-laskentatuntia, 1M ilmaista palvelimetonta GPU-pyynt\u00F6\u00E4 sek\u00E4 monisolmupolkuja.',
        requirements: 'Hae. Krediitit r\u00E4\u00E4t\u00E4l\u00F6id\u00E4\u00E4n tavoitteiden/k\u00E4ytt\u00F6tapauksen mukaan.'
      },
      71: {
        value: 'Krediittej\u00E4 + alennuksia',
        description: 'GPU-pilvikrediittej\u00E4, laskenta-alennuksia ja tukea teko\u00E4lystartupeille kohorttipohjaisen kiihdytt\u00E4m\u00F6n kautta.',
        requirements: 'Kohorttipohjainen kiihdytt\u00E4m\u00F6ohjelma. Hae mukaan.'
      },
      72: {
        value: 'Jopa $1 000 000',
        description: 'Jopa $1M AWS-krediittej\u00E4 valituille startupeille 8 viikon generatiivisen teko\u00E4lyn kiihdytt\u00E4m\u00F6ohjelman kautta.',
        requirements: 'Kilpailullinen haku. Erillinen AWS Activatesta.'
      },
      // === Kehitt\u00E4j\u00E4ty\u00F6kalut (jatkuu) ===
      74: {
        value: 'Jopa $500',
        description: 'Krediittej\u00E4 no-code-tietokanta- ja projektinhallinta-alustaan yli 50 valmiilla mallilla.',
        requirements: 'Alkuvaihe. <50 ty\u00F6ntekij\u00E4\u00E4. Uusi Airtable-krediittien asiakas. Jopa $500 kumppaniohjelmien kautta.'
      },
      // === Talous & Laki (jatkuu) ===
      75: {
        value: 'Yli $4 000',
        description: '40 % alennus Performance-paketista vuonna 1, 20 % alennus vuonna 2, henkil\u00F6kohtaisella k\u00E4ytt\u00F6\u00F6noton tuella tilauslaskutukseen.',
        requirements: 'Kumppani-kiihdytt\u00E4m\u00F6/VC-verkosto. Uusi asiakas. Ker\u00E4nnyt <$5M.'
      },
      // === Viestint\u00E4 & Tuki (jatkuu) ===
      77: {
        value: '6 kuukautta ilmaiseksi',
        description: '6 kuukautta ilmaiseksi p\u00E4\u00E4sy jaettuihin postilaatikoihin, tiet\u00E4myskantaan, live-chattiin, sovelluksen sis\u00E4isiin viesteihin ja asiakashallintaan.',
        requirements: 'Uusi asiakas. <$1M ARR. Teknologia-startup alle 2 vuotta vanha. Bootstrappaajat tervetulleita.'
      },
      78: {
        value: 'Jopa $12 025',
        description: '50 % alennus Pro Suitesta jopa 30 ilmaisella lisenssill\u00E4 1 vuodeksi sek\u00E4 teko\u00E4ly-/GTM-asiantuntijaohjaus ja yhteis\u00F6p\u00E4\u00E4sy.',
        requirements: 'VC-rahoitettu. Viimeisin kierros <$3M ker\u00E4tty. <30 k\u00E4ytt\u00E4j\u00E4\u00E4. Uusi asiakas. USA/Kanada/EMEA.'
      },
      // === Tietokantapalvelut (jatkuu) ===
      79: {
        value: 'Jopa $16 000',
        description: 'Jopa $16K AuraDB-krediittej\u00E4 graafi-insin\u00F6\u00F6rin ohjauksella, yhteismarkkinointia ja yhteis\u00F6p\u00E4\u00E4sy.',
        requirements: 'Series B tai aiempi. \u226450 ty\u00F6ntekij\u00E4\u00E4. <$3M liikevaihtoa. Tuoteyritys (ei toimistoja).'
      },
      80: {
        value: 'Tekoälytilaus, 200 USD kuukaudessa',
        description: 'Valituille perustajille maksetaan tekoälytilaus. He saavat pääsyn yksityiseen verkostoon ja tukea käyttöhyvitysten hakemiseen. Palveluntarjoajat määrittävät ehdot.',
        requirements: 'Haku on maksuton kaikissa maissa ja kehitysvaiheissa. Osallistuminen edellyttää erillistä sopimusta, jossa ehdotetaan 7 %:n omistusosuutta.'
      }
    },
    no: {
      // === Skyinfrastruktur ===
      1: {
        value: 'Opptil $350 000',
        description: 'Opptil $350K i skykreditter over to \u00E5r, pluss Firebase-tilgang og teknisk st\u00F8tte for kvalifiserte oppstartsbedrifter.',
        requirements: 'Seed til Series A. Opptil $350K for AI-fokuserte oppstartsbedrifter.'
      },
      2: {
        value: 'Opptil $250 000',
        description: 'Kreditter som dekker Workers, Pages, R2-lagring og D1-database for opptil 3 domener.',
        requirements: 'Hentet $50K\u20135M. Akselerator-/partnertilknytning. Programvareprodukt p\u00E5krevd.'
      },
      3: {
        value: 'Opptil $150 000',
        description: 'Azure-kreditter pluss GitHub Enterprise (20 plasser), Microsoft 365, Visual Studio og OpenAI-kreditter.',
        requirements: 'Alle stadier velkommen. Privateid. Ingen finansieringskrav for grunniv\u00E5.'
      },
      4: {
        value: 'Opptil $120 000',
        description: 'Skykreditter for over 130 IBM Cloud-tjenester med tilgang til Watson AI-APIer og teknisk st\u00F8tte.',
        requirements: 'Tidlig fase, privateid. Bygger p\u00E5 IBM Cloud.'
      },
      5: {
        value: 'Opptil $120 000',
        description: 'Niv\u00E5baserte skykreditter ($1K Launcher, $20K Gold, opptil $100K Diamond) for databehandling, lagring, AI og mer.',
        requirements: 'M\u00E5 sende inn forslag til skybruk. Livstidskreditter begrenset til $120K.'
      },
      6: {
        value: 'Opptil $120 000',
        description: 'Skykreditter for Linode VMer, GPUer og lagring med arkitekturveiledning. Fortsatte rabatter i \u00E5r 2\u20133.',
        requirements: 'Opptil Series B. Ny Akamai-kunde. Enkel netts\u00F8knad.'
      },
      7: {
        value: 'Opptil $100 000',
        description: 'Kreditter som dekker EC2, S3, Lambda, RDS, DynamoDB og de fleste AWS-tjenester med teknisk st\u00F8tte.',
        requirements: 'F\u00F8r Series B. Grunnlagt for <10 \u00E5r siden. $1K selvbetjening eller opptil $100K via partner.'
      },
      8: {
        value: 'Opptil $100 000',
        description: 'Infrastrukturkreditter for Droplets, Kubernetes, administrerte databaser og objektlagring.',
        requirements: 'Series A eller tidligere. \u226410M innhentet. Bedrifts-e-post p\u00E5krevd.'
      },
      9: {
        value: 'Opptil \u20AC100 000',
        description: 'Europeiske skyinfrastrukturkreditter med 6 timers dedikert ingeni\u00F8rst\u00F8tte.',
        requirements: 'Tidlig fase (START: \u20AC10K) eller Series A+ (SCALE: opptil \u20AC100K).'
      },
      10: {
        value: 'Opptil $100 000',
        description: 'Skykredittkuponger pluss 40 % rabatt p\u00E5 VM-kj\u00F8p det f\u00F8rste \u00E5ret, med teknisk oppl\u00E6ring og markedsf\u00F8ringsst\u00F8tte.',
        requirements: 'Selvfinansierte og VC-st\u00F8ttede oppstartsbedrifter. H\u00F8yere kreditter via partner-VCer.'
      },
      11: {
        value: 'Opptil \u20AC36 000',
        description: 'Europeiske skykreditter med opptil 80 % bruksdekning for scale-ups og opptil 5 \u00E5rs fordeler for tidlige medlemmer.',
        requirements: 'MVP til Series A+. Kreditter niv\u00E5basert etter fase (\u20AC1K tidlig, \u20AC3,6K seed, \u20AC36K vekst).'
      },
      12: {
        value: '$500 + 70 % rabatt',
        description: '$500 i innledende OCI-kreditter pluss 70 % rabatt p\u00E5 Oracle Cloud-tjenester i to \u00E5r, med mentorskap og migreringsst\u00F8tte.',
        requirements: 'Alle stadier globalt (B2B eller B2C). Ingen eierandel kreves.'
      },
      13: {
        value: 'Varierer etter partner',
        description: 'Frontend-skyplattformkreditter inkludert automatisk skalering og edge-funksjoner.',
        requirements: 'Seed til Series A. Via VC-/akseleratorpartner.'
      },
      // === AI & Maskinl\u00E6ring ===
      14: {
        value: '$25 000',
        description: 'Claude API-kreditter med prioriterte hastighetsgrenser og tilgang til eksklusive grunnleggerarrangementer.',
        requirements: 'Tidlig fase. St\u00F8ttet av partner-VC-firma.'
      },
      15: {
        value: '$5 000',
        description: 'API-kreditter for AI-drevet forskning og informasjonsinnhenting.',
        requirements: 'Via partnerprogrammer. Kontakt for detaljer.'
      },
      16: {
        value: '~$4 000+',
        description: '33 millioner tegn med Scale-niv\u00E5tilgang for tekst-til-tale og stemmekloning over 12 m\u00E5neder.',
        requirements: '<25 ansatte. Produkt med inntjening. Bedrifts-e-post.'
      },
      17: {
        value: 'Opptil $2 500',
        description: 'Kreditter for GPT-4, GPT-4o, DALL-E og andre modeller via partnerprogrammer.',
        requirements: 'Via VC, Microsoft for Startups eller partnerprogrammer.'
      },
      18: {
        value: 'Gratis + rabatter',
        description: 'GPU-skykreditter, Deep Learning Institute-oppl\u00E6ring, foretrukket maskinvareprising, VC-nettverk og sammarkedsf\u00F8ring.',
        requirements: 'AI-fokuserte oppstartsbedrifter i alle stadier. Gratis \u00E5 bli med.'
      },
      19: {
        value: '~25 % rabatt',
        description: 'Rabattert API-prising for NLP- og storspr\u00E5kmodelltjenester med implementeringsveiledning.',
        requirements: 'Oppstartsbedrifter i tidlig fase som bruker NLP. S\u00F8k direkte eller via partnerakseleratorer.'
      },
      // === Analyse & Overv\u00E5kning ===
      20: {
        value: 'Opptil $100 000',
        description: 'Full observasjonsplattform gratis i 1 \u00E5r: infrastrukturovervokting, APM, logger og sikkerhet uten funksjonsbegrensninger.',
        requirements: 'Series A eller tidligere. Ny Datadog-kunde. Henvisning fra partner-VC/akselerator.'
      },
      21: {
        value: '$50 000+',
        description: 'Ett \u00E5r gratis Growth-plan med opptil 1,2 milliarder hendelser, eksperimentering, \u00F8ktavspilling og livstidsrabattert prising.',
        requirements: 'Ny kunde. <$10M innhentet. <20 ansatte, eller partnertilknyttet.'
      },
      22: {
        value: '$50 000',
        description: 'Ett \u00E5r gratis Growth-plan med produktanalyse og \u00F8ktavspilling for opptil 500K \u00F8kter.',
        requirements: '<5 \u00E5r gammel. \u22648M i finansiering. M\u00E5 implementeres innen 90 dager.'
      },
      23: {
        value: '$50 000',
        description: 'Alt-i-ett-analyse, \u00F8ktavspilling, funksjonsflagger, A/B-testing og sp\u00F8rreunders\u00F8kelser.',
        requirements: '<2 \u00E5r gammel. <$5M innhentet. Automatisk godkjent.'
      },
      24: {
        value: '$25 000',
        description: 'Full Team Plan-tilgang for kundedataplattform som kobler sammen over 450 apper.',
        requirements: '<24 m\u00E5neder gammel. <$5M i finansiering. Ny Segment-kunde.'
      },
      25: {
        value: 'Opptil $5 000',
        description: 'Kreditter for feilsporing, krasjrapportering og ytelsesoverv\u00E5kning med prioritert st\u00F8tte.',
        requirements: '<2 \u00E5r gammel. <$5M innhentet. Ny betalende Sentry-kunde.'
      },
      // === Utviklerverkt\u00F8y ===
      26: {
        value: 'Opptil $60 000',
        description: 'Ett \u00E5r gratis pluss 25 % rabatt andre \u00E5ret for bygging av interne verkt\u00F8y og dashbord.',
        requirements: '\u2264Series A. <$10M innhentet. Grunnlagt for <10 \u00E5r siden. Nye kunder.'
      },
      27: {
        value: 'Opptil $25 000',
        description: '20 plasser med GitHub Enterprise gratis i 1 \u00E5r med avansert CI/CD, sikkerhetsfunksjoner og tilgang til teknisk ekspert.',
        requirements: '\u2264Series B. Ny GitHub Enterprise-kunde. Via partner-VC/akselerator eller direkte.'
      },
      28: {
        value: '$10 000',
        description: 'Kreditter for s\u00F8ke- og oppdagelsesplattform for \u00E5 bygge raske, relevante s\u00F8keopplevelser.',
        requirements: '<3 \u00E5r gammel. <$5M i egenkapitalfinansiering. Ny Algolia-kunde.'
      },
      29: {
        value: 'Opptil $1 000',
        description: '6 m\u00E5neder gratis p\u00E5 Business Plan med Notion AI for teamsamarbeid og dokumentasjon.',
        requirements: '<100 ansatte. Ikke-betalende Notion-kunde. Bedrifts-e-post.'
      },
      30: {
        value: 'Opptil $1 500',
        description: 'Kreditter for samarbeidstavle og visuell arbeidsplassplattform. Opptil $1 500 via partnerhenvisninger.',
        requirements: 'Opptil Series A. <7 \u00E5r gammel. <$10M innhentet. <30 ansatte.'
      },
      32: {
        value: '50 % rabatt',
        description: 'Halv pris p\u00E5 lisensiering for opptil 10 plasser for hele JetBrains IDE-pakken og teamverkt\u00F8y som YouTrack.',
        requirements: '<5 \u00E5r gammel. <100 ansatte. Kan fornyes \u00E5rlig i opptil 5 \u00E5r.'
      },
      33: {
        value: '1 \u00E5r gratis',
        description: 'Gratis Okta Identity Cloud for opptil 25 brukere og Auth0 for opptil 25 000 eksterne brukere i ett \u00E5r.',
        requirements: '\u226425 ansatte. Ny kunde. Standardprising etter 1 \u00E5r.'
      },
      34: {
        value: 'Opptil 6 m\u00E5neder gratis',
        description: 'Moderne oppgavesporing og prosjektstyringsverkt\u00F8y bygget for programvareteam.',
        requirements: '<50 ansatte. Partnertilknytning p\u00E5krevd.'
      },
      35: {
        value: 'Gratis / rabattert',
        description: 'Gratis eller rabattert tilgang til Jira, Confluence og Trello for prosjektstyring.',
        requirements: '\u226410M i finansiering. VC-finansiert eller partnerakselerator. Ny kunde.'
      },
      // === Databasetjenester ===
      36: {
        value: 'Opptil $20 000',
        description: 'Atlas skydatabasekreditter med teknisk st\u00F8tte og tilgang til MongoDB University.',
        requirements: 'Series A eller tidligere. Programvarebasert produkt.'
      },
      37: {
        value: '$12 750',
        description: 'Capella-kreditter, konsulentdager og profesjonell sertifisering for NoSQL-database.',
        requirements: 'Ny Couchbase Capella-kunde.'
      },
      38: {
        value: '$300',
        description: '\u00C5pen kildekode Firebase-alternativ med Postgres-database, autentisering og lagring.',
        requirements: 'Via AWS Activate-programmet.'
      },
      // === Kommunikasjon & St\u00F8tte ===
      42: {
        value: 'Opptil 95 % rabatt',
        description: 'Stor rabatt p\u00E5 kundemeldingsplattform for engasjement, st\u00F8tte og markedsf\u00F8ring.',
        requirements: '\u2264$1M i finansiering. <2 \u00E5r gammel. <5 ansatte. Ny kunde.'
      },
      43: {
        value: 'Opptil 90 % rabatt',
        description: 'CRM, markedsf\u00F8ringsautomatisering, salgs- og kundeserviceverkt\u00F8y til oppstartspriser.',
        requirements: 'Seed til Series A. Partnertilknytning eller verifiserbar finansiering.'
      },
      45: {
        value: '6 m\u00E5neder gratis',
        description: 'Kundeservice- og helpdesk-programvare gratis for kvalifiserte oppstartsbedrifter i tidlig fase.',
        requirements: 'Ny kunde. Opptil Series B. <50 ansatte.'
      },
      // === Design & Samarbeid ===
      47: {
        value: 'Gratis + rabatter',
        description: 'Designplattform for \u00E5 lage markedsf\u00F8ringsmateriell, presentasjoner og merkevareressurser.',
        requirements: 'Gratisversjon tilgjengelig. Ingen formelt oppstartsprogram.'
      },
      // === Finans & Jus ===
      48: {
        value: 'Gratis',
        description: 'Gratis aksjetabellh\u00E5ndtering, egenkapitalutstedelse, SAFEer og 409A-verdsettelser for tidligfaseselskaper.',
        requirements: 'Hentet <$1M. \u226425 interessenter. Gratis inntil terskelverdiene overskrides.'
      },
      49: {
        value: '$150 rabatt',
        description: 'Rabattert Delaware C-corp-inkorporering med bank-, skatte- og partnerfordeler.',
        requirements: 'Tilgjengelig i over 140 land. $500 inkorporeringsgebyr.'
      },
      50: {
        value: 'Partnerfordeler',
        description: 'Bedriftskort uten personlig garanti og tilgang til eksklusive partneravtaler.',
        requirements: 'USA-basert. EIN p\u00E5krevd. Minimum $50K kontantbeholdning.'
      },
      51: {
        value: 'Programvarerabatter',
        description: 'Bedriftskort og utgiftsh\u00E5ndtering med OpenAI-kreditter og programvarerabatter.',
        requirements: 'USA-basert LLC/Corp/LP. $75K p\u00E5 amerikansk bedriftsbankkonto.'
      },
      // === \u00D8vrige Tjenester ===
      55: {
        value: '1 \u00E5r gratis',
        description: 'Gratis \u00E5r med over 40 applikasjonspakker inkludert CRM, e-post, prosjektstyring og HR.',
        requirements: 'Ny Zoho-bruker. DPIIT-sertifikat (India) eller partner. Begrensede regioner.'
      },
      56: {
        value: 'Opptil $9 000',
        description: 'Ett \u00E5r gratis Growth-plan for headless CMS og innholdsplattform.',
        requirements: '\u226420 ansatte. \u2264$5M i finansiering. Via VC-/inkubatorpartnere.'
      },
      57: {
        value: '$500+',
        description: 'Kreditter for videostr\u00F8mme- og kodingsinfrastruktur med mulighet for mer via partnerforbindelser.',
        requirements: 'S\u00F8k. Investor/partner kan l\u00E5se opp st\u00F8rre pakker.'
      },
      // === Databasetjenester (fortsetter) ===
      58: {
        value: 'Opptil $1 000 000',
        description: 'Opptil $1M i gratis Snowflake-kreditter p\u00E5 AWS over fire \u00E5r gjennom oppstartsakselerator-\u00F8kosystemet.',
        requirements: 'Bygger p\u00E5 Snowflake. Gjennom akselerator-\u00F8kosystem.'
      },
      59: {
        value: 'Opptil $100 000',
        description: 'Serverl\u00F8se Postgres-kreditter over 12 m\u00E5neder med st\u00F8tte for oppstartsarbeidsbelastninger.',
        requirements: 'S\u00F8k. L\u00F8pende vurdering for oppstartsbedrifter.'
      },
      60: {
        value: 'Opptil $100 000',
        description: 'Kreditter for administrerte \u00E5pen kildekode-datatjenester inkludert Kafka, Postgres, Redis og mer over 12 m\u00E5neder.',
        requirements: 'Niv\u00E5basert etter fase/finansiering. Partner-/VC-/inkubatortilknytning vanlig.'
      },
      61: {
        value: '6 m\u00E5neder gratis',
        description: 'Gratis Redis-skybruk i 6 m\u00E5neder for kvalifiserte oppstartsbedrifter.',
        requirements: 'Kvalifiserte oppstartsbedrifter. S\u00F8k om tilgang.'
      },
      62: {
        value: 'Gratis + kreditter',
        description: 'Gratis Standard-niv\u00E5 pluss Pro-st\u00F8tte med brukskreditter og rabatter for vektordatabase.',
        requirements: '<100 ansatte. Series A eller tidligere.'
      },
      63: {
        value: '$400',
        description: '$400 i kreditter pluss l\u00F8pende gratiskvote p\u00E5 grunniv\u00E5er for distribuert SQL-database.',
        requirements: 'Registrer deg. Se prissiden for detaljer.'
      },
      64: {
        value: 'Kreditter + st\u00F8tte',
        description: 'Kreditter, teknisk hjelp og fellesskapstilgang for sanntids datastr\u00F8mming med Apache Kafka.',
        requirements: 'S\u00F8k. AI Accelerator-spor ogs\u00E5 tilgjengelig.'
      },
      // === Analyse & Overv\u00E5kning (fortsetter) ===
      65: {
        value: 'Opptil $100 000',
        description: 'Grafana Cloud-kreditter i 12 m\u00E5neder som dekker logger, metrikker, spor, profilering og syntetiske tester.',
        requirements: 'Kvalifiserte oppstartsbedrifter. S\u00F8k om programmet.'
      },
      // === Utviklerverkt\u00F8y (fortsetter) ===
      67: {
        value: '1 \u00E5r gratis',
        description: 'GitLab Ultimate gratis i 1 \u00E5r (opptil 20 plasser) for seed-fase oppstartsbedrifter med \u00E5r 2-rabatter.',
        requirements: 'Seed: opptil $5M i finansiering. Series A/B f\u00E5r rabattert prising.'
      },
      68: {
        value: '$1 500',
        description: '$1 500 i kreditt gyldig i 12 m\u00E5neder p\u00E5 Team-plan for PR- og kodegjennomgangsarbeidsflyt.',
        requirements: 'S\u00F8k via e-post med detaljer om selskapets fase.'
      },
      69: {
        value: '$6 000',
        description: '$6 000 i Temporal Cloud-kreditter for varig arbeidsflytorkestreringsplattform.',
        requirements: 'Finansierte oppstartsbedrifter. \u2264$30M innhentet.'
      },
      // === AI & Maskinl\u00E6ring (fortsetter) ===
      70: {
        value: 'Opptil 1 000 H100-timer',
        description: 'Opptil 1 000 gratis H100-beregningstimer, 1M gratis serverl\u00F8se GPU-foresp\u00F8rsler, pluss flernodespor.',
        requirements: 'S\u00F8k. Kreditter tilpasset m\u00E5l/brukstilfelle.'
      },
      71: {
        value: 'Kreditter + rabatter',
        description: 'GPU-skykreditter, beregningsrabatter og st\u00F8tte for AI-oppstartsbedrifter gjennom kohortbasert akselerator.',
        requirements: 'Akseleratorkohortbasert. S\u00F8k om opptak.'
      },
      72: {
        value: 'Opptil $1 000 000',
        description: 'Opptil $1M i AWS-kreditter for utvalgte oppstartsbedrifter gjennom et 8-ukers generativ AI-akseleratorprogram.',
        requirements: 'Konkurransebasert s\u00F8knad. Separat fra AWS Activate.'
      },
      // === Utviklerverkt\u00F8y (fortsetter) ===
      74: {
        value: 'Opptil $500',
        description: 'Kreditter for no-code database- og prosjektstyringsplattform med over 50 ferdige maler.',
        requirements: 'Tidlig fase. <50 ansatte. Ny Airtable-kredittkunde. Opptil $500 via partnerprogrammer.'
      },
      // === Finans & Jus (fortsetter) ===
      75: {
        value: 'Over $4 000',
        description: '40 % rabatt p\u00E5 Performance-plan i \u00E5r 1, 20 % rabatt i \u00E5r 2, med personlig innf\u00F8ring for abonnementsfakturering.',
        requirements: 'Partnerakselerator/VC-nettverk. Ny kunde. Hentet <$5M.'
      },
      // === Kommunikasjon & St\u00F8tte (fortsetter) ===
      77: {
        value: '6 m\u00E5neder gratis',
        description: '6 m\u00E5neder gratis tilgang til delte innbokser, kunnskapsbase, live chat, meldinger i appen og kundeh\u00E5ndtering.',
        requirements: 'Ny kunde. <$1M ARR. Teknologioppstartsbedrift <2 \u00E5r gammel. Bootstrappere velkomne.'
      },
      78: {
        value: 'Opptil $12 025',
        description: '50 % rabatt p\u00E5 Pro Suite med opptil 30 gratis lisenser i 1 \u00E5r, pluss AI-/GTM-ekspertveiledning og fellesskapstilgang.',
        requirements: 'VC-finansiert. Siste runde hentet <$3M. <30 brukere. Ny kunde. USA/Canada/EMEA.'
      },
      // === Databasetjenester (fortsetter) ===
      79: {
        value: 'Opptil $16 000',
        description: 'Opptil $16K i AuraDB-kreditter med veiledning fra grafingeni\u00F8rekspert, sammarkedsf\u00F8ring og fellesskapstilgang.',
        requirements: 'Series B eller tidligere. \u226450 ansatte. <$3M i omsetning. Produktselskap (ikke byr\u00E5er).'
      },
      80: {
        value: 'KI-abonnement til 200 USD per måned',
        description: 'Utvalgte gründere får dekket et KI-abonnement, tilgang til et privat nettverk og hjelp til å søke om kreditter. Leverandørene fastsetter vilkårene.',
        requirements: 'Gratis søknad fra alle land og i alle faser. Deltakelse krever en separat avtale med en foreslått eierandel på 7 %.'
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

  return { getLang, setLang, ui, categoryName, perkField, DEFAULT_LANG, LANGUAGES };
})();
