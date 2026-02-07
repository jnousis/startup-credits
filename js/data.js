const CATEGORIES = [
  { id: 'cloud', name: 'Cloud Infrastructure', icon: 'cloud' },
  { id: 'ai', name: 'AI & Machine Learning', icon: 'cpu' },
  { id: 'analytics', name: 'Analytics & Monitoring', icon: 'chart' },
  { id: 'devtools', name: 'Developer Tools', icon: 'code' },
  { id: 'database', name: 'Database Services', icon: 'database' },
  { id: 'communication', name: 'Communication & Support', icon: 'message' },
  { id: 'design', name: 'Design & Collaboration', icon: 'palette' },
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
    applyUrl: 'https://www.microsoft.com/en-us/startups'
  },
  {
    id: 4,
    company: 'AWS',
    program: 'AWS Activate',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Credits covering EC2, S3, Lambda, RDS, DynamoDB and most AWS services with technical support.',
    requirements: 'Pre-Series B. Founded <10 years. $1K self-serve or up to $100K via partner.',
    category: 'cloud',
    applyUrl: 'https://aws.amazon.com/activate/'
  },
  {
    id: 5,
    company: 'DigitalOcean',
    program: 'DigitalOcean Hatch',
    value: 'Up to $100,000',
    valueSortable: 100000,
    description: 'Infrastructure credits for Droplets, Kubernetes, managed databases, and object storage.',
    requirements: 'Series A or less. \u226410M raised. Business email required.',
    category: 'cloud',
    applyUrl: 'https://www.digitalocean.com/hatch'
  },
  {
    id: 6,
    company: 'OVHcloud',
    program: 'OVHcloud Startup Program',
    value: 'Up to \u20AC100,000',
    valueSortable: 100000,
    description: 'European cloud infrastructure credits with 6 hours of dedicated engineering support.',
    requirements: 'Early-stage (START: \u20AC10K) or Series A+ (SCALE: up to \u20AC100K).',
    category: 'cloud',
    applyUrl: 'https://startup.ovhcloud.com/en/'
  },
  {
    id: 7,
    company: 'Vercel',
    program: 'Vercel for Startups',
    value: 'Varies by partner',
    valueSortable: 0,
    description: 'Frontend cloud platform credits including automatic scaling and edge functions.',
    requirements: 'Seed to Series A. Via VC/accelerator partner.',
    category: 'cloud',
    applyUrl: 'https://vercel.com/startups'
  },

  // === AI & Machine Learning ===
  {
    id: 8,
    company: 'Anthropic',
    program: 'Anthropic Startup Program',
    value: '$25,000',
    valueSortable: 25000,
    description: 'Claude API credits with priority rate limits and access to exclusive founder events.',
    requirements: 'Early-stage. Backed by partner VC firm.',
    category: 'ai',
    applyUrl: 'https://www.anthropic.com/startups'
  },
  {
    id: 9,
    company: 'Perplexity',
    program: 'Perplexity AI',
    value: '$5,000',
    valueSortable: 5000,
    description: 'API credits for AI-powered research and information retrieval capabilities.',
    requirements: 'Via partner programs. Contact for details.',
    category: 'ai',
    applyUrl: 'https://www.perplexity.ai/'
  },
  {
    id: 10,
    company: 'ElevenLabs',
    program: 'ElevenLabs Grants Program',
    value: '~$4,000+',
    valueSortable: 4000,
    description: '33 million characters of Scale-tier access for text-to-speech and voice cloning over 12 months.',
    requirements: '<25 employees. Monetized product. Business email.',
    category: 'ai',
    applyUrl: 'https://elevenlabs.io/grants'
  },
  {
    id: 11,
    company: 'OpenAI',
    program: 'OpenAI Startup Credits',
    value: 'Up to $2,500',
    valueSortable: 2500,
    description: 'Credits for GPT-4, GPT-4o, DALL-E and other models via partner programs.',
    requirements: 'Via VC, Microsoft for Startups, or partner programs.',
    category: 'ai',
    applyUrl: 'https://openai.com/'
  },

  // === Analytics & Monitoring ===
  {
    id: 12,
    company: 'Mixpanel',
    program: 'Mixpanel for Startups',
    value: '$50,000',
    valueSortable: 50000,
    description: 'One year free Growth plan with product analytics and session replay for up to 500K sessions.',
    requirements: '<5 years old. \u22648M funding. Must implement within 90 days.',
    category: 'analytics',
    applyUrl: 'https://mixpanel.com/startups/'
  },
  {
    id: 13,
    company: 'PostHog',
    program: 'PostHog for Startups',
    value: '$50,000',
    valueSortable: 50000,
    description: 'All-in-one analytics, session replay, feature flags, A/B testing, and surveys.',
    requirements: '<2 years old. <$5M raised. Auto-approved.',
    category: 'analytics',
    applyUrl: 'https://posthog.com/startups'
  },
  {
    id: 14,
    company: 'Twilio',
    program: 'Twilio Segment',
    value: '$25,000',
    valueSortable: 25000,
    description: 'Full Team Plan access for customer data platform connecting 450+ apps.',
    requirements: '<24 months old. <$5M funding. New to Segment.',
    category: 'analytics',
    applyUrl: 'https://segment.com/startup-program/'
  },
  {
    id: 15,
    company: 'Amplitude',
    program: 'Amplitude Startup Scholarship',
    value: '1 year free',
    valueSortable: 0,
    description: 'One year free Growth plan for product analytics and experimentation platform.',
    requirements: '<20 employees and <$10M funding, or partner-affiliated.',
    category: 'analytics',
    applyUrl: 'https://amplitude.com/startups'
  },
  {
    id: 16,
    company: 'Datadog',
    program: 'Datadog for Startups',
    value: '1 year free',
    valueSortable: 0,
    description: 'Comprehensive monitoring including APM, infrastructure monitoring, and log management.',
    requirements: 'New to Datadog. Must apply via referral partner.',
    category: 'analytics',
    applyUrl: 'https://www.datadoghq.com/partner/startups/'
  },
  {
    id: 17,
    company: 'Sentry',
    program: 'Sentry Startup Program',
    value: 'Free + discounts',
    valueSortable: 0,
    description: 'Error tracking and performance monitoring with free tier and startup discounts.',
    requirements: '<2 years old. <$5M raised. New to paid Sentry.',
    category: 'analytics',
    applyUrl: 'https://sentry.io/for/startups/'
  },

  // === Developer Tools ===
  {
    id: 18,
    company: 'Retool',
    program: 'Retool Startup Program',
    value: 'Up to $60,000',
    valueSortable: 60000,
    description: 'One year free plus 25% off second year for building internal tools and dashboards.',
    requirements: '\u2264Series A. <$10M raised. Founded <10 years. New customers.',
    category: 'devtools',
    applyUrl: 'https://retool.com/startups'
  },
  {
    id: 19,
    company: 'Algolia',
    program: 'Algolia Startup Program',
    value: '$10,000',
    valueSortable: 10000,
    description: 'Search and discovery platform credits for building fast, relevant search experiences.',
    requirements: '<3 years old. <$5M equity funding. New to Algolia.',
    category: 'devtools',
    applyUrl: 'https://www.algolia.com/startups/'
  },
  {
    id: 20,
    company: 'Notion',
    program: 'Notion for Startups',
    value: 'Up to $1,000',
    valueSortable: 1000,
    description: '6 months free on Business Plan with Notion AI for team collaboration and documentation.',
    requirements: '<100 employees. Non-paying Notion customer. Business email.',
    category: 'devtools',
    applyUrl: 'https://www.notion.so/startups'
  },
  {
    id: 21,
    company: 'Miro',
    program: 'Miro for Startups',
    value: '$1,000',
    valueSortable: 1000,
    description: 'Credits for collaborative whiteboarding and visual workspace platform.',
    requirements: '<7 years old. <$10M raised. <30 employees.',
    category: 'devtools',
    applyUrl: 'https://miro.com/startups/'
  },
  {
    id: 22,
    company: 'Figma',
    program: 'Figma Startup Program',
    value: '$1,000',
    valueSortable: 1000,
    description: 'Design platform credits for collaborative interface design and prototyping.',
    requirements: 'Early-stage startups. 50% off for 6 months.',
    category: 'devtools',
    applyUrl: 'https://www.figma.com/startups/'
  },
  {
    id: 23,
    company: 'GitHub',
    program: 'GitHub for Startups',
    value: '20 free seats',
    valueSortable: 0,
    description: '20 seats of GitHub Enterprise free for 12 months for code hosting and collaboration.',
    requirements: 'Series B or earlier. New to GitHub Enterprise.',
    category: 'devtools',
    applyUrl: 'https://github.com/enterprise/startups'
  },
  {
    id: 24,
    company: 'Linear',
    program: 'Linear for Startups',
    value: 'Up to 6 months free',
    valueSortable: 0,
    description: 'Modern issue tracking and project management tool built for software teams.',
    requirements: '<50 employees. Partner affiliation required.',
    category: 'devtools',
    applyUrl: 'https://linear.app/startups'
  },
  {
    id: 25,
    company: 'Atlassian',
    program: 'Atlassian for Startups',
    value: 'Free / discounted',
    valueSortable: 0,
    description: 'Free or discounted access to Jira, Confluence, and Trello for project management.',
    requirements: '\u226410M funding. VC-funded or partner accelerator. New customer.',
    category: 'devtools',
    applyUrl: 'https://www.atlassian.com/software/startups'
  },

  // === Database Services ===
  {
    id: 26,
    company: 'MongoDB',
    program: 'MongoDB for Startups',
    value: 'Up to $20,000',
    valueSortable: 20000,
    description: 'Atlas cloud database credits with technical support and MongoDB University access.',
    requirements: 'Series A or earlier. Software-based product.',
    category: 'database',
    applyUrl: 'https://www.mongodb.com/startups'
  },
  {
    id: 27,
    company: 'Couchbase',
    program: 'Couchbase Capella Starter Kit',
    value: '$12,750',
    valueSortable: 12750,
    description: 'Capella credits, consulting days, and professional certification for NoSQL database.',
    requirements: 'New Couchbase Capella customer.',
    category: 'database',
    applyUrl: 'https://www.couchbase.com/startup-kit/'
  },
  {
    id: 28,
    company: 'Supabase',
    program: 'Supabase Startup Credits',
    value: '$300',
    valueSortable: 300,
    description: 'Open-source Firebase alternative with Postgres database, authentication, and storage.',
    requirements: 'Via AWS Activate program.',
    category: 'database',
    applyUrl: 'https://supabase.com/startups'
  },
  {
    id: 29,
    company: 'PlanetScale',
    program: 'PlanetScale Startup Program',
    value: 'Varies',
    valueSortable: 0,
    description: 'Credits for serverless MySQL platform with branching and zero-downtime schema changes.',
    requirements: 'Contact for eligibility details.',
    category: 'database',
    applyUrl: 'https://planetscale.com/'
  },

  // === Communication & Support ===
  {
    id: 30,
    company: 'Twilio',
    program: 'Twilio Startups',
    value: '$500',
    valueSortable: 500,
    description: 'Credits for voice, video, SMS, and messaging APIs to build communication features.',
    requirements: 'Must have Twilio/SendGrid/Segment account.',
    category: 'communication',
    applyUrl: 'https://www.twilio.com/en-us/startups'
  },
  {
    id: 31,
    company: 'Intercom',
    program: 'Intercom Early Stage Program',
    value: 'Up to 95% off',
    valueSortable: 0,
    description: 'Deep discount on customer messaging platform for engagement, support, and marketing.',
    requirements: '\u2264$1M funding. <2 years old. <5 employees. New customer.',
    category: 'communication',
    applyUrl: 'https://www.intercom.com/early-stage'
  },
  {
    id: 32,
    company: 'HubSpot',
    program: 'HubSpot for Startups',
    value: 'Up to 90% off',
    valueSortable: 0,
    description: 'CRM, marketing automation, sales, and customer service tools at startup pricing.',
    requirements: 'Seed to Series A. Partner association or verifiable funding.',
    category: 'communication',
    applyUrl: 'https://www.hubspot.com/startups'
  },
  {
    id: 33,
    company: 'Zendesk',
    program: 'Zendesk for Startups',
    value: '6 months free',
    valueSortable: 0,
    description: 'Customer service and help desk software free for qualifying early-stage startups.',
    requirements: 'New customer. Up to Series B. <50 employees.',
    category: 'communication',
    applyUrl: 'https://www.zendesk.com/startups/'
  },

  // === Design & Collaboration ===
  {
    id: 34,
    company: 'Canva',
    program: 'Canva for Teams',
    value: 'Free + discounts',
    valueSortable: 0,
    description: 'Design platform for creating marketing materials, presentations, and brand assets.',
    requirements: 'Free tier available. No formal startup program.',
    category: 'design',
    applyUrl: 'https://www.canva.com/for-teams/'
  },

  // === Other Services ===
  {
    id: 35,
    company: 'Freshworks',
    program: 'Freshworks for Startups',
    value: 'Up to $10,000',
    valueSortable: 10000,
    description: 'Credits for CRM, marketing automation, and service management suite.',
    requirements: '<Series B. <30 agents. 90% off if \u22644M raised.',
    category: 'other',
    applyUrl: 'https://www.freshworks.com/for-startups/'
  },
  {
    id: 36,
    company: 'Stripe',
    program: 'Stripe Atlas',
    value: '$150 off',
    valueSortable: 150,
    description: 'Discounted Delaware C-corp incorporation with banking, tax, and partner perks.',
    requirements: 'Available in 140+ countries. $500 incorporation fee.',
    category: 'other',
    applyUrl: 'https://stripe.com/atlas'
  },
  {
    id: 37,
    company: 'Dropbox',
    program: 'Dropbox for Startups',
    value: '40-90% off',
    valueSortable: 0,
    description: 'Discounted access to Dropbox, DocSend, and Dropbox Sign for file management.',
    requirements: 'Via partner programs. 40% off Standard/Advanced.',
    category: 'other',
    applyUrl: 'https://www.dropbox.com/startups'
  },
  {
    id: 38,
    company: 'Zoho',
    program: 'Zoho One for Startups',
    value: '1 year free',
    valueSortable: 0,
    description: 'Free year of 40+ applications bundle including CRM, email, project management, and HR.',
    requirements: 'New Zoho user. DPIIT certificate (India) or partner. Limited regions.',
    category: 'other',
    applyUrl: 'https://www.zoho.com/one/startups.html'
  },
  {
    id: 39,
    company: 'Brex',
    program: 'Brex for Startups',
    value: 'Partner perks',
    valueSortable: 0,
    description: 'Corporate card with no personal guarantee and access to exclusive partner deals.',
    requirements: 'US-based. EIN required. $50K min cash balance.',
    category: 'other',
    applyUrl: 'https://www.brex.com/startups'
  },
  {
    id: 40,
    company: 'Ramp',
    program: 'Ramp Partner Perks',
    value: 'Software discounts',
    valueSortable: 0,
    description: 'Corporate card and expense management with OpenAI credits and software discounts.',
    requirements: 'US-based LLC/Corp/LP. $75K in US business bank account.',
    category: 'other',
    applyUrl: 'https://ramp.com/partners'
  },
  {
    id: 41,
    company: 'Gusto',
    program: 'Gusto for Startups',
    value: 'Discounted',
    valueSortable: 0,
    description: 'Discounted payroll, benefits, and HR platform for growing startup teams.',
    requirements: 'New customers. Various promotional discounts available.',
    category: 'other',
    applyUrl: 'https://gusto.com/for-startups'
  }
];
