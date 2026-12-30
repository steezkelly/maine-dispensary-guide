export const directory = [
  {
    title: 'Advanced dispensary finder',
    task: 'Find a dispensary',
    audience: 'Visitors & residents',
    href: '/find-a-dispensary',
    excerpt:
      'Search Maine towns and businesses by program or use your location to sort nearby records.',
    guide: '/guides/all-cities',
  },
  {
    title: 'Maine purchase limits reference',
    task: 'Check purchase limits',
    audience: 'Shoppers & staff',
    href: '/tools/purchase-limits',
    excerpt:
      'Look up transaction, same-day and possession rules for your program.',
    guide: '/blog/how-much-weed-can-you-buy-in-maine',
  },
  {
    title: 'Visiting patient eligibility checker',
    task: 'Check an out-of-state card',
    audience: 'Visiting patients',
    href: '/tools/visiting-patients',
    excerpt:
      'Check the issuing jurisdiction against Maine’s list and prepare your documents.',
    guide: '/guides/maine-out-of-state-patient-reciprocity',
  },
  {
    title: 'Worker credential & renewal planner',
    task: 'Check my work credentials',
    audience: 'Workers',
    href: '/tools/worker-credentials',
    excerpt:
      'Find the application or renewal steps for an adult-use IIC or a medical assistant card.',
    guide: '/guides/maine-cannabis-worker-permit',
  },
  {
    title: 'Maine town comparison',
    task: 'Compare towns',
    audience: 'Operators',
    href: '/tools/compare-towns',
    excerpt:
      'Compare two leases alongside population, license counts, estimated fees and returns.',
    guide: '/guides/maine-cannabis-opt-in-tracker',
  },
  {
    title: 'Dispensary financial simulator · ROI calculator',
    task: 'Project cash flow and ROI',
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
  ...directory.map(({ title, task, href, excerpt }) => ({
    title,
    href,
    excerpt: task + '. ' + excerpt,
    category: 'Tools',
  })),
];
