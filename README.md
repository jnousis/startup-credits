# Startup Credits

> Every startup perk program in one place. Over **$1.5M+** in potential credits across **68 programs**.

A static, single-page reference site that curates startup credit and perk programs from top cloud, AI, developer tool, and SaaS companies. Browse, filter, and search programs in English, German, French, Spanish, Italian, Portuguese, Dutch, Danish, Swedish, Finnish, Norwegian, or Greek, or download a print-optimized PDF.

---

## Features

- **68 programs across 9 categories** - Cloud Infrastructure, AI & Machine Learning, Analytics & Monitoring, Developer Tools, Database Services, Communication & Support, Design & Collaboration, Financial & Legal, and Other Services
- **Real-time search** - Debounced (200ms) full-text search across program names, companies, descriptions, and values
- **Category filtering** - Filter by any of the 9 categories with pill-style toggle buttons
- **Multilingual support (EN/DE/FR/ES/IT/PT/NL/DA/SV/FI/NO/GR)** - Full English, German, French, Spanish, Italian, Portuguese, Dutch, Danish, Swedish, Finnish, Norwegian, and Greek translations with flag-based language toggle, `localStorage` persistence, and URL parameter support (e.g., `?lang=no`)
- **Deal-type filters** - Filter programs by deal type: Free Credits, Free Months, or Discount (combinable with category filters)
- **PDF download** - Print-optimized output via `window.print()` producing vector-quality, selectable-text PDFs on A4 paper
- **Eligibility requirements** - Each program card shows specific eligibility criteria (funding stage, company age, employee count, etc.)
- **Fully responsive** - Mobile-first layout with sticky toolbar and horizontally scrollable filter chips
- **Zero dependencies** - Pure vanilla HTML, CSS, and JavaScript with no build step, no frameworks, and no npm packages
- **Accessible** - Semantic HTML, ARIA labels, `aria-pressed` states on filters, `aria-live` region for results count, and keyboard navigation support

---

## File Structure

```
startup-credits/
├── index.html          # Single-page entry point with semantic markup
├── css/
│   ├── styles.css      # Screen styles with CSS custom properties
│   └── print.css       # Print-only styles (A4, 3-column compact grid)
├── js/
│   ├── i18n.js         # Internationalization module (EN + DE + FR + ES + IT + PT + NL + DA + SV + FI + NO + GR translations)
│   ├── data.js         # All 78 perks as JS constants (CATEGORIES + PERKS)
│   └── app.js          # Rendering, filtering, search, PDF, language toggle
└── README.md
```

---

## Architecture

### Why vanilla JS?

No frameworks, no bundlers, no transpilers. The site is a single HTML page with three JS files loaded via `defer`. This means:

- **Zero build step** - Edit and refresh
- **Works from `file://`** - Data is stored as JS constants (not JSON) to avoid CORS issues when opening locally
- **Tiny footprint** - The entire site is under 50KB (excluding Google Fonts)
- **Instant load** - No JavaScript framework overhead

### Data layer (`data.js`)

Two exported constants:

- `CATEGORIES` - Array of 9 category objects with `id`, `name`, and `icon` fields
- `PERKS` - Array of 78 perk objects, each containing:
  - `id` - Unique numeric identifier
  - `company` - Company name (e.g., "Google Cloud")
  - `program` - Program name (e.g., "Google for Startups Cloud Program")
  - `value` - Credit value as a human-readable string (e.g., "Up to $350,000")
  - `valueSortable` - Numeric value for potential sorting
  - `description` - One-sentence program description
  - `requirements` - Eligibility criteria
  - `category` - Category ID linking to `CATEGORIES`
  - `dealType` - One of `'credits'`, `'free'`, `'discount'`, or `'other'` for deal-type filtering
  - `applyUrl` - Direct application URL

### Internationalization (`i18n.js`)

A self-contained IIFE exposing the global `I18N` object with:

- `getLang()` / `setLang(lang)` - Get/set current language (`'en'`, `'de'`, `'fr'`, `'es'`, `'it'`, `'pt'`, `'nl'`, `'da'`, `'sv'`, `'fi'`, `'no'`, or `'el'`), persisted in `localStorage`. Supports `?lang=` URL parameter override (e.g., `?lang=no` for Norwegian)
- `ui(key)` - Returns translated UI string for the current language (buttons, labels, placeholders, footer text, etc.)
- `categoryName(catId)` - Returns translated category name
- `perkField(perkId, field)` - Returns translated perk field (`value`, `description`, `requirements`) for non-English languages; returns `null` for English (falling back to canonical `data.js` values)

The English data in `data.js` serves as the canonical source. German, French, Spanish, Italian, Portuguese, Dutch, Danish, Swedish, Finnish, Norwegian, and Greek translations for all 68 programs are stored in the `PERKS_I18N.de`, `PERKS_I18N.fr`, `PERKS_I18N.es`, `PERKS_I18N.it`, `PERKS_I18N.pt`, `PERKS_I18N.nl`, `PERKS_I18N.da`, `PERKS_I18N.sv`, `PERKS_I18N.fi`, `PERKS_I18N.no`, and `PERKS_I18N.el` maps inside `i18n.js`.

### Application logic (`app.js`)

An IIFE that handles:

- **Initialization** - Applies saved language, renders filter buttons and perk cards
- **Language toggle** - Individual flag buttons for EN/DE/FR/ES/IT/PT/NL/DA/SV/FI/NO/GR, re-renders all content, updates active flag state
- **Category filtering** - Event-delegated click handlers on filter buttons with `aria-pressed` states
- **Deal-type filtering** - Toggle pills for Free Credits, Free Months, and Discount (OR within deal types, AND with category)
- **Debounced search** - 200ms debounce on the search input; searches against the current language's translated fields
- **PDF download** - Temporarily resets filters to show all 78 perks, triggers `window.print()`, then restores previous filter state
- **Empty state** - Shows a "no results" message with a clear-filters button when search/filter yields zero results

### Screen styles (`styles.css`)

Built with CSS custom properties (design tokens) for:

- Color palette (surfaces, text, borders, category accent colors)
- Spacing scale (`--space-xs` through `--space-3xl`)
- Typography (Inter font family via Google Fonts)
- Component styles: sticky toolbar with backdrop blur, pill-shaped filter buttons, card grid with hover effects, responsive breakpoints at 640px

### Print styles (`print.css`)

Loaded via `<link rel="stylesheet" href="css/print.css" media="print">` so it only applies during printing:

- **A4 page setup** with 1.2cm margins
- **3-column grid** fitting ~24 cards per page (all 78 perks in ~3 pages)
- **Compact card layout** with 6-9.5pt fonts
- **Hidden interactive elements** (toolbar, search, apply buttons, filter chips)
- **Shown print-only elements** (site URL, print footer)
- **Category color accents preserved** via `print-color-adjust: exact`
- **Page break control** with `break-inside: avoid` on cards

---

## Categories

| Category | Programs | Color |
|----------|----------|-------|
| Cloud Infrastructure | 13 | `#0071e3` |
| AI & Machine Learning | 10 | `#9b59b6` |
| Analytics & Monitoring | 8 | `#e67e22` |
| Developer Tools | 15 | `#1abc9c` |
| Database Services | 12 | `#27ae60` |
| Communication & Support | 10 | `#3498db` |
| Design & Collaboration | 1 | `#e74c3c` |
| Financial & Legal | 5 | `#2c3e50` |
| Other Services | 5 | `#6e6e73` |

---

## Programs Included

### Cloud Infrastructure
Google Cloud, Cloudflare, Microsoft Azure, IBM, Alibaba Cloud, Akamai, AWS, DigitalOcean, OVHcloud, Tencent Cloud, Scaleway, Oracle, Vercel

### AI & Machine Learning
Anthropic, Perplexity, ElevenLabs, OpenAI, NVIDIA, Cohere, RunPod, CoreWeave, AWS Generative AI Accelerator, Creditable

### Analytics & Monitoring
Datadog, Amplitude, Mixpanel, PostHog, Twilio Segment, Sentry, Grafana Labs, Statsig

### Developer Tools
Retool, GitHub, Algolia, Notion, Miro, Figma, JetBrains, Okta, Linear, Atlassian, GitLab, Graphite, Temporal, 1Password, Airtable

### Database Services
MongoDB, Couchbase, Supabase, PlanetScale, Snowflake, Neon, Aiven, Redis, Pinecone, CockroachDB, Confluent, Neo4j

### Communication & Support
Twilio, SendGrid, Intercom, HubSpot, Slack, Zendesk, Pipedrive, Front, Help Scout, Salesforce

### Design & Collaboration
Canva

### Financial & Legal
Carta, Stripe Atlas, Brex, Ramp, Chargebee

### Other Services
Freshworks, Dropbox, Zoho, Sanity, Mux

---

## Setup

No build step required. Just serve the files or open directly in a browser.

### Local development

```bash
# Clone the repo
git clone https://github.com/jnousis/startup-credits.git
cd startup-credits

# Option 1: Open directly (works because data is JS, not JSON)
open index.html

# Option 2: Local server (recommended for full feature parity)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Deploy to GitHub Pages

The site is configured for GitHub Pages deployment from the `main` branch root:

1. Go to **Settings > Pages** in your GitHub repo
2. Set source to **Deploy from a branch** > **main** > **/ (root)**
3. Your site will be live at `https://<username>.github.io/startup-credits/`

---

## Contributing

Contributions are welcome and encouraged! Whether you want to add a missing program, fix outdated information, improve translations, or add a new language, we'd love your help.

### How to contribute

1. **Fork** this repository
2. **Create a branch** for your change (`git checkout -b add-new-program`)
3. **Make your changes** (see the guides below for common tasks)
4. **Test locally** by opening `index.html` in your browser or running `python3 -m http.server 8000`
5. **Commit** your changes with a clear message
6. **Open a Pull Request** against `main` with a short description of what you changed and why

### What we're looking for

- **New programs** - Know a startup perk program we're missing? Add it!
- **Updated information** - Credit amounts, eligibility requirements, or URLs that have changed
- **New languages** - Translations beyond English, German, French, Spanish, Italian, Portuguese, Dutch, Danish, Swedish, Finnish, Norwegian, and Greek
- **Bug fixes** - Layout issues, broken links, accessibility improvements
- **Documentation** - Typos, clearer instructions, better examples

### Guidelines

- Keep the vanilla JS approach (no frameworks, no build tools, no npm packages)
- Test that your changes work in the browser before submitting
- If adding a program, include translations for all supported languages (German, French, Spanish, Italian, Portuguese, Dutch, Danish, Swedish, Finnish, Norwegian, and Greek). Machine translations are fine as a starting point; they can be refined in review
- One program per commit makes reviews easier, but batching related changes is also fine

---

## Adding or Updating Programs

### Add a new perk

1. **Add to `js/data.js`** - Append a new object to the `PERKS` array:
   ```javascript
   {
     id: 81,
     company: 'Company Name',
     program: 'Program Name',
     value: 'Up to $X,XXX',
     valueSortable: 1000,
     description: 'One-sentence description of what the program offers.',
     requirements: 'Eligibility requirements summary.',
     category: 'cloud', // must match a CATEGORIES id
     dealType: 'credits', // 'credits', 'free', 'discount', or 'other'
     applyUrl: 'https://example.com/apply'
   }
   ```

2. **Add translations to `js/i18n.js`** - Add entries to `PERKS_I18N.de`, `PERKS_I18N.fr`, `PERKS_I18N.es`, `PERKS_I18N.it`, `PERKS_I18N.pt`, `PERKS_I18N.nl`, `PERKS_I18N.da`, `PERKS_I18N.sv`, `PERKS_I18N.fi`, `PERKS_I18N.no`, and `PERKS_I18N.el`:
   ```javascript
   // German
   81: {
     value: 'Bis zu $X.XXX',
     description: 'Beschreibung auf Deutsch.',
     requirements: 'Berechtigungsanforderungen.'
   }
   // French
   81: {
     value: 'Jusqu\'à X XXX $',
     description: 'Description en français.',
     requirements: 'Conditions d\'éligibilité.'
   }
   // Spanish
   81: {
     value: 'Hasta $X.XXX',
     description: 'Descripción en español.',
     requirements: 'Requisitos de elegibilidad.'
   }
   // Italian
   81: {
     value: 'Fino a $X.XXX',
     description: 'Descrizione in italiano.',
     requirements: 'Requisiti di idoneità.'
   }
   // Portuguese
   81: {
     value: 'Até $X.XXX',
     description: 'Descrição em português.',
     requirements: 'Requisitos de elegibilidade.'
   }
   // Dutch
   81: {
     value: 'Tot $X.XXX',
     description: 'Beschrijving in het Nederlands.',
     requirements: 'Geschiktheidseisen.'
   }
   // Danish
   81: {
     value: 'Op til $X.XXX',
     description: 'Beskrivelse på dansk.',
     requirements: 'Berettigelseskrav.'
   }
   // Swedish
   81: {
     value: 'Upp till $X.XXX',
     description: 'Beskrivning på svenska.',
     requirements: 'Behörighetskrav.'
   }
   // Finnish
   81: {
     value: 'Jopa $X.XXX',
     description: 'Kuvaus suomeksi.',
     requirements: 'Kelpoisuusvaatimukset.'
   }
   // Norwegian
   81: {
     value: 'Opptil $X.XXX',
     description: 'Beskrivelse på norsk.',
     requirements: 'Kvalifiseringskrav.'
   }
   // Greek
   81: {
     value: 'Έως $X.XXX',
     description: 'Περιγραφή στα ελληνικά.',
     requirements: 'Απαιτήσεις επιλεξιμότητας.'
   }
   ```

3. **Update counts** - Update the subtitle in both `index.html` and `i18n.js` UI strings if the total program count changes.

### Add a new category

1. Add to `CATEGORIES` in `data.js` with a unique `id`
2. Add category color variable to `:root` in `styles.css` (e.g., `--cat-newcat: #hex`)
3. Add `.category-heading[data-cat="newcat"]` rules in both `styles.css` and `print.css`
4. Add translations in `CATEGORIES_I18N` in `i18n.js`

### Add a new language

1. Add a new key to `UI` in `i18n.js` (e.g., `es: { ... }`) with all UI strings including `dealCredits`, `dealFree`, `dealDiscount`
2. Add a new key to `CATEGORIES_I18N` (e.g., `es: { ... }`)
3. Add a new key to `PERKS_I18N` with all perk translations
4. Add a new flag `<button class="lang-flag" data-lang="es" aria-label="Español">🇪🇸</button>` to the `#lang-toggle` div in `index.html`

No changes needed in `app.js` or `styles.css` — the language system auto-detects new languages from the i18n data and flag buttons.

---

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile Safari / Chrome on iOS/Android

The site uses modern CSS features (custom properties, grid, backdrop-filter, `gap` in flexbox) that are supported in all evergreen browsers. Print output has been optimized for Chrome's PDF renderer.

---

## License

This project is licensed under the [MIT License](LICENSE).

You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of this software. Attribution is appreciated but not required.

In short: do whatever you want with it. If you build something cool on top of it, we'd love to hear about it!
