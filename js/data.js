const CATEGORIES = [
  { id: 'cloud', name: 'Cloud Infrastructure', icon: 'cloud' },
  { id: 'ai', name: 'AI & Machine Learning', icon: 'cpu' },
  { id: 'analytics', name: 'Analytics & Monitoring', icon: 'chart' },
  { id: 'devtools', name: 'Developer Tools', icon: 'code' },
  { id: 'database', name: 'Database Services', icon: 'database' },
  { id: 'communication', name: 'Communication & Support', icon: 'message' },
  { id: 'design', name: 'Design & Collaboration', icon: 'palette' },
  { id: 'financial', name: 'Financial & Legal', icon: 'briefcase' },
  { id: 'other', name: 'Other Services', icon: 'grid' }
];

const PERKS = [
  // === Cloud Infrastructure ===
  {
    id: 1,
    company: 'Google Cloud',
    program: 'Google for Startups Cloud Program',
    value: 'Up to $350,000',
    valueSortable: 350000,
    description: 'Up to $350K in cloud credits over two years, plus Firebase access and technical support for eligible startups.',
    requirements: 'Seed to Series A. Up to $350K for AI-first startups.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://cloud.google.com/startup'
  },
  {
    id: 2,
    company: 'Cloudflare',
    program: 'Cloudflare for Startups',
    value: 'Up to $250,000',
    valueSortable: 250000,
    description: 'Credits covering Workers, Pages, R2 storage, D1 database for up to 3 domains.',
    requirements: 'Raised $50K\u2013$5M. Accelerator/partner affiliation. Software product required.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.cloudflare.com/forstartups/'
  },
  {
    id: 3,
    company: 'Microsoft',
    program: 'Microsoft for Startups Founders Hub',
    value: 'Up to $150,000',
    valueSortable: 150000,
    description: 'Azure credits plus GitHub Enterprise (20 seats), Microsoft 365, Visual Studio, and OpenAI credits.',
    requirements: 'All stages welcome. Privately held. No funding requirement for basic tier.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.microsoft.com/en-us/startups'
  },
  {
    id: 4,
    company: 'IBM',
    program: 'IBM for Startups',
    value: 'Up to $120,000',
    valueSortable: 120000,
    description: 'Cloud credits for 130+ IBM Cloud services with access to Watson AI APIs and technical support.',
    requirements: 'Early-stage, privately held. Building on IBM Cloud.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.ibm.com/products/cloud-startup-program'
  },
  {
    id: 5,
    company: 'Alibaba',
    program: 'Alibaba Cloud Startup Catalyst',
    value: 'Up to $120,000',
    valueSortable: 120000,
    description: 'Tiered cloud credits ($1K Launcher, $20K Gold, up to $100K Diamond) for compute, storage, AI, and more.',
    requirements: 'Must submit cloud usage proposal. Lifetime credits capped at $120K.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.alibabacloud.com/startup'
  },
  {
    id: 6,
    company: 'Akamai',
    program: 'Akamai Rise Startup Program',
    value: 'Up to $120,000',
    valueSortable: 120000,
    description: 'Cloud credits for Linode VMs, GPUs, storage with architecture guidance. Continued discounts in years 2\u20133.',
    requirements: 'Up to Series B. New to Akamai. Simple online application.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.linode.com/start-ups/rise/'
  },
  {
    id: 7,
    company: 'AWS',
    program: 'AWS Activate',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Credits covering EC2, S3, Lambda, RDS, DynamoDB and most AWS services with technical support.',
    requirements: 'Pre-Series B. Founded <10 years. $1K self-serve or up to $100K via partner.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://aws.amazon.com/activate/'
  },
  {
    id: 8,
    company: 'DigitalOcean',
    program: 'DigitalOcean Hatch',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Infrastructure credits for Droplets, Kubernetes, managed databases, and object storage.',
    requirements: 'Series A or less. \u226410M raised. Business email required.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.digitalocean.com/hatch'
  },
  {
    id: 9,
    company: 'OVHcloud',
    program: 'OVHcloud Startup Program',
    value: 'Up to \u20AC100,000',
    valueSortable: 100000,
    description: 'European cloud infrastructure credits with 6 hours of dedicated engineering support.',
    requirements: 'Early-stage (START: \u20AC10K) or Series A+ (SCALE: up to \u20AC100K).',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://startup.ovhcloud.com/en/'
  },
  {
    id: 10,
    company: 'Tencent',
    program: 'Tencent Cloud Startup Program',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Cloud credit vouchers plus 40% rebate on VM purchases in the first year, with technical training and marketing support.',
    requirements: 'Self-funded and VC-backed startups. Higher credits via partner VCs.',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.tencentcloud.com/act/pro/FreeTier'
  },
  {
    id: 11,
    company: 'Scaleway',
    program: 'Scaleway Startup Program',
    value: 'Up to \u20AC36,000',
    valueSortable: 36000,
    description: 'European cloud credits with up to 80% usage coverage for scale-ups and up to 5 years of perks for early joiners.',
    requirements: 'MVP to Series A+. Credits tiered by stage (\u20AC1K early, \u20AC3.6K seed, \u20AC36K growth).',
    category: 'cloud',
    dealType: 'credits',
    applyUrl: 'https://www.scaleway.com/en/startup-program/'
  },
  {
    id: 12,
    company: 'Oracle',
    program: 'Oracle for Startups',
    value: '$500 + 70% off',
    valueSortable: 500,
    description: '$500 in initial OCI credits plus 70% discount on Oracle Cloud services for two years, with mentorship and migration support.',
    requirements: 'Any stage worldwide (B2B or B2C). No equity taken.',
    category: 'cloud',
    dealType: 'discount',
    applyUrl: 'https://www.oracle.com/startup/'
  },
  {
    id: 13,
    company: 'Vercel',
    program: 'Vercel for Startups',
    value: 'Varies by partner',
    valueSortable: 0,
    description: 'Frontend cloud platform credits including automatic scaling and edge functions.',
    requirements: 'Seed to Series A. Via VC/accelerator partner.',
    category: 'cloud',
    dealType: 'other',
    applyUrl: 'https://vercel.com/startups'
  },

  // === AI & Machine Learning ===
  {
    id: 14,
    company: 'Anthropic',
    program: 'Anthropic Startup Program',
    value: '$25,000',
    valueSortable: 25000,
    description: 'Claude API credits with priority rate limits and access to exclusive founder events.',
    requirements: 'Early-stage. Backed by partner VC firm.',
    category: 'ai',
    dealType: 'credits',
    applyUrl: 'https://www.anthropic.com/startups'
  },
  {
    id: 15,
    company: 'Perplexity',
    program: 'Perplexity AI',
    value: '$5,000',
    valueSortable: 5000,
    description: 'API credits for AI-powered research and information retrieval capabilities.',
    requirements: 'Via partner programs. Contact for details.',
    category: 'ai',
    dealType: 'credits',
    applyUrl: 'https://www.perplexity.ai/'
  },
  {
    id: 16,
    company: 'ElevenLabs',
    program: 'ElevenLabs Grants Program',
    value: '~$4,000+',
    valueSortable: 4000,
    description: '33 million characters of Scale-tier access for text-to-speech and voice cloning over 12 months.',
    requirements: '<25 employees. Monetized product. Business email.',
    category: 'ai',
    dealType: 'credits',
    applyUrl: 'https://elevenlabs.io/grants'
  },
  {
    id: 17,
    company: 'OpenAI',
    program: 'OpenAI Startup Credits',
    value: 'Up to $2,500',
    valueSortable: 2500,
    description: 'Credits for GPT-4, GPT-4o, DALL-E and other models via partner programs.',
    requirements: 'Via VC, Microsoft for Startups, or partner programs.',
    category: 'ai',
    dealType: 'credits',
    applyUrl: 'https://openai.com/'
  },
  {
    id: 18,
    company: 'NVIDIA',
    program: 'NVIDIA Inception',
    value: 'Free + discounts',
    valueSortable: 0,
    description: 'GPU cloud credits, Deep Learning Institute training, preferred hardware pricing, VC networking, and co-marketing.',
    requirements: 'AI-focused startups at any stage. Free to join.',
    category: 'ai',
    dealType: 'other',
    applyUrl: 'https://www.nvidia.com/en-us/startups/'
  },
  {
    id: 19,
    company: 'Cohere',
    program: 'Cohere for Startups',
    value: '~25% off',
    valueSortable: 0,
    description: 'Discounted API pricing for NLP and large language model services with implementation guidance.',
    requirements: 'Early-stage startups leveraging NLP. Apply directly or via partner accelerators.',
    category: 'ai',
    dealType: 'discount',
    applyUrl: 'https://cohere.com/startups'
  },

  // === Analytics & Monitoring ===
  {
    id: 20,
    company: 'Datadog',
    program: 'Datadog for Startups',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Full observability platform free for 1 year: infrastructure monitoring, APM, logs, and security with no feature caps.',
    requirements: 'Series A or earlier. New to Datadog. Referral from partner VC/accelerator.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://www.datadoghq.com/partner/datadog-for-startups/'
  },
  {
    id: 21,
    company: 'Amplitude',
    program: 'Amplitude Startup Scholarship',
    value: '$50,000+',
    valueSortable: 50000,
    description: 'One year free Growth plan with up to 1.2 billion events, experimentation, session replay, and lifetime discounted pricing.',
    requirements: 'New customer. <$10M raised. <20 employees, or partner-affiliated.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://amplitude.com/startups'
  },
  {
    id: 22,
    company: 'Mixpanel',
    program: 'Mixpanel for Startups',
    value: '$50,000',
    valueSortable: 50000,
    description: 'One year free Growth plan with product analytics and session replay for up to 500K sessions.',
    requirements: '<5 years old. \u22648M funding. Must implement within 90 days.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://mixpanel.com/startups/'
  },
  {
    id: 23,
    company: 'PostHog',
    program: 'PostHog for Startups',
    value: '$50,000',
    valueSortable: 50000,
    description: 'All-in-one analytics, session replay, feature flags, A/B testing, and surveys.',
    requirements: '<2 years old. <$5M raised. Auto-approved.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://posthog.com/startups'
  },
  {
    id: 24,
    company: 'Twilio',
    program: 'Twilio Segment',
    value: '$25,000',
    valueSortable: 25000,
    description: 'Full Team Plan access for customer data platform connecting 450+ apps.',
    requirements: '<24 months old. <$5M funding. New to Segment.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://segment.com/startup-program/'
  },
  {
    id: 25,
    company: 'Sentry',
    program: 'Sentry for Startups',
    value: 'Up to $5,000',
    valueSortable: 5000,
    description: 'Credits for error tracking, crash reporting, and performance monitoring with priority support.',
    requirements: '<2 years old. <$5M raised. New to paid Sentry.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://sentry.io/for/startups/'
  },

  // === Developer Tools ===
  {
    id: 26,
    company: 'Retool',
    program: 'Retool Startup Program',
    value: 'Up to $60,000',
    valueSortable: 60000,
    description: 'One year free plus 25% off second year for building internal tools and dashboards.',
    requirements: '\u2264Series A. <$10M raised. Founded <10 years. New customers.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://retool.com/startups'
  },
  {
    id: 27,
    company: 'GitHub',
    program: 'GitHub for Startups',
    value: 'Up to $25,000',
    valueSortable: 25000,
    description: '20 seats of GitHub Enterprise free for 1 year with advanced CI/CD, security features, and technical expert access.',
    requirements: '\u2264Series B. New to GitHub Enterprise. Via partner VC/accelerator or direct.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://github.com/enterprise/startups'
  },
  {
    id: 28,
    company: 'Algolia',
    program: 'Algolia Startup Program',
    value: '$10,000',
    valueSortable: 10000,
    description: 'Search and discovery platform credits for building fast, relevant search experiences.',
    requirements: '<3 years old. <$5M equity funding. New to Algolia.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://www.algolia.com/startups/'
  },
  {
    id: 29,
    company: 'Notion',
    program: 'Notion for Startups',
    value: 'Up to $1,000',
    valueSortable: 1000,
    description: '6 months free on Business Plan with Notion AI for team collaboration and documentation.',
    requirements: '<100 employees. Non-paying Notion customer. Business email.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://www.notion.so/startups'
  },
  {
    id: 30,
    company: 'Miro',
    program: 'Miro for Startups',
    value: 'Up to $1,500',
    valueSortable: 1500,
    description: 'Credits for collaborative whiteboarding and visual workspace platform. Up to $1,500 via partner referrals.',
    requirements: 'Up to Series A. <7 years old. <$10M raised. <30 employees.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://miro.com/startups/'
  },
  {
    id: 31,
    company: 'Figma',
    program: 'Figma Startup Program',
    value: '$1,000',
    valueSortable: 1000,
    description: 'Design platform credits for collaborative interface design and prototyping.',
    requirements: 'Early-stage startups. 50% off for 6 months.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://www.figma.com/startups/'
  },
  {
    id: 32,
    company: 'JetBrains',
    program: 'JetBrains Startup Program',
    value: '50% off',
    valueSortable: 0,
    description: 'Half-price licensing on up to 10 seats for the full JetBrains IDE suite and team tools like YouTrack.',
    requirements: '<5 years old. <100 employees. Renewable annually up to 5 years.',
    category: 'devtools',
    dealType: 'discount',
    applyUrl: 'https://www.jetbrains.com/startups/'
  },
  {
    id: 33,
    company: 'Okta',
    program: 'Okta for Startups',
    value: '1 year free',
    valueSortable: 0,
    description: 'Free Okta Identity Cloud for up to 25 users and Auth0 for up to 25,000 external users for one year.',
    requirements: '\u226425 employees. New customer. Standard pricing after 1 year.',
    category: 'devtools',
    dealType: 'free',
    applyUrl: 'https://auth0.com/startups'
  },
  {
    id: 34,
    company: 'Linear',
    program: 'Linear for Startups',
    value: 'Up to 6 months free',
    valueSortable: 0,
    description: 'Modern issue tracking and project management tool built for software teams.',
    requirements: '<50 employees. Partner affiliation required.',
    category: 'devtools',
    dealType: 'free',
    applyUrl: 'https://linear.app/startups'
  },
  {
    id: 35,
    company: 'Atlassian',
    program: 'Atlassian for Startups',
    value: 'Free / discounted',
    valueSortable: 0,
    description: 'Free or discounted access to Jira, Confluence, and Trello for project management.',
    requirements: '\u226410M funding. VC-funded or partner accelerator. New customer.',
    category: 'devtools',
    dealType: 'discount',
    applyUrl: 'https://www.atlassian.com/software/startups'
  },

  // === Database Services ===
  {
    id: 36,
    company: 'MongoDB',
    program: 'MongoDB for Startups',
    value: 'Up to $20,000',
    valueSortable: 20000,
    description: 'Atlas cloud database credits with technical support and MongoDB University access.',
    requirements: 'Series A or earlier. Software-based product.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://www.mongodb.com/startups'
  },
  {
    id: 37,
    company: 'Couchbase',
    program: 'Couchbase Capella Starter Kit',
    value: '$12,750',
    valueSortable: 12750,
    description: 'Capella credits, consulting days, and professional certification for NoSQL database.',
    requirements: 'New Couchbase Capella customer.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://www.couchbase.com/startup-kit/'
  },
  {
    id: 38,
    company: 'Supabase',
    program: 'Supabase Startup Credits',
    value: '$300',
    valueSortable: 300,
    description: 'Open-source Firebase alternative with Postgres database, authentication, and storage.',
    requirements: 'Via AWS Activate program.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://supabase.com/startups'
  },
  {
    id: 39,
    company: 'PlanetScale',
    program: 'PlanetScale Startup Program',
    value: 'Varies',
    valueSortable: 0,
    description: 'Credits for serverless MySQL platform with branching and zero-downtime schema changes.',
    requirements: 'Contact for eligibility details.',
    category: 'database',
    dealType: 'other',
    applyUrl: 'https://planetscale.com/'
  },

  // === Communication & Support ===
  {
    id: 40,
    company: 'Twilio',
    program: 'Twilio Startups',
    value: '$500',
    valueSortable: 500,
    description: 'Credits for voice, video, SMS, and messaging APIs to build communication features.',
    requirements: 'Must have Twilio/SendGrid/Segment account.',
    category: 'communication',
    dealType: 'credits',
    applyUrl: 'https://www.twilio.com/en-us/startups'
  },
  {
    id: 41,
    company: 'SendGrid',
    program: 'SendGrid Startup Program',
    value: '$500',
    valueSortable: 500,
    description: 'Credits for transactional and marketing email APIs with deliverability support.',
    requirements: 'Early-stage. Often bundled via AWS Activate or accelerator perk packs.',
    category: 'communication',
    dealType: 'credits',
    applyUrl: 'https://sendgrid.com/en-us/solutions/sendgrid-for-startups'
  },
  {
    id: 42,
    company: 'Intercom',
    program: 'Intercom Early Stage Program',
    value: 'Up to 95% off',
    valueSortable: 0,
    description: 'Deep discount on customer messaging platform for engagement, support, and marketing.',
    requirements: '\u2264$1M funding. <2 years old. <5 employees. New customer.',
    category: 'communication',
    dealType: 'discount',
    applyUrl: 'https://www.intercom.com/early-stage'
  },
  {
    id: 43,
    company: 'HubSpot',
    program: 'HubSpot for Startups',
    value: 'Up to 90% off',
    valueSortable: 0,
    description: 'CRM, marketing automation, sales, and customer service tools at startup pricing.',
    requirements: 'Seed to Series A. Partner association or verifiable funding.',
    category: 'communication',
    dealType: 'discount',
    applyUrl: 'https://www.hubspot.com/startups'
  },
  {
    id: 44,
    company: 'Slack',
    program: 'Slack for Startups',
    value: 'Up to 85% off',
    valueSortable: 0,
    description: 'Discounted access to Slack paid plans with full team collaboration and integrations.',
    requirements: 'Via accelerator, VC portfolio, or partner programs (e.g. Microsoft Founders Hub).',
    category: 'communication',
    dealType: 'discount',
    applyUrl: 'https://slack.com/solutions/startups'
  },
  {
    id: 45,
    company: 'Zendesk',
    program: 'Zendesk for Startups',
    value: '6 months free',
    valueSortable: 0,
    description: 'Customer service and help desk software free for qualifying early-stage startups.',
    requirements: 'New customer. Up to Series B. <50 employees.',
    category: 'communication',
    dealType: 'free',
    applyUrl: 'https://www.zendesk.com/startups/'
  },
  {
    id: 46,
    company: 'Pipedrive',
    program: 'Pipedrive for Startups',
    value: '50% off',
    valueSortable: 0,
    description: 'Discounted sales CRM with deal pipeline tracking, contacts, and automations.',
    requirements: 'Early-stage. New Pipedrive customers.',
    category: 'communication',
    dealType: 'discount',
    applyUrl: 'https://www.pipedrive.com/en/startup-deal'
  },

  // === Design & Collaboration ===
  {
    id: 47,
    company: 'Canva',
    program: 'Canva for Teams',
    value: 'Free + discounts',
    valueSortable: 0,
    description: 'Design platform for creating marketing materials, presentations, and brand assets.',
    requirements: 'Free tier available. No formal startup program.',
    category: 'design',
    dealType: 'other',
    applyUrl: 'https://www.canva.com/for-teams/'
  },

  // === Financial & Legal ===
  {
    id: 48,
    company: 'Carta',
    program: 'Carta Launch',
    value: 'Free',
    valueSortable: 0,
    description: 'Free cap table management, equity issuance, SAFEs, and 409A valuations for early-stage companies.',
    requirements: 'Raised <$1M. \u226425 stakeholders. Free until thresholds exceeded.',
    category: 'financial',
    dealType: 'other',
    applyUrl: 'https://carta.com/launch/'
  },
  {
    id: 49,
    company: 'Stripe',
    program: 'Stripe Atlas',
    value: '$150 off',
    valueSortable: 150,
    description: 'Discounted Delaware C-corp incorporation with banking, tax, and partner perks.',
    requirements: 'Available in 140+ countries. $500 incorporation fee.',
    category: 'financial',
    dealType: 'other',
    applyUrl: 'https://stripe.com/atlas'
  },
  {
    id: 50,
    company: 'Brex',
    program: 'Brex for Startups',
    value: 'Partner perks',
    valueSortable: 0,
    description: 'Corporate card with no personal guarantee and access to exclusive partner deals.',
    requirements: 'US-based. EIN required. $50K min cash balance.',
    category: 'financial',
    dealType: 'other',
    applyUrl: 'https://www.brex.com/startups'
  },
  {
    id: 51,
    company: 'Ramp',
    program: 'Ramp Partner Perks',
    value: 'Software discounts',
    valueSortable: 0,
    description: 'Corporate card and expense management with OpenAI credits and software discounts.',
    requirements: 'US-based LLC/Corp/LP. $75K in US business bank account.',
    category: 'financial',
    dealType: 'other',
    applyUrl: 'https://ramp.com/partners'
  },

  // === Other Services ===
  {
    id: 53,
    company: 'Freshworks',
    program: 'Freshworks for Startups',
    value: 'Up to $10,000',
    valueSortable: 10000,
    description: 'Credits for CRM, marketing automation, and service management suite.',
    requirements: '<Series B. <30 agents. 90% off if \u22644M raised.',
    category: 'other',
    dealType: 'credits',
    applyUrl: 'https://www.freshworks.com/for-startups/'
  },
  {
    id: 54,
    company: 'Dropbox',
    program: 'Dropbox for Startups',
    value: '40-90% off',
    valueSortable: 0,
    description: 'Discounted access to Dropbox, DocSend, and Dropbox Sign for file management.',
    requirements: 'Via partner programs. 40% off Standard/Advanced.',
    category: 'other',
    dealType: 'discount',
    applyUrl: 'https://www.dropbox.com/startups'
  },
  {
    id: 55,
    company: 'Zoho',
    program: 'Zoho One for Startups',
    value: '1 year free',
    valueSortable: 0,
    description: 'Free year of 40+ applications bundle including CRM, email, project management, and HR.',
    requirements: 'New Zoho user. DPIIT certificate (India) or partner. Limited regions.',
    category: 'other',
    dealType: 'free',
    applyUrl: 'https://www.zoho.com/one/startups.html'
  },
  {
    id: 56,
    company: 'Sanity',
    program: 'Sanity Startup Program',
    value: 'Up to $9,000',
    valueSortable: 9000,
    description: 'One year free Growth plan for headless CMS and content platform.',
    requirements: '\u226420 employees. \u2264$5M funding. Via VC/incubator partners.',
    category: 'other',
    dealType: 'credits',
    applyUrl: 'https://www.sanity.io/startups'
  },
  {
    id: 57,
    company: 'Mux',
    program: 'Mux for Startups',
    value: '$500+',
    valueSortable: 500,
    description: 'Credits for video streaming and encoding infrastructure with potential for more via partner connections.',
    requirements: 'Apply. Investor/partner may unlock bigger packages.',
    category: 'other',
    dealType: 'credits',
    applyUrl: 'https://www.mux.com/startups'
  },

  // === Database Services (continued) ===
  {
    id: 58,
    company: 'Snowflake',
    program: 'Snowflake Startup Accelerator',
    value: 'Up to $1,000,000',
    valueSortable: 1000000,
    description: 'Up to $1M in free Snowflake credits on AWS over four years through the startup accelerator ecosystem.',
    requirements: 'Building on Snowflake. Through accelerator ecosystem.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://www.snowflake.com/en/data-cloud/startups/'
  },
  {
    id: 59,
    company: 'Neon',
    program: 'Neon Startup Program',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Serverless Postgres credits over 12 months with support for startup workloads.',
    requirements: 'Apply. Rolling review for startups.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://neon.com/startups'
  },
  {
    id: 60,
    company: 'Aiven',
    program: 'Aiven for Startups',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Credits for managed open-source data services including Kafka, Postgres, Redis, and more over 12 months.',
    requirements: 'Tiered by stage/funding. Partner/VC/incubator affiliation common.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://aiven.io/startups'
  },
  {
    id: 61,
    company: 'Redis',
    program: 'Redis Startups Program',
    value: '6 months free',
    valueSortable: 0,
    description: 'Free Redis cloud usage for 6 months for qualifying startups.',
    requirements: 'Qualifying startups. Apply for access.',
    category: 'database',
    dealType: 'free',
    applyUrl: 'https://redis.io/startups/'
  },
  {
    id: 62,
    company: 'Pinecone',
    program: 'Pinecone for Startups',
    value: 'Free + credits',
    valueSortable: 0,
    description: 'Free Standard tier plus Pro support with usage credits and discounts for vector database.',
    requirements: '<100 employees. Series A or earlier.',
    category: 'database',
    dealType: 'other',
    applyUrl: 'https://www.pinecone.io/startup-program/'
  },
  {
    id: 63,
    company: 'CockroachDB',
    program: 'CockroachDB Cloud Credits',
    value: '$400',
    valueSortable: 400,
    description: '$400 in credits plus ongoing free allowance on basic tiers for distributed SQL database.',
    requirements: 'Sign up. See pricing page for details.',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://www.cockroachlabs.com/pricing/'
  },
  {
    id: 64,
    company: 'Confluent',
    program: 'Confluent for Startups',
    value: 'Credits + support',
    valueSortable: 0,
    description: 'Credits, technical help, and community access for real-time data streaming with Apache Kafka.',
    requirements: 'Apply. AI Accelerator track also available.',
    category: 'database',
    dealType: 'other',
    applyUrl: 'https://www.confluent.io/startups/'
  },

  // === Analytics & Monitoring (continued) ===
  {
    id: 65,
    company: 'Grafana Labs',
    program: 'Grafana Labs Startup Program',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Grafana Cloud credits for 12 months covering logs, metrics, traces, profiling, and synthetics.',
    requirements: 'Eligible startups. Apply for the program.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://grafana.com/blog/grafana-labs-startup-program/'
  },
  {
    id: 66,
    company: 'Statsig',
    program: 'Statsig for Startups',
    value: '$50,000',
    valueSortable: 50000,
    description: '1B events and Enterprise access for 12 months for feature flags, experimentation, and analytics.',
    requirements: 'Founded <5 years. <$50M funding.',
    category: 'analytics',
    dealType: 'credits',
    applyUrl: 'https://www.statsig.com/startups'
  },

  // === Developer Tools (continued) ===
  {
    id: 67,
    company: 'GitLab',
    program: 'GitLab for Startups',
    value: '1 year free',
    valueSortable: 0,
    description: 'GitLab Ultimate free for 1 year (up to 20 seats) for seed-stage startups with year-2 discounts.',
    requirements: 'Seed: up to $5M funding. Series A/B get discounted pricing.',
    category: 'devtools',
    dealType: 'free',
    applyUrl: 'https://about.gitlab.com/solutions/startups/'
  },
  {
    id: 68,
    company: 'Graphite',
    program: 'Graphite for Startups',
    value: '$1,500',
    valueSortable: 1500,
    description: '$1,500 credit valid for 12 months on Team plan for PR and code review workflow tooling.',
    requirements: 'Apply via email with company stage details.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://graphite.dev/docs/graphite-for-startups'
  },
  {
    id: 69,
    company: 'Temporal',
    program: 'Temporal Cloud for Startups',
    value: '$6,000',
    valueSortable: 6000,
    description: '$6,000 in Temporal Cloud credits for durable workflow orchestration platform.',
    requirements: 'Funded startups. \u2264$30M raised.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://temporal.io/startup'
  },

  // === AI & Machine Learning (continued) ===
  {
    id: 70,
    company: 'RunPod',
    program: 'RunPod Startup Grants',
    value: 'Up to 1,000 H100 hours',
    valueSortable: 0,
    description: 'Up to 1,000 free H100 compute hours, 1M free serverless GPU requests, plus multi-node tracks.',
    requirements: 'Apply. Credits tailored to goals/use case.',
    category: 'ai',
    dealType: 'other',
    applyUrl: 'https://www.runpod.io/startup-program'
  },
  {
    id: 71,
    company: 'CoreWeave',
    program: 'CoreWeave Accelerator Program',
    value: 'Credits + discounts',
    valueSortable: 0,
    description: 'GPU cloud credits, compute discounts, and support for AI startups through cohort-based accelerator.',
    requirements: 'Accelerator cohort-based. Apply for admission.',
    category: 'ai',
    dealType: 'other',
    applyUrl: 'https://www.coreweave.com/blog/coreweave-launches-startup-accelerator-program-democratizing-access-to-gpu-compute-in-the-cloud'
  },
  {
    id: 72,
    company: 'AWS',
    program: 'AWS Generative AI Accelerator',
    value: 'Up to $1,000,000',
    valueSortable: 1000000,
    description: 'Up to $1M in AWS credits for selected startups through an 8-week generative AI accelerator program.',
    requirements: 'Competitive application. Separate from AWS Activate.',
    category: 'ai',
    dealType: 'credits',
    applyUrl: 'https://aws.amazon.com/startups/generative-ai/accelerator/'
  },

  // === Developer Tools (continued) ===
  {
    id: 73,
    company: '1Password',
    program: '1Password for Startups',
    value: '6 months free',
    valueSortable: 2000,
    description: '6 months free on 1Password Business for password management, secure vaults, and team credential sharing.',
    requirements: 'New accounts only. Via partner programs (Founder Club, Ramp).',
    category: 'devtools',
    dealType: 'free',
    applyUrl: 'https://1password.com/business'
  },
  {
    id: 74,
    company: 'Airtable',
    program: 'Airtable for Startups',
    value: 'Up to $2,000',
    valueSortable: 2000,
    description: 'Credits for no-code database and project management platform with 50+ pre-built templates.',
    requirements: 'Early-stage. <50 employees. New to Airtable credits. Up to $2K via partner programs.',
    category: 'devtools',
    dealType: 'credits',
    applyUrl: 'https://airtable.com/startups'
  },

  // === Financial & Legal (continued) ===
  {
    id: 75,
    company: 'Chargebee',
    program: 'Chargebee for Startups',
    value: 'Over $4,000',
    valueSortable: 4000,
    description: '40% off Performance plan in year 1, 20% off year 2, with white-glove onboarding for subscription billing.',
    requirements: 'Partner accelerator/VC network. New customer. Raised <$5M.',
    category: 'financial',
    dealType: 'discount',
    applyUrl: 'https://www.chargebee.com/startups/'
  },

  // === Communication & Support (continued) ===
  {
    id: 76,
    company: 'Front',
    program: 'Front for Startups',
    value: 'Up to $7,200',
    valueSortable: 7200,
    description: '6 months free on Growth plan (up to 15 users) with onboarding help and AI credits for customer communications.',
    requirements: 'New customer. Raised up to $10M. Funding profile or accelerator proof required.',
    category: 'communication',
    dealType: 'credits',
    applyUrl: 'https://front.com/startups'
  },
  {
    id: 77,
    company: 'Help Scout',
    program: 'Help Scout for Startups',
    value: '6 months free',
    valueSortable: 0,
    description: '6 months free access to shared inboxes, knowledge base, live chat, in-app messaging, and customer management.',
    requirements: 'New customer. <$1M ARR. Tech startup <2 years old. Bootstrappers welcome.',
    category: 'communication',
    dealType: 'free',
    applyUrl: 'https://www.helpscout.com/startup-program/'
  },
  {
    id: 78,
    company: 'Salesforce',
    program: 'Salesforce Launchpad',
    value: 'Up to $12,025',
    valueSortable: 12025,
    description: '50% off Pro Suite with up to 30 free licenses for 1 year, plus AI/GTM expert guidance and community access.',
    requirements: 'Venture-backed. Raised <$3M latest round. <30 users. New customer. US/Canada/EMEA.',
    category: 'communication',
    dealType: 'credits',
    applyUrl: 'https://invite.salesforce.com/launchpad'
  },

  // === Database Services (continued) ===
  {
    id: 79,
    company: 'Neo4j',
    program: 'Neo4j Startup Program',
    value: 'Up to $16,000',
    valueSortable: 16000,
    description: 'Up to $16K in AuraDB credits with expert graph engineer guidance, co-marketing, and community access.',
    requirements: 'Series B or earlier. \u226450 employees. <$3M revenue. Product company (not agencies).',
    category: 'database',
    dealType: 'credits',
    applyUrl: 'https://neo4j.com/startup-program/'
  }
];
