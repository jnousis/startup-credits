const I18N = (() => {
  'use strict';

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'preferred-lang';

  const UI = {
    en: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Every startup perk program in one place. Over <strong>$1.5M+</strong> in potential credits across <strong>71 programs</strong>.',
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
      switchLang: 'Αλλαγή σε Ελληνικά'
    },
    el: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Κάθε πρόγραμμα παροχών για startups σε ένα μέρος. Πάνω από <strong>$1.5M+</strong> σε πιθανές πιστώσεις σε <strong>71 προγράμματα</strong>.',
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
      switchLang: 'Switch to English'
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
    }
  };

  // Greek perk translations keyed by perk id
  // English falls back to the original PERKS data in data.js
  const PERKS_I18N = {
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
      }
    }
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;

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
