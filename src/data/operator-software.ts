export type ReferralKind = 'cash-referral' | 'customer-credit' | 'partner-application' | 'none';

export interface SoftwareSource {
  title: string;
  url: string;
  accessed: string;
}

export interface SoftwareFaq {
  question: string;
  answer: string;
}

export interface SoftwareSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  sourceRefs?: number[];
}

export interface SoftwareComparisonRow {
  name: string;
  bestFor: string;
  notes: string;
  profileSlug?: string;
  officialUrl?: string;
}

export interface ReferralStatus {
  kind: ReferralKind;
  summary: string;
  officialUrl?: string;
  mdgRelationship: 'inactive';
}

export interface SoftwareEvidence {
  pricingStatus: string;
  publicEvidence: string[];
  evaluationStatus: string;
}

export interface SoftwareEntry {
  slug: string;
  kind: 'category' | 'vendor';
  title: string;
  description: string;
  eyebrow: string;
  answer: string;
  sections: SoftwareSection[];
  comparison?: SoftwareComparisonRow[];
  faqs: SoftwareFaq[];
  sources: SoftwareSource[];
  reviewedDate: string;
  updatedDate?: string;
  relatedSlugs: string[];
  officialUrl?: string;
  referral?: ReferralStatus;
  evidence?: SoftwareEvidence;
}

export const SOFTWARE_PUBLICATION_DATE = '2026-07-21';
const reviewedDate = SOFTWARE_PUBLICATION_DATE;
const source = (title: string, url: string): SoftwareSource => ({ title, url, accessed: reviewedDate });

export function formatReviewMonth(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export const softwareEntries: SoftwareEntry[] = [
  {
    slug: "cannabis-crm-loyalty",
    kind: "category",
    title: "Does a Maine dispensary need separate loyalty software?",
    description: "A neutral Maine adult-use CRM evaluation guide: test point-of-sale redemption, consent, opt-outs, data exports and fees.",
    eyebrow: "Operator software guide",
    answer: "Not necessarily. First ask whether the POS already records rewards, applies them correctly and lets staff see who has opted into each kind of communication. An additional customer-management tool is useful only if it solves a gap the staff can describe and the vendor can demonstrate.",
    sections: [
      {
        id: "what-it-does",
        heading: "Compare the CRM with the point of sale",
        paragraphs: [
          "A separate customer-management system may add communications or rewards features, but that does not prove its data is synchronized. Identify which system owns the customer profile, reward balance and consent information."
        ]
      },
      {
        id: "maine-buying-checklist",
        heading: "Test what happens when someone changes their mind",
        paragraphs: [
          "Use test profiles, not real customer or patient data. Enroll a test customer in email but not texts, record a redemption, then opt them out. Check whether the POS, reporting screen and messaging system reflect the change and whether merging duplicates accidentally re-enables messages. Ask who can see purchase history and export consent records."
        ],
        bullets: [
          "Ask for a written description of consent and access controls.",
          "Test reward redemption, opt-out propagation, and profile merging.",
          "Request a sample export, fees and exit terms."
        ]
      },
      {
        id: "shortlist",
        heading: "Check rewards and messaging separately",
        paragraphs: [
          "A feature being available does not make a promotion lawful. Maine’s adult-use marketing statute and OCP rules apply in their own scope. Have applicable consent and commercial communications requirements reviewed before sending; do not infer every channel’s opt-in rules from one statute."
        ],
        bullets: [
          "Compare actual messaging and setup fees.",
          "Ask what happens to unredeemed rewards and data if you leave.",
          "The following vendor examples are not ranked; current Maine performance, terms and integration were not independently tested."
        ],
        sourceRefs: [
          0,
          1,
          2,
          3,
          4
        ]
      }
    ],
    comparison: [
      {
        name: "AIQ",
        bestFor: "POS and consent/rewards integration",
        notes: "Ask for the exact modules and two-way sync in writing.",
        profileSlug: "aiq"
      },
      {
        name: "springbig",
        bestFor: "Loyalty and messaging evaluation",
        notes: "Check each channel’s consent behavior, charges and applicable POS fields.",
        officialUrl: "https://springbig.com/"
      },
      {
        name: "Happy Cabbage",
        bestFor: "Customer analytics or retention tools",
        notes: "Check scope, exact POS integration and result exports.",
        officialUrl: "https://www.happycabbage.io/"
      }
    ],
    faqs: [
      {
        question: "Does a Maine dispensary need both a POS and CRM?",
        answer: "No. Evaluate whether a separate tool addresses a documented workflow gap."
      },
      {
        question: "Do loyalty features establish that a promotion is lawful?",
        answer: "No. The applicable law and rules must be checked separately."
      },
      {
        question: "How do I evaluate consent and rewards?",
        answer: "Use test profiles to verify consent changes, opt-outs, redemptions, record matching and exports."
      }
    ],
    sources: [
      {
        title: "Maine adult-use marketing and advertising statute (§702)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec702.html",
        accessed: "2026-12-23"
      },
      {
        title: "OCP adult-use rules",
        url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        accessed: "2026-12-23"
      },
      {
        title: "AIQ retail platform",
        url: "https://aiq.com/",
        accessed: "2026-12-23"
      },
      {
        title: "springbig platform",
        url: "https://springbig.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Happy Cabbage retail platform",
        url: "https://www.happycabbage.io/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "aiq",
      "dispensary-ecommerce-menus"
    ]
  },
  {
    slug: "dispensary-ecommerce-menus",
    kind: "category",
    title: "Choosing an online menu for a Maine adult-use store",
    description: "Compare display, pickup requests and eligible fulfillment software using test data, inventory checks and legal requirements.",
    eyebrow: "Operator software guide",
    answer: "A menu can display products, receive pickup requests or support an eligible delivery workflow. These are different functions. Decide which job you need and who will keep content, prices and hours accurate.",
    sections: [
      {
        id: "platform-models",
        heading: "Marketplace, embedded menu or owned storefront",
        paragraphs: [
          "Compare a third-party marketplace, an embedded menu on an operator-owned site and a storefront the operator controls. Ask who owns content, URLs, exports and customer data; a listing or product button does not guarantee inventory availability or search placement."
        ]
      },
      {
        id: "maine-operations",
        heading: "Test a simulated order from both sides",
        paragraphs: [
          "Use a small test catalog with an unavailable item. On a phone, check location and pickup or delivery information. On the staff side, test cancellation and whether inventory is correctly released. Ask what happens during a POS outage and whether the website still shows hours and contact details. No real transaction is needed."
        ]
      },
      {
        id: "shortlist",
        heading: "Digital ordering does not replace the authority to sell",
        paragraphs: [
          "An age prompt is not photographic identification. Maine §504(4) sets age verification requirements; subsections 9 and 10 govern limited delivery and curbside pickup. Section 504(2)(C)(3) prohibits adult-use store sales through Internet-based sales platforms; a menu or request is not itself authorization to conclude a sale online. Review applicable adult-use rules, local requirements and license authority for each fulfillment option. A website button alone does not satisfy them."
        ],
        bullets: [
          "Ask which steps the licensed store must handle.",
          "Confirm which permitted features and integrations the quoted scope covers.",
          "These are evaluation examples—not tested Maine implementations or rankings."
        ],
        sourceRefs: [
          0,
          1,
          2,
          3,
          4,
          5
        ]
      }
    ],
    comparison: [
      {
        name: "Dutchie Ecommerce",
        bestFor: "Compare menu ownership and POS workflow",
        notes: "Request the exact hosting and export arrangements.",
        profileSlug: "dutchie"
      },
      {
        name: "Jane",
        bestFor: "Compare menu display and order handling",
        notes: "Request the exact integration scope; no marketplace-reach forecast.",
        officialUrl: "https://www.iheartjane.com/business/ecommerce"
      },
      {
        name: "AIQ Ecommerce",
        bestFor: "Evaluate menu and loyalty connection",
        notes: "Check individual modules and test profile interoperability.",
        profileSlug: "aiq"
      },
      {
        name: "Weedmaps",
        bestFor: "Evaluate discovery separately from menu control",
        notes: "Confirm data ownership and order workflow in writing.",
        officialUrl: "https://weedmaps.com/business/"
      }
    ],
    faqs: [
      {
        question: "Does a menu prove a product is available?",
        answer: "No. It can display information, but stock and fulfillment must be verified."
      },
      {
        question: "Is an online age prompt sufficient identification?",
        answer: "No. Verify the statutory photographic-ID and applicable delivery or curbside requirements separately."
      },
      {
        question: "What happens if our menu vendor fails or we switch?",
        answer: "Test the outage behavior and obtain written exports and migration rights before contracting."
      }
    ],
    sources: [
      {
        title: "Maine cannabis store operation statute (§504)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec504.html",
        accessed: "2026-12-23"
      },
      {
        title: "OCP adult-use rules",
        url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        accessed: "2026-12-23"
      },
      {
        title: "Dutchie ecommerce",
        url: "https://dutchie.com/business/ecommerce",
        accessed: "2026-12-23"
      },
      {
        title: "Jane ecommerce",
        url: "https://www.iheartjane.com/business/ecommerce",
        accessed: "2026-12-23"
      },
      {
        title: "AIQ ecommerce",
        url: "https://aiq.com/ecommerce",
        accessed: "2026-12-23"
      },
      {
        title: "Weedmaps business",
        url: "https://weedmaps.com/business/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "dutchie",
      "aiq",
      "flowhub",
      "cova",
      "cannabis-crm-loyalty"
    ]
  },
  {
    slug: "seed-to-sale-erp",
    kind: "category",
    title: "When is an ERP worth adding to a Maine cannabis operation?",
    description: "Evaluate purchasing, inventory, orders, costs and record ownership without confusing ERP software with Maine’s state tracking system.",
    eyebrow: "Operator software guide",
    answer: "An ERP coordinates work such as purchasing, inventory, orders and costs. It is not Maine’s state tracking system. Start with the recordkeeping gap rather than a feature list.",
    sections: [
      {
        id: "system-boundaries",
        heading: "ERP and regulatory tracking are different layers",
        paragraphs: [
          "Maine’s §105 establishes the regulated adult-use inventory tracking system. OCP’s inventory page identifies Metrc’s role in that program. An ERP can organize operational records, but it does not replace the state record or reconcile data automatically. Verify medical requirements separately."
        ],
        sourceRefs: [
          0,
          1
        ]
      },
      {
        id: "fit",
        heading: "Decide which system owns each record",
        paragraphs: [
          "A standalone store may be able to address its problem with a POS, accounting tools and clear reconciliation procedures. For a multi-site operation, an ERP’s value depends on work it would remove. Identify the authoritative package identifier, cost, order status and inventory quantity."
        ]
      },
      {
        id: "evaluation",
        heading: "Test errors and evaluate the first year and the exit",
        paragraphs: [
          "With test data, have staff demonstrate receipt of a transfer and show what happens when a record is rejected or delayed. Confirm the method for investigating, correcting and exporting the discrepancy. Metrc’s Maine integration information and integrator list are starting points, not proof of an exact module or workflow.",
          "Include migration, training, hardware, integrations, support and parallel running in a written quote. Request sample exports and confirm who owns follow-up when the ERP and regulatory records disagree. The following are examples to evaluate, not proven Maine implementations."
        ],
        bullets: [
          "Check current module and workflow support.",
          "Compare ownership and export of audit records."
        ],
        sourceRefs: [
          2,
          3,
          4,
          5,
          6
        ]
      }
    ],
    comparison: [
      {
        name: "Canix",
        bestFor: "Evaluate operational records and reconciliation",
        notes: "Ask for test-record handling and export details.",
        profileSlug: "canix"
      },
      {
        name: "Flourish",
        bestFor: "Evaluate operations across facilities",
        notes: "Confirm individual modules, implementation requirements and Maine scope.",
        profileSlug: "flourish"
      },
      {
        name: "Distru",
        bestFor: "Evaluate orders, inventory and accounting records",
        notes: "Request exact supported workflow and migration costs.",
        officialUrl: "https://www.distru.com/"
      }
    ],
    faqs: [
      {
        question: "Is Metrc the same thing as an ERP?",
        answer: "No. OCP identifies Metrc as the adult-use tracking system; ERP functionality is a distinct operational layer."
      },
      {
        question: "Can software guarantee state compliance?",
        answer: "No. The licensee remains responsible for state records and applicable requirements."
      },
      {
        question: "When is an ERP unnecessary?",
        answer: "If existing systems meet a documented workflow and reliably reconcile records, another platform may add work."
      }
    ],
    sources: [
      {
        title: "Maine tracking statute (§105)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec105.html",
        accessed: "2026-12-23"
      },
      {
        title: "OCP inventory tracking",
        url: "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking",
        accessed: "2026-12-23"
      },
      {
        title: "Metrc Maine integration and API",
        url: "https://www.metrc.com/maine-integration-and-api/",
        accessed: "2026-12-23"
      },
      {
        title: "Metrc validated integrators",
        url: "https://www.metrc.com/validated-integrators/",
        accessed: "2026-12-23"
      },
      {
        title: "Canix platform",
        url: "https://www.canix.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Flourish platform",
        url: "https://www.flourishsoftware.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Distru platform",
        url: "https://www.distru.com/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "canix",
      "flourish",
      "cannabis-compliance",
      "cannabis-wholesale-marketplaces"
    ]
  },
  {
    slug: "cannabis-compliance",
    kind: "category",
    title: "What compliance software can do for a Maine operator",
    description: "Evaluate task assignments, document revision, evidence exports, state tracking boundaries and local Maine regulatory coverage.",
    eyebrow: "Operator software guide",
    answer: "Compliance software can assign tasks, record sign-offs and document revisions, and make evidence easier to find. It cannot decide whether a Maine requirement applies to your premises.",
    sections: [
      {
        id: "layers",
        heading: "Keep legal authority and the regulatory record separate",
        paragraphs: [
          "Read the OCP adult-use rules and local requirements for the activity. Verify medical requirements separately. OCP’s inventory tracking page describes Metrc’s adult-use role; marking a task complete does not reconcile regulated inventory."
        ],
        sourceRefs: [
          0,
          1
        ]
      },
      {
        id: "use-cases",
        heading: "Try one real work sample using test data",
        paragraphs: [
          "Have staff record a finding, attach the supporting source and evidence, assign follow-up and export the record. Ask another person to retrieve it without the vendor. Test whether a rule change shows the source, effective date, jurisdiction and revision history."
        ],
        bullets: [
          "Review permissions, correction ownership and export rights.",
          "Ask for the same demonstration with an applicable town ordinance.",
          "A statewide library does not prove municipal coverage."
        ]
      },
      {
        id: "vendor-check",
        heading: "Compare task tools with current procedures",
        paragraphs: [
          "For a small team, test whether existing shared checklists with a named owner and review date suffice. Ask what records remain when a person leaves or a subscription ends. Vendor examples below are unranked; product-specific municipal coverage and exact Maine workflows are not established."
        ],
        sourceRefs: [
          2,
          3
        ]
      }
    ],
    comparison: [
      {
        name: "Metrc",
        bestFor: "Regulatory layer, not a general checklist",
        notes: "OCP identifies it as Maine’s adult-use tracking system; verify current OCP guidance.",
        officialUrl: "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking"
      },
      {
        name: "Simplifya",
        bestFor: "Evaluate policy and task evidence",
        notes: "Ask for the exact Maine and municipality source coverage.",
        officialUrl: "https://www.simplifya.com/"
      },
      {
        name: "ProCanna",
        bestFor: "Evaluate document and training records",
        notes: "Ask about source provenance, revisions and export.",
        officialUrl: "https://procanna-usa.com/"
      }
    ],
    faqs: [
      {
        question: "Can a compliance platform replace a legal interpretation?",
        answer: "No. Use applicable laws, state guidance, local requirements and qualified advice for disputed questions."
      },
      {
        question: "Does task completion reconcile regulated inventory?",
        answer: "No. State inventory records are separate and must be accurate."
      },
      {
        question: "Does statewide coverage establish local coverage?",
        answer: "No. Ask for the applicable town ordinance and source history."
      }
    ],
    sources: [
      {
        title: "OCP adult-use rules",
        url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        accessed: "2026-12-23"
      },
      {
        title: "OCP inventory tracking",
        url: "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking",
        accessed: "2026-12-23"
      },
      {
        title: "Simplifya compliance platform",
        url: "https://www.simplifya.com/",
        accessed: "2026-12-23"
      },
      {
        title: "ProCanna compliance platform",
        url: "https://procanna-usa.com/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "seed-to-sale-erp",
      "canix",
      "flourish"
    ]
  },
  {
    slug: "cannabis-market-intelligence",
    kind: "category",
    title: "Is a cannabis data subscription useful for a Maine question?",
    description: "Compare advertised menu listings, participating-store sales panels, modeled estimates and official Maine data by source and time period.",
    eyebrow: "Operator software guide",
    answer: "Only if a dataset measures what you need at the right level. Menu listings, point-of-sale panels and statewide official reports are not interchangeable.",
    sections: [
      {
        id: "data-models",
        heading: "Know what the data measures",
        paragraphs: [
          "A menu dataset describes advertised products and prices, not completed sales. A point-of-sale panel measures participating stores rather than necessarily the whole state. An estimate is a model even if it appears precise. Match definitions, the program and the period before comparing values."
        ]
      },
      {
        id: "decisions",
        heading: "Ask for one dated Maine sample",
        paragraphs: [
          "Pick the same month, geography, program and category across vendors. Ask whether discounts are included, how stores enter and leave the sample, how often data refreshes and what is hidden when coverage is thin. If a small-town sample is not explained, do not treat its figure as reliable. Keep an export with underlying definitions."
        ]
      },
      {
        id: "shortlist",
        heading: "Start with official sources when they answer the question",
        paragraphs: [
          "OCP’s preliminary adult-use retail figures and Maine Revenue Services’ taxable-sales reports have different methods. OCP’s separate program records can help check licenses and registrations, but do not establish store traffic or site zoning. A subscription may not add value if official data already answers the question."
        ],
        bullets: [
          "The following vendor links are examples for investigation, not a Maine coverage finding or ranking.",
          "Request current sample scope, refresh cadence and observed versus modeled fields."
        ],
        sourceRefs: [
          0,
          1,
          2,
          3,
          4,
          5,
          6
        ]
      }
    ],
    comparison: [
      {
        name: "Headset",
        bestFor: "Request a dated Maine sample",
        notes: "Confirm included stores, observed or modeled fields and geographic limits.",
        officialUrl: "https://www.headset.io/"
      },
      {
        name: "BDSA",
        bestFor: "Request an equivalent sample",
        notes: "Check dataset methodology, category, period and program.",
        officialUrl: "https://bdsa.com/"
      },
      {
        name: "CannMenus",
        bestFor: "Evaluate advertised-listing data",
        notes: "Menu availability is not completed sales; verify local refresh and sample.",
        officialUrl: "https://cannmenus.com/"
      },
      {
        name: "Hoodie Analytics",
        bestFor: "Evaluate methodology and coverage",
        notes: "Distinguish modeled fields and observations; require evidence of Maine coverage.",
        officialUrl: "https://www.hoodieanalytics.com/"
      }
    ],
    faqs: [
      {
        question: "Does menu information show completed retail sales?",
        answer: "No. An advertised listing does not prove a transaction."
      },
      {
        question: "Will a national data subscription answer a small-town Maine question?",
        answer: "Not necessarily. Require a sample at the relevant resolution and know its coverage."
      },
      {
        question: "Are OCP and tax reports interchangeable?",
        answer: "No. Compare the source methods, program, period and definitions."
      }
    ],
    sources: [
      {
        title: "OCP preliminary adult-use retail sales",
        url: "https://www1.maine.gov/dafs/ocp/open-data/adult-use/retail-sales",
        accessed: "2026-12-23"
      },
      {
        title: "Maine Revenue Services taxable-sales reports",
        url: "https://www3.maine.gov/revenue/taxes/tax-policy-office/sales-tax-reports",
        accessed: "2026-12-23"
      },
      {
        title: "OCP open-data index",
        url: "https://www1.maine.gov/dafs/ocp/open-data",
        accessed: "2026-12-23"
      },
      {
        title: "Headset product",
        url: "https://www.headset.io/",
        accessed: "2026-12-23"
      },
      {
        title: "BDSA product",
        url: "https://bdsa.com/",
        accessed: "2026-12-23"
      },
      {
        title: "CannMenus product",
        url: "https://cannmenus.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Hoodie Analytics product",
        url: "https://www.hoodieanalytics.com/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "cannabis-compliance",
      "cannabis-wholesale-marketplaces"
    ]
  },
  {
    slug: "cannabis-wholesale-marketplaces",
    kind: "category",
    title: "Wholesale marketplace or internal ordering software?",
    description: "Distinguish marketplace discovery, internal orders, licensed transfer authority and regulatory inventory records in Maine.",
    eyebrow: "Operator software guide",
    answer: "A marketplace helps buyers discover sellers, while an internal ordering tool helps staff manage orders they already receive. They solve different problems, and neither establishes legal transfer authority.",
    sections: [
      {
        id: "marketplace-vs-erp",
        heading: "Define the operational problem",
        paragraphs: [
          "If duplicate entry or invoice errors are the problem, evaluate the current workflow before adding another platform. If discovery is the question, request documented current Maine participation for the relevant program rather than a national account count."
        ]
      },
      {
        id: "maine-checklist",
        heading: "An order is not authority to transfer",
        paragraphs: [
          "For adult-use transactions, OCP’s license search and the operating statutes for cultivation and manufacturing help determine the approved license activity. Pending or conditional status is not an active license. State tracking and applicable adult-use rules apply separately from a marketplace record; verify medical rules separately."
        ],
        sourceRefs: [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        id: "shortlist",
        heading: "Test an exception, not a live order",
        paragraphs: [
          "Use test records to demonstrate how a rejected or short shipment is documented, who reconciles the discrepancy, and what supporting records can be exported. Compare written subscription, transaction and payment fees with the work left for staff. Ask how you would retrieve your order history and customer records if you leave.",
          "Do not assume a platform handles every regulatory step. These are examples to ask, not verified Maine availability, buyer-density measurements or recommendations."
        ],
        sourceRefs: [
          5,
          6,
          7,
          8
        ]
      }
    ],
    comparison: [
      {
        name: "LeafLink",
        bestFor: "Evaluate discovery versus existing order work",
        notes: "Confirm local participation, workflow and charges directly.",
        officialUrl: "https://www.leaflink.com/"
      },
      {
        name: "Distru",
        bestFor: "Evaluate internal ordering and record reconciliation",
        notes: "Confirm current state support, approved module and export options.",
        officialUrl: "https://www.distru.com/"
      },
      {
        name: "Canix",
        bestFor: "Evaluate internal records across operations",
        notes: "Ask which actual workflows are supported.",
        profileSlug: "canix"
      },
      {
        name: "Flourish",
        bestFor: "Evaluate order and inventory records",
        notes: "Confirm module and implementation scope.",
        profileSlug: "flourish"
      }
    ],
    faqs: [
      {
        question: "Does a wholesale marketplace establish that the participants can make a transfer?",
        answer: "No. Verify the licenses, status, product and applicable law independently."
      },
      {
        question: "Does an order replace the Metrc record?",
        answer: "No. Maine’s adult-use regulatory records remain separate from an internal or marketplace order."
      },
      {
        question: "What should a demo show?",
        answer: "Test rejection or short shipment reconciliation, responsibility for correction and exports. Do not use a live order."
      }
    ],
    sources: [
      {
        title: "OCP adult-use applicant and licensee search",
        url: "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search",
        accessed: "2026-12-23"
      },
      {
        title: "Maine cultivation facility statute (§501)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec501.html",
        accessed: "2026-12-23"
      },
      {
        title: "Maine manufacturing facility statute (§502)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec502.html",
        accessed: "2026-12-23"
      },
      {
        title: "Maine adult-use rules",
        url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        accessed: "2026-12-23"
      },
      {
        title: "Maine tracking statute (§105)",
        url: "https://www.legislature.maine.gov/statutes/28-b/title28-Bsec105.html",
        accessed: "2026-12-23"
      },
      {
        title: "LeafLink platform",
        url: "https://www.leaflink.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Distru platform",
        url: "https://www.distru.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Canix platform",
        url: "https://www.canix.com/",
        accessed: "2026-12-23"
      },
      {
        title: "Flourish platform",
        url: "https://www.flourishsoftware.com/",
        accessed: "2026-12-23"
      }
    ],
    reviewedDate: "2026-12-23",
    updatedDate: "2026-12-23",
    relatedSlugs: [
      "canix",
      "flourish",
      "seed-to-sale-erp"
    ]
  },
  {
    slug: 'flowhub',
    kind: "vendor",
    title: "Flowhub POS for Maine: test what happens when a sale does not sync",
    description: "Flowhub POS product documentation, regulatory submission status and questions to ask about reconciliation, support and costs.",
    eyebrow: "Vendor profile · POS and retail operations",
    answer: "Flowhub describes a retail register with Metrc integration. Its regulator-sales help page discusses ways to review submission records. That is vendor documentation, not a test of a Maine configuration.",
    officialUrl: "https://www.flowhub.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "Flowhub POS product page and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "The Flowhub point-of-sale product page describes register, inventory, reporting and compliance features. The regulator-sales help article describes reviewing reported sales and submission details. Confirm which features apply to your proposed Maine license and configuration.",
          "In a demonstration with test records, ask the vendor to show a rejected or pending regulatory submission, who can see it, and how the manager determines it was accepted. Do not use live credentials or customer records for a demo."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Ask for a test end-of-day export identifying reconciled transactions, and confirm support and exception responsibilities in writing. Maine OCP’s inventory tracking page describes the regulatory system independently of POS software."
        ],
        "bullets": [
          "How do staff distinguish a queued submission from an accepted one and prevent duplicates?",
          "Which Maine workflows, equipment, training and support are in the quoted package?",
          "Can transaction history and audit records be exported when switching?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does Flowhub replace state reporting?",
        "answer": "No. Check applicable state rules and confirm the specific state-system integration in the proposal."
      },
      {
        "question": "Can the vendor documentation establish Maine deployment performance?",
        "answer": "No. It describes the vendor’s product, not an independent test of the quoted setup."
      },
      {
        "question": "Does the page use a compensated referral link?",
        "answer": "No. MDG no longer accepts vendor referral fees; earlier program details are not current recommendations."
      }
    ],
    sources: [
      {
        "title": "Flowhub POS product page",
        "url": "https://www.flowhub.com/product/pos",
        "accessed": "2026-12-23"
      },
      {
        "title": "Flowhub: Review Regulator Sales",
        "url": "https://help.flowhub.com/en/articles/8435884-review-regulator-sales",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine OCP inventory tracking",
        "url": "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['dispensary-ecommerce-menus', 'cova', 'dutchie'],
  },
  {
    slug: 'dutchie',
    kind: "vendor",
    title: "Dutchie for Maine: find out which jobs stay in Metrc",
    description: "Dutchie POS and ecommerce documentation, system handoffs, data reconciliation and written quote questions for Maine.",
    eyebrow: "Vendor profile · POS and ecommerce",
    answer: "Dutchie offers retail software including point of sale and online ordering. Its Metrc integration documentation identifies actions that do and do not report to the state system; general integration documents do not prove every option is appropriate in Maine.",
    officialUrl: "https://business.dutchie.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "Dutchie POS product page and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "Use Dutchie’s Metrc integration help page to identify which records are sent to Metrc and which actions require a separate workflow. For example, its supported-features list distinguishes lab sampling from actions that report. A setting available elsewhere is not automatically appropriate in Maine.",
          "With training data, ask staff to identify the system of record for an item from receipt to register and show one action that does not post. Verify the expected record within the authorized system and how staff detect a mismatch. Do not use live records or credentials."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Ask for itemized prices and export/exit terms. Confirm which modules, menu, equipment and support are included. Check applicable Maine OCP rules independently of the vendor’s instructions."
        ],
        "bullets": [
          "Which records stay in Metrc and which can staff view in Dutchie?",
          "When an action is pending or rejected, who confirms the final status and prevents duplication?",
          "Can the operator retain menu URLs and transaction records when changing only one module?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Do all Dutchie POS actions post to Metrc?",
        "answer": "No. The vendor’s integration guide distinguishes actions and settings. Confirm the state-specific handoff before using a workflow."
      },
      {
        "question": "Does one subscription include all modules?",
        "answer": "Do not assume so. Request a written itemized quote for the configuration."
      },
      {
        "question": "Is an online menu a complete compliance system?",
        "answer": "No. Verify state and local requirements independently of software features."
      }
    ],
    sources: [
      {
        "title": "Dutchie POS product page",
        "url": "https://business.dutchie.com/pos",
        "accessed": "2026-12-23"
      },
      {
        "title": "Dutchie Metrc integration overview",
        "url": "https://support.dutchie.com/hc/en-us/articles/12882294265107-Metrc-Integration-with-Dutchie-POS-Setup-Settings-Overview",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine OCP adult-use rules",
        "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['dispensary-ecommerce-menus', 'flowhub', 'cova'],
  },
  {
    slug: 'cova',
    kind: "vendor",
    title: "Cova POS for Maine: verify what works during an outage",
    description: "Cova Maine product documentation, advertised offline mode and Metrc integration, and test questions about outages and reconciliation.",
    eyebrow: "Vendor profile · POS and retail operations",
    answer: "Cova’s Maine POS page describes Metrc integration and offline mode. The vendor page does not establish which tasks the proposed package supports during a disruption or what reporting Maine allows to wait.",
    officialUrl: "https://www.covasoftware.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "Cova Maine POS product page and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "Use training records in a demonstration of a lost connection at one register. Ask which tasks remain available, which require connectivity and how staff determine whether records were successfully transmitted after it returns.",
          "Include stock-record and receipt reconciliation. If the workflow is unavailable, establish the applicable operating procedure without assuming it can be completed later. Maine’s adult-use rules are separate from a vendor’s offline feature."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Get a written quote for hardware, setup, support, additional locations and add-ons. Ask who can export transaction and inventory history and what happens to online orders during an outage."
        ],
        "bullets": [
          "Which exact workflows are unavailable while disconnected?",
          "How does staff distinguish pending entries from accepted records after reconnecting?",
          "What happens to outstanding reservations and duplicate records?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does the advertised offline mode permit all transactions during an outage?",
        "answer": "No such permission follows from a product page. Confirm the actual functions and applicable Maine rules."
      },
      {
        "question": "Does Cova offer Maine POS software?",
        "answer": "Its official Maine product page markets the POS for Maine. Verify the exact package and integration with the vendor."
      },
      {
        "question": "Are the quoted features independently tested by MDG?",
        "answer": "No. This profile summarizes public vendor documentation and suggested evaluation questions."
      }
    ],
    sources: [
      {
        "title": "Cova Maine POS product page",
        "url": "https://www.covasoftware.com/pos/maine",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine OCP adult-use rules",
        "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['flowhub', 'dutchie', 'dispensary-ecommerce-menus'],
  },
  {
    slug: 'aiq',
    kind: "vendor",
    title: "AIQ loyalty and menus: test how customer choices carry over",
    description: "AIQ ecommerce and loyalty documentation, test questions about opt-in and opt-out, data portability and configuration.",
    eyebrow: "Vendor profile · CRM, loyalty, and ecommerce",
    answer: "AIQ’s product page describes ecommerce connected to products, offers and loyalty. Its help article explains the relationship between loyalty discounts and online checkout. This is not evidence of an installed, tested Maine setup.",
    officialUrl: "https://aiq.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "AIQ Ecommerce product page and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "AIQ’s help article on connecting loyalty and ecommerce identifies checkout discounts configured through the loyalty module. Its loyalty settings document also describes permission and channel opt-in options. A software setting is not authority to use a particular marketing message or promotion.",
          "Use a fictitious customer record in a demo. Ask staff to demonstrate a permitted test reward, record one channel’s permission and withdrawal, and show what changes in the register and online interface. Do not provide actual customer records for the demonstration."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Compare with the POS features already available. Request separate prices for needed modules, onboarding, messaging and offboarding. Check the applicable Maine adult-use marketing law and relevant channel rules before relying on any setting."
        ],
        "bullets": [
          "Which fields flow between the POS and AIQ, and in which direction?",
          "What happens when a permission is changed or a reward is withdrawn?",
          "Can permission records be exported and independently verified?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does AIQ Ecommerce connect to AIQ Loyalty?",
        "answer": "The product and help pages describe integration, including discounts. Verify the exact configuration with the vendor."
      },
      {
        "question": "Does an opt-in setting establish legal compliance?",
        "answer": "No. Applicable state and channel rules and actual handling of permissions remain separate."
      },
      {
        "question": "Should a demo use real customer information?",
        "answer": "No. Use fictitious, nonidentifying records to evaluate permissions and synchronization."
      }
    ],
    sources: [
      {
        "title": "AIQ Ecommerce product page",
        "url": "https://aiq.com/ecommerce",
        "accessed": "2026-12-23"
      },
      {
        "title": "AIQ: Connect Loyalty to Ecommerce",
        "url": "https://help.aiq.com/en/articles/13920500-connect-aiq-loyalty-to-aiq-ecommerce",
        "accessed": "2026-12-23"
      },
      {
        "title": "AIQ Loyalty Settings",
        "url": "https://help.aiq.com/en/articles/13921212-loyalty-settings",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine advertising law, Title 28-B §702",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec702.html",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['cannabis-crm-loyalty', 'dispensary-ecommerce-menus'],
  },
  {
    slug: 'canix',
    kind: "vendor",
    title: "Canix for Maine cannabis operators: what to test before buying",
    description: "Canix Metrc data synchronization and package history documentation, evidence boundaries and questions about record exports.",
    eyebrow: "Vendor profile · Cultivation and ERP",
    answer: "Canix provides software that can integrate operational records with Metrc. Its vendor help pages describe synchronization and package activity history. This is not an independently tested Maine installation.",
    officialUrl: "https://www.canix.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "Canix Metrc sync documentation and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "If the team needs to reconcile records across systems or facilities, compare Canix with software already in use. The Canix data-sync guide describes reading Metrc changes on a recurring schedule and sending permitted Canix actions, subject to approvals. The package-compliance help article describes an activity history.",
          "Ask the vendor to demonstrate a record created or changed in Metrc using training data and show when the change appears in Canix. Then show an authorized test change in the other direction, including what happens when records disagree or an approval is missing."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Request a sample export with identifiers, adjustment history and submission status. Check which workflows and license types the quoted setup supports, and separate locations, modules, implementation and support fees. Maine OCP’s inventory tracking role is separate from the product."
        ],
        "bullets": [
          "Can a second user identify who changed a test record, when, and whether Metrc accepted it?",
          "How does the interface distinguish queued, rejected and completed submissions?",
          "Which history, permissions and records can be exported when the contract ends?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does Canix replace Metrc?",
        "answer": "No. An integrated third-party tool does not replace the applicable state-required tracking system."
      },
      {
        "question": "Does the documentation prove Maine support for every workflow?",
        "answer": "No. Request confirmation for the exact license, facility, roles and configuration."
      },
      {
        "question": "Is the activity history a substitute for state records?",
        "answer": "No. Reconcile the actual state records and the vendor’s history rather than treating either screen as conclusive by itself."
      }
    ],
    sources: [
      {
        "title": "Canix Metrc sync documentation",
        "url": "https://help.canix.com/hc/en-us/articles/360059321971-Data-Sync-Between-Metrc-and-Canix",
        "accessed": "2026-12-23"
      },
      {
        "title": "Canix package compliance actions",
        "url": "https://help.canix.com/hc/en-us/articles/53084019027604-Package-Compliance-Actions",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine OCP inventory tracking",
        "url": "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['seed-to-sale-erp', 'flourish', 'cannabis-wholesale-marketplaces'],
  },
  {
    slug: 'flourish',
    kind: "vendor",
    title: "Flourish for Maine cannabis operators: what to test before buying",
    description: "Flourish out-of-sync package documentation, record reconciliation and questions about implementation, support and audit exports.",
    eyebrow: "Vendor profile · Seed-to-sale and ERP",
    answer: "Flourish may be considered for inventory records spanning several operational stages. Its help documents describe out-of-sync Metrc packages. Such documents do not establish the capabilities or compliance of a specific Maine installation.",
    officialUrl: "https://www.flourishsoftware.com/",
    evidence: {
      "pricingStatus": "The public documentation is not a quote. Request itemized current pricing for the exact scope.",
      "publicEvidence": [
        "Flourish: out-of-sync package recovery and vendor help material cited below.",
        "The official sources document the public product or help pages, not a Maine production deployment."
      ],
      "evaluationStatus": "MDG reviewed public documentation; it has not purchased, configured, or independently tested this vendor in Maine."
    },
    sections: [
      {
        "id": "operator-fit",
        "heading": "What the documentation shows",
        "paragraphs": [
          "Decide which operational records need to be shared, which tools the team would keep, and which system is authoritative. Flourish’s documentation on out-of-sync packages describes recovery when records do not match. It is a vendor description, not independent testing.",
          "In a demonstration with training records, ask the vendor to show how staff determine whether a package exists in Metrc after a failed creation. Ask how an authorized correction is reflected in each record and audit history without duplicating a successful submission."
        ]
      },
      {
        "id": "questions",
        "heading": "Questions for the evaluation",
        "paragraphs": [
          "Request a written scope for modules, data migration, training, ongoing support and exports. Maine’s state inventory tracking requirements remain separate from the vendor’s workflow."
        ],
        "bullets": [
          "How is a pending or failed action distinguished from a successful one?",
          "Who can approve a correction, and what records show the result?",
          "Can the operator export both identifiers and the unsuccessful action’s history?"
        ]
      },
      {
        "id": "referral",
        "heading": "Commercial transparency and correction",
        "paragraphs": [
          "MDG no longer accepts vendor or CPA referral fees. Earlier descriptions of vendor referral programs are historical, not an offer, current evaluation or invitation to participate. Links here point to public product documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does an out-of-sync warning prove a package does not exist in Metrc?",
        "answer": "No. Verify which actions actually reached the state system before any permitted correction."
      },
      {
        "question": "Does Flourish guarantee compliance?",
        "answer": "No. Vendor documentation describes features; the applicable state rules and the licensee’s duties remain separate."
      },
      {
        "question": "Has MDG tested the Flourish software in Maine?",
        "answer": "No. This page is a public-documentation review, not an installed-configuration test."
      }
    ],
    sources: [
      {
        "title": "Flourish: out-of-sync package recovery",
        "url": "https://docs.flourishsoftware.com/article/x4sard2ez5-undo-package-remove-a-package-that-is-out-of-sync",
        "accessed": "2026-12-23"
      },
      {
        "title": "Flourish: Fix Out-of-Sync METRC Packages",
        "url": "https://docs.flourishsoftware.com/article/zoti7tqawg-my-package-is-out-of-sync",
        "accessed": "2026-12-23"
      },
      {
        "title": "Maine OCP inventory tracking",
        "url": "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking",
        "accessed": "2026-12-23"
      }
    ],
    reviewedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    relatedSlugs: ['seed-to-sale-erp', 'canix', 'cannabis-wholesale-marketplaces'],
  },
];

export const softwareCategories = softwareEntries.filter((entry) => entry.kind === 'category');
export const softwareVendors = softwareEntries.filter((entry) => entry.kind === 'vendor');

export function getSoftwareEntry(slug: string): SoftwareEntry | undefined {
  return softwareEntries.find((entry) => entry.slug === slug);
}
