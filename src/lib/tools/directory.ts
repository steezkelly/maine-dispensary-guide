export const directory = [
  {
    title: 'Maine Dispensary Finder and License Map',
    task: 'Find a dispensary',
    guideLabel: 'Browse Maine town guides',
    description: 'Search Maine dispensaries by town, business, street or license ID. Filter adult-use and medical records and see which locations have verified building pins.',
    audience: 'Visitors & residents',
    href: '/find-a-dispensary',
    excerpt:
      'Search Maine towns and businesses by program or use your location to sort nearby records.',
    guide: '/guides/all-cities',
  },
  {
    title: 'Maine Cannabis Purchase Limit Checker',
    task: 'Check purchase limits',
    guideLabel: 'How Maine purchase limits work',
    description: 'Check Maine cannabis purchase limits for adult use, Maine medical patients and visiting patients. Compare a single sale, earlier purchases and possession.',
    audience: 'Shoppers & staff',
    href: '/tools/purchase-limits',
    excerpt:
      'Look up transaction, same-day and possession rules for your program.',
    guide: '/blog/how-much-weed-can-you-buy-in-maine',
  },
  {
    title: 'Maine Out-of-State Medical Card Checker',
    searchAlias: 'Visiting patient eligibility checker',
    task: 'Check an out-of-state card',
    guideLabel: 'Maine medical cannabis reciprocity guide',
    description: 'Check whether Maine lists the state that issued your medical cannabis card. See which documents visiting patients should bring and what to confirm before travel.',
    audience: 'Visiting patients',
    href: '/tools/visiting-patients',
    excerpt:
      'Check the issuing jurisdiction against Maine’s list and prepare your documents.',
    guide: '/guides/maine-out-of-state-patient-reciprocity',
  },
  {
    title: 'Maine Cannabis Worker Credentials and IIC Renewal',
    task: 'Check my work credentials',
    guideLabel: 'Maine cannabis worker permit guide',
    description: 'Choose your cannabis job duties and card status to get a Maine adult-use IIC or medical assistant registration checklist. Check renewal steps and download a copy.',
    audience: 'Workers',
    href: '/tools/worker-credentials',
    excerpt:
      'Find the application or renewal steps for an adult-use IIC or a medical assistant card.',
    guide: '/guides/maine-cannabis-worker-permit',
  },
  {
    title: 'Compare Maine Towns for a Dispensary',
    searchAlias: 'Maine town comparison',
    task: 'Compare towns',
    guideLabel: 'Check municipal opt-in status',
    description: 'Compare two Maine dispensary locations by rent, licensing costs and active records per 10,000 residents. Estimate the extra sales needed to cover higher rent.',
    audience: 'Operators',
    href: '/tools/compare-towns',
    excerpt:
      'Compare two leases alongside population, license counts, estimated fees and returns.',
    guide: '/guides/maine-cannabis-opt-in-tracker',
  },
  {
    title: 'Dispensary financial simulator · ROI calculator',
    task: 'Project cash flow and ROI',
    guideLabel: 'Write a dispensary business plan',
    audience: 'Owners & investors',
    href: '/roi-calculator',
    excerpt:
      'Model one to 15 years of sales, expenses, financing and owner payouts. Download a report.',
    guide: '/guides/maine-dispensary-business-plan',
  },
];
export const toolIndex = [
  {
    title: 'Maine cannabis tools',
    href: '/tools',
    category: 'Tools',
    excerpt: 'All six free tools',
  },
  ...directory.map(({ title, task, href, excerpt, searchAlias }) => ({
    title,
    href,
    excerpt: [task, searchAlias, excerpt].filter(Boolean).join(' · '),
    category: 'Tools',
  })),
];
