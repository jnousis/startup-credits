const I18N = (() => {
  'use strict';

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'preferred-lang';

  const UI = {
    en: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Every startup perk program in one place. Over <strong>$1.5M+</strong> in potential credits across <strong>41 programs</strong>.',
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
      applyBtn: 'Apply',
      switchLang: 'Αλλαγή σε Ελληνικά'
    },
    el: {
      siteTitle: 'Startup Credits',
      siteSubtitle: 'Κάθε πρόγραμμα παροχών για startups σε ένα μέρος. Πάνω από <strong>$1.5M+</strong> σε πιθανές πιστώσεις σε <strong>41 προγράμματα</strong>.',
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
      other: 'Άλλες Υπηρεσίες'
    }
  };

  // Greek perk translations keyed by perk id
  // English falls back to the original PERKS data in data.js
  const PERKS_I18N = {
    el: {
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
        value: 'Έως $100.000',
        description: 'Πιστώσεις για EC2, S3, Lambda, RDS, DynamoDB και τις περισσότερες υπηρεσίες AWS με τεχνική υποστήριξη.',
        requirements: 'Πριν τη Series B. Ίδρυση <10 χρόνια. $1K self-serve ή έως $100K μέσω partner.'
      },
      5: {
        value: 'Έως $100.000',
        description: 'Πιστώσεις υποδομής για Droplets, Kubernetes, managed databases και object storage.',
        requirements: 'Series A ή νωρίτερα. ≤$10M χρηματοδότηση. Απαιτείται business email.'
      },
      6: {
        value: 'Έως €100.000',
        description: 'Πιστώσεις ευρωπαϊκής cloud υποδομής με 6 ώρες αποκλειστικής τεχνικής υποστήριξης.',
        requirements: 'Αρχικό στάδιο (START: €10K) ή Series A+ (SCALE: έως €100K).'
      },
      7: {
        value: 'Ανάλογα με τον partner',
        description: 'Πιστώσεις frontend cloud πλατφόρμας με αυτόματη κλιμάκωση και edge functions.',
        requirements: 'Seed έως Series A. Μέσω VC/accelerator partner.'
      },
      8: {
        value: '$25.000',
        description: 'Πιστώσεις Claude API με προτεραιότητα στα rate limits και πρόσβαση σε αποκλειστικά founder events.',
        requirements: 'Αρχικό στάδιο. Υποστήριξη από partner VC.'
      },
      9: {
        value: '$5.000',
        description: 'Πιστώσεις API για AI-powered έρευνα και ανάκτηση πληροφοριών.',
        requirements: 'Μέσω partner προγραμμάτων. Επικοινωνήστε για λεπτομέρειες.'
      },
      10: {
        value: '~$4.000+',
        description: '33 εκατομμύρια χαρακτήρες Scale-tier πρόσβασης για text-to-speech και voice cloning για 12 μήνες.',
        requirements: '<25 υπάλληλοι. Monetized προϊόν. Business email.'
      },
      11: {
        value: 'Έως $2.500',
        description: 'Πιστώσεις για GPT-4, GPT-4o, DALL-E και άλλα μοντέλα μέσω partner προγραμμάτων.',
        requirements: 'Μέσω VC, Microsoft for Startups ή partner προγραμμάτων.'
      },
      12: {
        value: '$50.000',
        description: 'Ένα χρόνο δωρεάν Growth plan με product analytics και session replay για έως 500K sessions.',
        requirements: '<5 χρόνια. ≤$8M χρηματοδότηση. Υλοποίηση εντός 90 ημερών.'
      },
      13: {
        value: '$50.000',
        description: 'All-in-one analytics, session replay, feature flags, A/B testing και surveys.',
        requirements: '<2 χρόνια. <$5M χρηματοδότηση. Αυτόματη έγκριση.'
      },
      14: {
        value: '$25.000',
        description: 'Πλήρης πρόσβαση Team Plan για customer data platform που συνδέει 450+ εφαρμογές.',
        requirements: '<24 μήνες. <$5M χρηματοδότηση. Νέος στο Segment.'
      },
      15: {
        value: '1 χρόνος δωρεάν',
        description: 'Ένα χρόνο δωρεάν Growth plan για product analytics και πλατφόρμα πειραματισμού.',
        requirements: '<20 υπάλληλοι και <$10M χρηματοδότηση, ή partner-affiliated.'
      },
      16: {
        value: '1 χρόνος δωρεάν',
        description: 'Ολοκληρωμένη παρακολούθηση με APM, infrastructure monitoring και log management.',
        requirements: 'Νέος στο Datadog. Αίτηση μέσω referral partner.'
      },
      17: {
        value: 'Δωρεάν + εκπτώσεις',
        description: 'Error tracking και performance monitoring με δωρεάν tier και εκπτώσεις startup.',
        requirements: '<2 χρόνια. <$5M χρηματοδότηση. Νέος σε paid Sentry.'
      },
      18: {
        value: 'Έως $60.000',
        description: 'Ένα χρόνο δωρεάν συν 25% έκπτωση τον δεύτερο χρόνο για internal tools και dashboards.',
        requirements: '≤Series A. <$10M χρηματοδότηση. Ίδρυση <10 χρόνια. Νέοι πελάτες.'
      },
      19: {
        value: '$10.000',
        description: 'Πιστώσεις πλατφόρμας αναζήτησης και ανακάλυψης για γρήγορες, σχετικές εμπειρίες αναζήτησης.',
        requirements: '<3 χρόνια. <$5M equity χρηματοδότηση. Νέος στο Algolia.'
      },
      20: {
        value: 'Έως $1.000',
        description: '6 μήνες δωρεάν Business Plan με Notion AI για συνεργασία ομάδας και τεκμηρίωση.',
        requirements: '<100 υπάλληλοι. Μη πληρωτής Notion. Business email.'
      },
      21: {
        value: '$1.000',
        description: 'Πιστώσεις για συνεργατική πλατφόρμα whiteboarding και οπτικού χώρου εργασίας.',
        requirements: '<7 χρόνια. <$10M χρηματοδότηση. <30 υπάλληλοι.'
      },
      22: {
        value: '$1.000',
        description: 'Πιστώσεις πλατφόρμας σχεδίασης για συνεργατικό interface design και prototyping.',
        requirements: 'Startups αρχικού σταδίου. 50% έκπτωση για 6 μήνες.'
      },
      23: {
        value: '20 δωρεάν θέσεις',
        description: '20 θέσεις GitHub Enterprise δωρεάν για 12 μήνες για code hosting και συνεργασία.',
        requirements: 'Series B ή νωρίτερα. Νέος στο GitHub Enterprise.'
      },
      24: {
        value: 'Έως 6 μήνες δωρεάν',
        description: 'Σύγχρονο εργαλείο issue tracking και project management για ομάδες ανάπτυξης.',
        requirements: '<50 υπάλληλοι. Απαιτείται σύνδεση με partner.'
      },
      25: {
        value: 'Δωρεάν / με έκπτωση',
        description: 'Δωρεάν ή με έκπτωση πρόσβαση σε Jira, Confluence και Trello για project management.',
        requirements: '≤$10M χρηματοδότηση. VC ή partner accelerator. Νέος πελάτης.'
      },
      26: {
        value: 'Έως $20.000',
        description: 'Πιστώσεις Atlas cloud database με τεχνική υποστήριξη και πρόσβαση στο MongoDB University.',
        requirements: 'Series A ή νωρίτερα. Software-based προϊόν.'
      },
      27: {
        value: '$12.750',
        description: 'Πιστώσεις Capella, ημέρες consulting και επαγγελματική πιστοποίηση για NoSQL database.',
        requirements: 'Νέος πελάτης Couchbase Capella.'
      },
      28: {
        value: '$300',
        description: 'Open-source εναλλακτική Firebase με Postgres database, authentication και storage.',
        requirements: 'Μέσω AWS Activate πρόγραμμα.'
      },
      29: {
        value: 'Ποικίλλει',
        description: 'Πιστώσεις για serverless MySQL πλατφόρμα με branching και zero-downtime schema changes.',
        requirements: 'Επικοινωνήστε για λεπτομέρειες επιλεξιμότητας.'
      },
      30: {
        value: '$500',
        description: 'Πιστώσεις για voice, video, SMS και messaging APIs για επικοινωνιακές λειτουργίες.',
        requirements: 'Απαιτείται λογαριασμός Twilio/SendGrid/Segment.'
      },
      31: {
        value: 'Έως 95% έκπτωση',
        description: 'Μεγάλη έκπτωση σε customer messaging πλατφόρμα για engagement, support και marketing.',
        requirements: '≤$1M χρηματοδότηση. <2 χρόνια. <5 υπάλληλοι. Νέος πελάτης.'
      },
      32: {
        value: 'Έως 90% έκπτωση',
        description: 'CRM, marketing automation, sales και εργαλεία εξυπηρέτησης πελατών σε τιμές startup.',
        requirements: 'Seed έως Series A. Σύνδεση με partner ή επαληθεύσιμη χρηματοδότηση.'
      },
      33: {
        value: '6 μήνες δωρεάν',
        description: 'Λογισμικό εξυπηρέτησης πελατών δωρεάν για επιλέξιμα early-stage startups.',
        requirements: 'Νέος πελάτης. Έως Series B. <50 υπάλληλοι.'
      },
      34: {
        value: 'Δωρεάν + εκπτώσεις',
        description: 'Πλατφόρμα σχεδίασης για υλικό marketing, παρουσιάσεις και brand assets.',
        requirements: 'Διαθέσιμο δωρεάν tier. Χωρίς επίσημο πρόγραμμα startup.'
      },
      35: {
        value: 'Έως $10.000',
        description: 'Πιστώσεις για CRM, marketing automation και σουίτα διαχείρισης υπηρεσιών.',
        requirements: '<Series B. <30 agents. 90% έκπτωση αν ≤$4M χρηματοδότηση.'
      },
      36: {
        value: '$150 έκπτωση',
        description: 'Έκπτωση στην ίδρυση Delaware C-corp με τραπεζικές υπηρεσίες, φορολογία και partner perks.',
        requirements: 'Διαθέσιμο σε 140+ χώρες. Κόστος ίδρυσης $500.'
      },
      37: {
        value: '40-90% έκπτωση',
        description: 'Έκπτωση σε Dropbox, DocSend και Dropbox Sign για διαχείριση αρχείων.',
        requirements: 'Μέσω partner προγραμμάτων. 40% έκπτωση σε Standard/Advanced.'
      },
      38: {
        value: '1 χρόνος δωρεάν',
        description: 'Δωρεάν χρόνος 40+ εφαρμογών bundle με CRM, email, project management και HR.',
        requirements: 'Νέος χρήστης Zoho. Πιστοποίηση DPIIT (Ινδία) ή partner. Περιορισμένες περιοχές.'
      },
      39: {
        value: 'Partner perks',
        description: 'Εταιρική κάρτα χωρίς προσωπική εγγύηση και πρόσβαση σε αποκλειστικές προσφορές.',
        requirements: 'Με έδρα τις ΗΠΑ. Απαιτείται EIN. Ελάχιστο υπόλοιπο $50K.'
      },
      40: {
        value: 'Εκπτώσεις λογισμικού',
        description: 'Εταιρική κάρτα και διαχείριση εξόδων με πιστώσεις OpenAI και εκπτώσεις λογισμικού.',
        requirements: 'LLC/Corp/LP με έδρα τις ΗΠΑ. $75K σε τραπεζικό λογαριασμό ΗΠΑ.'
      },
      41: {
        value: 'Με έκπτωση',
        description: 'Μισθοδοσία, παροχές και πλατφόρμα HR με έκπτωση για αναπτυσσόμενες ομάδες startup.',
        requirements: 'Νέοι πελάτες. Διάφορες διαθέσιμες εκπτώσεις.'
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
