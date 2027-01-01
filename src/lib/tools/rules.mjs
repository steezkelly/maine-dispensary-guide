const ocp = 'https://www1.maine.gov/dafs/ocp/';
const law = (title, id) =>
  'https://legislature.maine.gov/statutes/' +
  title +
  '/title' +
  title +
  'sec' +
  id +
  '.html';
export const reviewed = '2026-12-30';
export const sources = {
  iicLaw: ['Adult-use cards · §106', law('28-B', 106)],
  registryLaw: ['Medical cards · §2425-A', law(22, '2425-A')],
  restrictions: ['Medical restrictions · §2426', law(22, 2426)],
  adult: [
    'OCP adult-use IIC instructions',
    ocp + 'adult-use/application-process/iic-instructions',
  ],
  assistant: [
    'OCP medical card instructions',
    ocp +
      'medical-use/applications-forms/registryidentificationcard-instructions',
  ],
  states: [
    'OCP visiting patient list',
    'https://www11.maine.gov/dafs/ocp/medical-use/visiting-patients',
  ],
  visitor: ['Visiting patients · §2423-D', law(22, '2423-D')],
  cart: ['Store transactions · §504', law('28-B', 504)],
  day: [
    'Chapter 30 · page 36',
    'https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf#page=36',
  ],
  adultPossess: ['Adult possession · §1501', law('28-B', 1501)],
  dispensary: ['Dispensaries · §2428', law(22, 2428)],
  caregiver: ['Caregivers · §2423-A', law(22, '2423-A')],
  patient: ['Qualifying patients · §2423-A', law(22, '2423-A')],
};
export const approved =
  'Alaska|Arizona|Arkansas|California|Connecticut|Florida|Hawaii|Illinois|Iowa|Maryland|Massachusetts|Michigan|Minnesota|Missouri|Montana|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Dakota|Oklahoma|Oregon|Rhode Island|Utah|Virginia|Vermont|Washington|Washington, DC'.split(
    '|',
  );
export const jurisdictions = [
  ...approved,
  ...'Alabama|Colorado|Delaware|Georgia|Idaho|Indiana|Kansas|Kentucky|Louisiana|Maine|Mississippi|Nebraska|North Carolina|Ohio|Pennsylvania|South Carolina|South Dakota|Tennessee|Texas|West Virginia|Wisconsin|Wyoming'.split(
    '|',
  ),
].sort();
export function visit(state) {
  const listed = approved.includes(state);
  const title = listed
    ? state + ' is on Maine’s list'
    : state === 'Maine'
      ? 'Use the Maine resident guidance'
      : jurisdictions.includes(state)
        ? state + ' is absent from this list'
        : 'Verify the issuing jurisdiction';
  return {
    title,
    condition: listed
      ? 'Listing alone cannot establish eligibility. Bring valid medical certification and photo ID or a driver’s license from that same jurisdiction. Home-state restrictions still apply and the seller can decline.'
      : 'Confirm recognition directly with OCP before relying on your credential. Check the jurisdiction that issued the documents.',
    steps: [
      listed
        ? 'Recheck the live list before travel.'
        : 'Ask OCP about the issuing jurisdiction.',
      'Check your current state-issued patient credential.',
      'Match your photo ID to the issuing jurisdiction.',
      'Confirm limits with your home program and the Maine seller. A visitor may not cultivate or transfer harvested cannabis under this provision.',
    ],
    refs: ['states', 'visitor'],
  };
}
export function work({ program, role, access, stage, expiry }, today) {
  const au = program === 'au',
    refs = au ? ['adult', 'iicLaw'] : ['assistant', 'registryLaw'];
  if (!au && role === 'unsure')
    return {
      title: 'Confirm the medical role',
      condition:
        'Check whether the job falls under the medical assistant registration route.',
      steps: [
        'Describe the work to OCP.',
        'Confirm registration requirements with your employer.',
      ],
      refs,
    };
  if (role === 'unsure' || (au && role === 'other' && access !== 'yes'))
    return {
      title: 'Confirm the duties first',
      condition:
        'Ask your employer and OCP to confirm the role before starting regulated work.',
      steps: [
        'Check handling and principal duties.',
        'Verify authority to access sales or inventory systems.',
      ],
      refs,
    };
  const expired =
    stage === 'expired' || (stage === 'active' && expiry && expiry < today);
  const renew = stage === 'active' && !expired;
  const title = au
    ? renew
      ? 'Renew your adult-use IIC'
      : 'Apply for an adult-use IIC'
    : renew
      ? 'Renew a Registration'
      : 'Apply for a Registration';
  const condition = au
    ? renew
      ? 'Watch for the OCP invitation 60 days before expiration. Submit promptly. If the card expires before processing is complete, apply again.'
      : 'Get the required card before performing covered duties. Expired cards require a new application.'
    : renew
      ? 'Only a currently active registry card can use the renewal route.'
      : 'Expired cards and prior CGE or DSI assistant cards use the application route.';
  return {
    title,
    condition:
      condition +
      (au && role === 'principal'
        ? ' Review the principal background check in My checklist.'
        : '') +
      (stage === 'active' && expiry
        ? ' Entered expiration ' + expiry + '.'
        : ''),
    steps: au
      ? [
          renew
            ? 'Check the renewal invitation and email on file.'
            : 'Open the OCP individual application instructions.',
          'Prepare the required photo and release materials.',
          'OCP lists $50 for an IIC. Confirm the amount on your notice. The card lasts two years from issuance.',
          role === 'principal'
            ? 'Principals need a criminal history check every two years. Confirm the process with OCP.'
            : 'The IIC statute does not require a pre-issuance criminal history check for employees, contractors or support staff who are not principals.',
        ]
      : [
          'Choose Medical Cannabis Program in the licensing portal.',
          title + '.',
          renew
            ? 'Verify your current record.'
            : 'Select the registry identification card and disclose prior registrations as directed.',
          'OCP lists a $20 licensing fee. Confirm the amount on the notice and ask about annual registration charges.',
          'An assistant card lasts two years from issuance. The one-year caregiver card is separate. Confirm approval before working.',
        ],
    refs,
  };
}
export function limit(program, topic) {
  const adult = program === 'au',
    visitor = program === 'visitor';
  if (adult) {
    const period = {
      cart: 'One transaction',
      day: 'Same store · one day',
      samples: 'Samples and sales · 24 hours',
      possession: 'Possession at one time',
    }[topic];
    if (topic === 'samples')
      return {
        title: period + ' · 2.5 oz total',
        condition:
          'For adults 21 and older, count samples and purchases together over any 24 hours. The total may include up to 10 g of concentrate. A store may provide at most two samples per person per day.',
        steps: [
          'Check the sample limits in §504(12) for each product category.',
          'Include earlier samples and sales, even if a new calendar day has started. Check possession separately.',
        ],
        refs: ['cart', 'adultPossess', 'day'],
      };
    return {
      title: period + ' · 2.5 oz total',
      condition:
        'Adult use · age 21+. Up to 10 g of concentrate within that total. ' +
        (topic === 'day'
          ? 'The store may not knowingly exceed the limit across sales and samples in one day. If samples are involved, check the separate 24-hour rule too.'
          : 'Check both same-day sales and what you already possess.'),
      steps: [
        topic === 'day'
          ? 'Example — 2 oz earlier plus 1 oz later exceeds the same store’s daily limit.'
          : 'Count concentrate within the total.',
        'Include concentrate in edibles and inhalants. Confirm product classification with OCP. Plants and seedlings have separate limits.',
      ],
      refs: [
        topic === 'day' ? 'day' : topic === 'cart' ? 'cart' : 'adultPossess',
        'cart',
        'adultPossess',
        'day',
      ].filter((v, i, a) => a.indexOf(v) === i),
    };
  }
  if (visitor)
    return {
      title: 'Visiting patient · 2.5 oz over 15 days',
      condition:
        (topic === 'possession' ? 'Possession' : 'Dispensing') +
        ' of harvested cannabis is subject to the 15-day limit. Confirm eligibility, previous amounts and home-state restrictions.',
      steps: [
        'Check dates with the seller.',
        'Review your issuing jurisdiction and documents.',
      ],
      refs: ['visitor', 'dispensary', 'caregiver', 'states'],
    };
  if (topic === 'possession')
    return {
      title: 'Maine patient · up to 8 lb of harvested cannabis',
      condition:
        'Possession under §2423-A(1)(A) is separate from the 2.5 oz transaction limit. Check §2426 restrictions and confirm your qualifying status. Visitors have a different limit.',
      steps: [
        'Identify the product and amount already held.',
        'Check the statutory categories with OCP.',
      ],
      refs: ['patient', 'restrictions'],
    };
  return {
    title: 'Maine medical · 2.5 oz per transaction',
    condition:
      'For a qualifying Maine patient receiving harvested cannabis from a caregiver or dispensary. Check possession separately. The visitor period is different.',
    steps: [
      'Verify patient status and product category.',
      'Confirm applicable restrictions with the provider.',
    ],
    refs: ['dispensary', 'caregiver', 'patient'],
  };
}
