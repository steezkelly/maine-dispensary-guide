// ---------------------------------------------------------------------------
// Editorial corrections log — shared data + types.
//
// Source of truth for both:
//   - apps/maine-cannabis/src/pages/about/corrections.astro  (the HTML page)
//   - apps/maine-cannabis/src/pages/about/corrections/feed.xml.ts  (RSS feed)
//
// Adding a new entry: append a new object to CORRECTIONS. The HTML page
// and the RSS feed both pick it up at next build.
// ---------------------------------------------------------------------------

export type Severity = 'critical' | 'material' | 'minor';
export type Category =
  | 'regulation'
  | 'compliance'
  | 'city-guide'
  | 'operator-data'
  | 'cross-reference';

export interface VerifiedSource {
  label: string;
  url: string;
  note?: string;
}

export interface Correction {
  date: string;
  slug: string;
  title: string;
  severity: Severity;
  category: Category;
  what_was_wrong: string;
  what_is_correct: string;
  verified_via: VerifiedSource[];
  published_in: { name: string; href: string }[];
}

// ---------------------------------------------------------------------------
// Severity taxonomy (matches our internal editorial-grade definitions):
//   - critical: A material fact was wrong in a way that could mislead a
//     reader acting on the page (legal limits, statute attributions, vote
//     outcomes, operator license categories, fabricated citations). YMYL
//     impact.
//   - material: A fact was wrong but unlikely to drive an irreversible
//     reader decision (wrong phone number, wrong statute year, missing
//     primary-source hyperlink on a factually correct claim, regulator-
//     vs-regulator framing conflation).
//   - minor: A navigational, formatting, or cross-reference issue. No fact
//     in the body text was wrong; readers who followed links got there
//     eventually.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Topic taxonomy:
//   - regulation:  State statute, OCP rule, or legislative session-law
//                  attribution. (YMYL sensitive.)
//   - compliance:  Operator-facing compliance guide (insurance, testing,
//                  tracking, Metrc). (YMYL sensitive.)
//   - city-guide:  City or town guide (operator directory, opt-in status,
//                  municipal vote outcome).
//   - operator-data: Specific operator address, phone, hours, license type.
//   - cross-reference: A link or reference drift between two pages.
// ---------------------------------------------------------------------------

export const CORRECTIONS: Correction[] = [
  {
    date:'2026-12-30',slug:'financial-simulator-and-tool-privacy',title:'Calculator allowance and optional tool storage',severity:'material',category:'cross-reference',
    what_was_wrong:'The compact calculator described an illustrative 22% allowance as federal tax and put financial edits in the URL.',
    what_is_correct:'Both calculators now start before income tax. The new tools offer optional local saves and finder location. See the privacy and storage notices.',
    verified_via:[{label:'IRS Notice 2027-6',url:'https://www.irs.gov/pub/irs-drop/n-27-06.pdf'}],
    published_in:[{name:'Financial simulator',href:'/roi-calculator'},{name:'Tools',href:'/tools'},{name:'Privacy',href:'/privacy'},{name:'Storage',href:'/cookies'}]
  },
    {
      "date": "2026-12-23",
      "slug": "psilocybin-schedule-x-citation-2026-12-23",
      "title": "Corrected Maine Schedule X citation for psilocybin and psilocyn",
      "severity": "material",
      "category": "regulation",
      "what_was_wrong": "The Maine psilocybin legality guide linked the correct statutory section but labeled the relevant provision as 17-A M.R.S. §1102(2)(H).",
      "what_is_correct": "Maine lists psilocybin and psilocyn in Schedule X at 17-A M.R.S. §1102(2)(C)(6)–(7). The designation itself has not changed; the correction identifies the correct paragraphs.",
      "verified_via": [
        {
          "label": "Maine Schedule X statute",
          "url": "https://legislature.maine.gov/legis/statutes/17-A/title17-Asec1102.html"
        }
      ],
      "published_in": [
        {
          "name": "Maine psilocybin legality guide",
          "href": "/blog/maine-psilocybin-2026-guide"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "software-reference-evidence-2026-12-23",
      "title": "Clarified what software documentation establishes",
      "severity": "material",
      "category": "compliance",
      "what_was_wrong": "Earlier software references contained unverified rankings, prospective referral-program descriptions and implied Maine operating experience beyond available evidence.",
      "what_is_correct": "Descriptions now identify the vendor documents reviewed and distinguish a third-party product from Maine’s required adult-use tracking system. Product comparisons are evaluation questions, not endorsements or verified deployments; vendor and CPA referral fees are no longer accepted.",
      "verified_via": [
        {
          "label": "Maine OCP inventory tracking",
          "url": "https://www1.maine.gov/dafs/ocp/stakeholders/inventory-tracking"
        },
        {
          "label": "Maine program rules",
          "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
        },
        {
          "label": "Maine Title 28-B §105",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec105.html"
        }
      ],
      "published_in": [
        {
          "name": "Cannabis tools",
          "href": "/tools"
        },
        {
          "name": "Software reference",
          "href": "/software"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "founder-scenario-evidence-2026-12-23",
      "title": "Clarified the status of founder examples",
      "severity": "material",
      "category": "operator-data",
      "what_was_wrong": "The founder pages described named operators, interviews and outcomes without enough publicly identified evidence to substantiate those claims.",
      "what_is_correct": "The original URLs now carry clearly labeled illustrative planning scenarios. These are not presented as verified interviews or business outcomes. The revised pages direct readers to applicable state and municipal requirements.",
      "verified_via": [
        {
          "label": "OCP establishment instructions",
          "url": "https://www1.maine.gov/dafs/ocp/adult-use/application-process/establishment-application-instructions"
        },
        {
          "label": "Title 28-B §402",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec402.html"
        },
        {
          "label": "Title 28-B §501",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec501.html"
        }
      ],
      "published_in": [
        {
          "name": "Founder examples",
          "href": "/founders"
        },
        {
          "name": "Coastal shop",
          "href": "/founders/maine-cannabis-founder-coastal-shop"
        },
        {
          "name": "Portland storefront",
          "href": "/founders/maine-cannabis-founder-portland-flagship"
        },
        {
          "name": "Rural cultivator",
          "href": "/founders/maine-cannabis-founder-rural-cultivator"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "archive-and-calculator-scope-2026-12-23",
      "title": "Clarified archive dates, calculator assumptions and citation records",
      "severity": "critical",
      "category": "compliance",
      "what_was_wrong": "The earlier reference pages implied current forecasts, frozen citation versions, and current regulatory guidance in dated downloadable documents. Some old PDFs contain obsolete or incorrect filing, tax and licensing statements.",
      "what_is_correct": "The calculator now describes its actual illustrative model and limitations. The citation records distinguish source-page attribution and dates from underlying data; the report is explicitly a July 22 historical snapshot, not completed Q3. Download landing pages warn readers about old document claims before legacy actions; the original files remain unaltered and are not current guidance.",
      "verified_via": [
        {
          "label": "OCP adult-use rules",
          "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
        },
        {
          "label": "IRS Notice 2027-6",
          "url": "https://www.irs.gov/pub/irs-drop/n-27-06.pdf"
        },
        {
          "label": "OCP 2025 Annual Report",
          "url": "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/2025%20AUCP%20Annual%20Report.pdf"
        }
      ],
      "published_in": [
        {
          "name": "ROI calculator",
          "href": "/roi-calculator"
        },
        {
          "name": "Citation library",
          "href": "/cite"
        },
        {
          "name": "July report",
          "href": "/report/q3-2026"
        },
        {
          "name": "Compliance self-check",
          "href": "/download/compliance-self-assessment"
        },
        {
          "name": "Founders Bible",
          "href": "/download/founders-bible"
        },
        {
          "name": "Archived report",
          "href": "/download/maine-cannabis-industry-report-q3-2026"
        },
        {
          "name": "Metrc worksheet",
          "href": "/download/metrc-reconciliation-checklist"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "site-disclosure-factual-clarifications-2026-12-23",
      "title": "Clarified site descriptions and browser data references",
      "severity": "material",
      "category": "cross-reference",
      "what_was_wrong": "Prior site pages included unverified operational promises, marketing counts and generalized accessibility or data-handling assurances.",
      "what_is_correct": "The updated factual explanations distinguish confirmed features and current source references from unknown downstream operations. Existing legal clauses, original policy effective dates, and functional consent/submission controls are not represented as newly adopted policies. No new ads or affiliate program was created.",
      "verified_via": [
        {
          "label": "W3C accessibility statements",
          "url": "https://www.w3.org/WAI/planning/statements/"
        },
        {
          "label": "FTC endorsement guides",
          "url": "https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking"
        },
        {
          "label": "Google Analytics information",
          "url": "https://support.google.com/analytics/answer/11593727?hl=en"
        }
      ],
      "published_in": [
        {
          "name": "Accessibility",
          "href": "/accessibility"
        },
        {
          "name": "Advertising",
          "href": "/advertising"
        },
        {
          "name": "Affiliate disclosure",
          "href": "/affiliate-disclosure"
        },
        {
          "name": "Newsletter",
          "href": "/newsletter"
        },
        {
          "name": "Terms",
          "href": "/terms"
        },
        {
          "name": "Cookies",
          "href": "/cookies"
        },
        {
          "name": "Privacy",
          "href": "/privacy"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "operator-license-and-facility-scope-2026-12-23",
      "title": "Clarified Maine adult-use licensing and facility boundaries",
      "severity": "critical",
      "category": "regulation",
      "what_was_wrong": "Earlier operator guides mixed license categories, assumed costs and timelines, and generalized permissions across facilities and programs.",
      "what_is_correct": "The revised guides distinguish statutory tiers and fee schedules, conditional licensing and local authorization, active license scope, and separate permissions for cultivation, manufacturing and retail. Shared-facility rules are not equivalent to shared retail permission.",
      "verified_via": [
        {
          "label": "Maine Title 28-B §301",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec301.html"
        },
        {
          "label": "Maine Title 28-B §207",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec207.html"
        },
        {
          "label": "Maine Title 28-B §501",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec501.html"
        },
        {
          "label": "Maine Title 28-B §502",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec502.html"
        },
        {
          "label": "Maine Title 28-B §504",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec504.html"
        },
        {
          "label": "OCP establishment application instructions",
          "url": "https://www1.maine.gov/dafs/ocp/adult-use/application-process/establishment-application-instructions"
        }
      ],
      "published_in": [
        {
          "name": "Cultivation licensing",
          "href": "/blog/maine-cannabis-cultivation-license-2026"
        },
        {
          "name": "Cultivation compliance",
          "href": "/guides/maine-cannabis-cultivation-guide"
        },
        {
          "name": "Wholesale reference",
          "href": "/guides/maine-cannabis-wholesale-guide"
        },
        {
          "name": "Vertical integration",
          "href": "/guides/maine-cannabis-vertical-integration"
        },
        {
          "name": "Extraction licensing",
          "href": "/guides/maine-cannabis-extraction-licensing"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "operator-financial-and-tax-assumptions-2026-12-23",
      "title": "Replaced unsupported business and tax projections",
      "severity": "critical",
      "category": "compliance",
      "what_was_wrong": "Earlier business references presented speculative budgets, earnings and payback scenarios as benchmarks and misstated the effect of federal §280E on Maine expense deductions.",
      "what_is_correct": "Business and funding pages use documented inputs and illustrative arithmetic rather than universal forecasts. The dual-license reference distinguishes qualifying Schedule III products from remaining Schedule I activity and incorporates IRS Notice 2027-6 transition-year guidance and the nonbinding December 18 DEA recommended decision. Individual treatment requires qualified advice.",
      "verified_via": [
        {
          "label": "IRS Notice 2027-6",
          "url": "https://www.irs.gov/pub/irs-drop/n-27-06.pdf"
        },
        {
          "label": "April 28 final rule",
          "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm"
        },
        {
          "label": "DEA recommended decision",
          "url": "https://www.dea.gov/sites/default/files/2026-12/Proposed%20Marijuana%20Rescheduling_RD.pdf"
        },
        {
          "label": "Maine ownership changes §210",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec210.html"
        }
      ],
      "published_in": [
        {
          "name": "Business plan",
          "href": "/guides/maine-dispensary-business-plan"
        },
        {
          "name": "Funding",
          "href": "/guides/maine-cannabis-funding-guide"
        },
        {
          "name": "ROI scenario reference",
          "href": "/blog/maine-dispensary-roi-what-to-expect-2026"
        },
        {
          "name": "Business sale diligence",
          "href": "/blog/maine-dispensary-business-for-sale"
        },
        {
          "name": "Dual-license tax reference",
          "href": "/guides/maine-cannabis-schedule-iii-dual-license-280e"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "operator-policy-and-enforcement-evidence-2026-12-23",
      "title": "Distinguished proposed legislation, program administration and enforcement records",
      "severity": "material",
      "category": "regulation",
      "what_was_wrong": "Prior copy described hypothetical licensing pathways and enforcement totals too broadly, and treated unsupported vendor or regulatory claims as verified.",
      "what_is_correct": "The revised pages distinguish enacted license categories from failed bills, social equity administration from license eligibility, and inspections and complaints from proven illicit operations. They cite the applicable regulations and evidence without universal promises.",
      "verified_via": [
        {
          "label": "Maine Title 28-B §301",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec301.html"
        },
        {
          "label": "DECD social equity program",
          "url": "https://www.maine.gov/decd/business-development/social-equity"
        },
        {
          "label": "Maine Title 5 §13303",
          "url": "https://www.legislature.maine.gov/statutes/5/title5sec13303.html"
        },
        {
          "label": "OCP program rules",
          "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
        }
      ],
      "published_in": [
        {
          "name": "Microbusiness license reference",
          "href": "/blog/maine-cannabis-microbusiness-license-2026"
        },
        {
          "name": "Social equity",
          "href": "/blog/maine-cannabis-social-equity-program-2026"
        },
        {
          "name": "Enforcement overview",
          "href": "/blog/maine-cannabis-gray-market-ocp-enforcement-2026"
        },
        {
          "name": "Unauthorized cultivation cases",
          "href": "/blog/illegal-chinese-grow-operations-in-maine"
        },
        {
          "name": "Marketing compliance",
          "href": "/guides/maine-cannabis-marketing-compliance"
        },
        {
          "name": "Security",
          "href": "/guides/maine-dispensary-security"
        },
        {
          "name": "Vendor evaluation",
          "href": "/guides/maine-cannabis-vendor-directory"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "coverage-snapshot-labels-2026-12-23",
      "title": "Clarified historic opt-in audit and directory coverage",
      "severity": "material",
      "category": "operator-data",
      "what_was_wrong": "Earlier directory and publishing snapshot language treated editorial coverage or dated license records as current store or indexing counts. The archived August audit also needed clearer boundaries for its dated numbers.",
      "what_is_correct": "The August audit now labels the 34-row original and 78-municipality corrected model, and distinguishes the 189 active Store IDs in the dated roster from 184 linked IDs. The town index counts guides, not open stores; site-health counts source files, not Google-indexed or fact-checked URLs. The historical dataset remains intact. Wells’s removal from the dated model did not establish a current prohibition; the published town code describes a combined approval cap.",
      "verified_via": [
        {
          "label": "OCP opt-in communities",
          "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities"
        },
        {
          "label": "OCP licensee search",
          "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
        },
        {
          "label": "Maine Title 28-B §402",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec402.html"
        },
        {"label":"Wells land-use code §145-58.2","url":"https://ecode360.com/7612534"}
      ],
      "published_in": [
        {
          "name": "Town guide index",
          "href": "/guides/all-cities"
        },
        {
          "name": "August opt-in audit",
          "href": "/blog/maine-opt-in-tracker-audit-2026"
        },
        {
          "name": "Publishing snapshot",
          "href": "/site-health"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "home-cultivation-law-and-variety-evidence-2026-12-23",
      "title": "Clarified Maine home cultivation law and variety evidence",
      "severity": "critical",
      "category": "regulation",
      "what_was_wrong": "Earlier versions included unsupported named-variety rankings, generalized climate and plant-count claims, vendor recommendations and blanket seed-shipping assertions.",
      "what_is_correct": "The revised references distinguish personal adult-use from medical-program authorization; statutory plant categories, land permission and local rules; and scientific evidence from seller labels. They do not rank products or determine interstate shipping eligibility.",
      "verified_via": [
        {
          "label": "Maine Title 28-B §1501",
          "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec1501.html"
        },
        {
          "label": "Maine Title 28-B §1502",
          "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec1502.html"
        },
        {
          "label": "22 M.R.S. §2423-A",
          "url": "https://www.legislature.maine.gov/legis/statutes/22/title22sec2423-A.html"
        },
        {
          "label": "PLOS One commercial cannabis chemistry study",
          "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0267498"
        }
      ],
      "published_in": [
        {
          "name": "Best outdoor cannabis strains for Maine? What the evidence can actually tell you",
          "href": "/blog/best-cannabis-strains-maine-outdoor-2026"
        },
        {
          "name": "How many cannabis plants can you grow at home in Maine?",
          "href": "/blog/maine-home-grow-cannabis-guide-2026"
        },
        {
          "name": "Outdoor home cannabis in Maine: what to check about the site",
          "href": "/blog/outdoor-cannabis-grow-maine-2026"
        },
        {
          "name": "Cannabis seeds, seedlings and clones: what Maine’s rules distinguish",
          "href": "/resources/buy-cannabis-seeds-maine"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "cultivation-plant-health-evidence-2026-12-23",
      "title": "Removed unsupported plant-health, timing and performance assertions",
      "severity": "material",
      "category": "cross-reference",
      "what_was_wrong": "Earlier versions presented fixed diagnosis and recovery schedules, performance percentages, market prices, Maine-wide environmental targets and seller claims without adequate evidence for all locations or plant conditions.",
      "what_is_correct": "Articles now distinguish general botanical references from cannabis-specific evidence, avoid guaranteed outcomes and universal treatment instructions, and link readers to relevant Maine regulations and authoritative resources.",
      "verified_via": [
        {
          "label": "University of Maine Cooperative Extension houseplant pest and disease guidance",
          "url": "https://extension.umaine.edu/publications/2613e/"
        },
        {
          "label": "University of Minnesota Extension seedling damping-off",
          "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/how-to-prevent-seedling-damping-off"
        },
        {
          "label": "Maine OCP recalls and advisories",
          "url": "https://www1.maine.gov/dafs/ocp/resources/recalls"
        },
        {
          "label": "University of Maine analytical lab sample forms",
          "url": "https://umaine.edu/soiltestinglab/home/forms/"
        },
        {
          "label": "Photoperiod-insensitive flowering study",
          "url": "https://pubmed.ncbi.nlm.nih.gov/38625758/"
        }
      ],
      "published_in": [
        {
          "name": "Autoflower vs. feminized cannabis seeds: two labels that can overlap",
          "href": "/blog/autoflower-vs-feminized-maine-2026"
        },
        {
          "name": "Cannabis seeds vs. clones: what is different about the plant you start with?",
          "href": "/blog/cannabis-clones-vs-seeds-maine-2026"
        },
        {
          "name": "What Does “Low-Stress Training” Mean in a Cannabis Guide?",
          "href": "/blog/cannabis-lst-training-maine-2026"
        },
        {
          "name": "Is a wilting cannabis plant overwatered? What to check first",
          "href": "/blog/cannabis-overwatering-maine-2026"
        },
        {
          "name": "Suspect pests or mold on cannabis? Separate plant diagnosis from product safety",
          "href": "/blog/cannabis-pests-mold-maine-2026"
        },
        {
          "name": "Cannabis seedlings falling over? Check the stem, not just the leaves",
          "href": "/blog/cannabis-seedling-problems-maine-2026"
        },
        {
          "name": "Soil for a Maine home garden: test the site before treating it",
          "href": "/blog/cannabis-soil-maine-2026"
        },
        {
          "name": "Does Autoflowering Tell You How a Cannabis Plant Responds to Topping?",
          "href": "/blog/cannabis-topping-autoflower-maine-2026"
        },
        {
          "name": "Wet trim vs. dry trim: what the terms mean, and what they don’t prove",
          "href": "/blog/cannabis-trimming-maine-2026"
        },
        {
          "name": "Why are my cannabis leaves yellow? Start with the pattern",
          "href": "/blog/cannabis-yellow-leaves-maine-2026"
        },
        {
          "name": "Cannabis drying and humidity: why a room reading isn’t a safety test",
          "href": "/blog/drying-cannabis-maine-humidity-2026"
        },
        {
          "name": "Can you use a greenhouse for personal cannabis in Maine? Check the parcel and the structure",
          "href": "/blog/greenhouse-cannabis-maine-2026"
        },
        {
          "name": "Indoor home cannabis in Maine: estimate real costs and check the room first",
          "href": "/blog/indoor-cannabis-grow-setup-maine-cost-2026"
        },
        {
          "name": "When does spring frost end in Maine? How to read the dates without treating them as deadlines",
          "href": "/blog/when-to-start-cannabis-seeds-maine-2026"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "slug": "blog-index-date-labels-and-white-mountain-source-2026-12-23",
      "title": "Clarified timeline labels and operator verification",
      "severity": "minor",
      "category": "cross-reference",
      "what_was_wrong": "The blog index used the latest article date without consistently distinguishing original publication and subsequent updates. The White Mountain profile needed clearer verification of posted hours and separate nonretail licenses.",
      "what_is_correct": "The index now distinguishes updated versus published dates. The existing operator profile retains the dated state record and clarifies where to verify hours, medical origins and operator information.",
      "verified_via": [
        {
          "label": "OCP adult-use license search",
          "url": "https://www11.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
        },
        {
          "label": "White Mountain operator contact page",
          "url": "https://www.whitemountaincraftcannabis.com/contact/"
        }
      ],
      "published_in": [
        {
          "name": "Maine Cannabis Blog — Industry News, Guides & Analysis",
          "href": "/blog"
        },
        {
          "name": "White Mountain Craft Cannabis in Fryeburg: Adult-Use Store Record",
          "href": "/guides/white-mountain-craft-cannabis"
        }
      ]
    },
  {
    "date": "2026-12-16",
    "slug": "psychedelic-research-funding-and-mushroom-law",
    "title": "Corrected mushroom product guidance and psychedelic research funding scope",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "Earlier mushroom copy could imply that a non-psilocybin gummy was generally permissible, and the ibogaine headline and description attributed the federal $50 million directive to ibogaine specifically. Research, product review and legal access were not consistently distinguished.",
    "what_is_correct": "The four articles separate Maine scheduled-drug law, LD 1034’s failed enactment, FDA food guidance, the scope of the broader federal funding directive and product-specific investigational milestones.",
    "verified_via": [
      {
        "label": "Maine Schedule X statute",
        "url": "https://legislature.maine.gov/legis/statutes/17-A/title17-Asec1102.html"
      },
      {
        "label": "LD 1034 disposition",
        "url": "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1034&snum=132"
      },
      {
        "label": "FDA Amanita food guidance",
        "url": "https://www.fda.gov/food/hfp-constituent-updates/fda-alerts-industry-and-consumers-about-use-amanita-muscaria-or-its-constituents-food"
      },
      {
        "label": "Executive Order 14401",
        "url": "https://www.whitehouse.gov/presidential-actions/2026/04/accelerating-medical-treatments-for-serious-mental-illness/"
      },
      {
        "label": "FDA October ibogaine notice",
        "url": "https://www.fda.gov/news-events/press-announcements/fda-seeks-public-input-support-ibogaine-research"
      }
    ],
    "published_in": [
      {
        "name": "Are Mushrooms Legal in Maine? Psilocybin, Amanita and Labels",
        "href": "/blog/are-mushrooms-legal-in-maine"
      },
      {
        "name": "Is Psilocybin Legal in Maine? LD 1034 and Current Law",
        "href": "/blog/maine-psilocybin-2026-guide"
      },
      {
        "name": "The Federal Psychedelic Research Order: What It Means for Maine",
        "href": "/blog/trump-psychedelic-executive-order-maine-psilocybin-2026"
      },
      {
        "name": "Ibogaine Research After the 2026 Federal Executive Order",
        "href": "/blog/ibogaine-federal-executive-order-maine-2026"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "slug": "maine-inventory-metrc-and-pos-records",
    "title": "Corrected adult-use inventory, Metrc and checkout guidance",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The inventory, Metrc and checkout guides used blanket tracking, cost and software claims. The POS comparison repeated dated vendor prices, ratings and features that did not establish current Maine support.",
    "what_is_correct": "The four guides now distinguish statutory tracking from optional connected software, link current Maine rules and Metrc resources, verify the dated support fee, and explain how to reconcile records and evaluate vendors without using unverified prices or rankings.",
    "verified_via": [
      {
        "label": "Maine tracking law",
        "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec105.html"
      },
      {
        "label": "Maine store operations law",
        "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec504.html"
      },
      {
        "label": "OCP adult-use rules",
        "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
      },
      {
        "label": "Metrc Bulletin 71",
        "url": "https://www.metrc.com/wp-content/uploads/2026/10/ME-IB-71-Monthly-Support-Fees-Update.pdf"
      },
      {
        "label": "Metrc validated integrators",
        "url": "https://www.metrc.com/validated-integrators/"
      }
    ],
    "published_in": [
      {
        "name": "Maine Cannabis Inventory Management",
        "href": "/guides/maine-cannabis-inventory-management"
      },
      {
        "name": "Maine Metrc Compliance Guide",
        "href": "/guides/maine-metrc-compliance-guide"
      },
      {
        "name": "POS Systems for Maine Adult-Use Dispensaries",
        "href": "/guides/maine-dispensary-pos"
      },
      {
        "name": "Maine Cannabis POS Comparison",
        "href": "/guides/maine-cannabis-pos-comparison"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "slug": "insurance-workers-comp-ownership-transfer",
    "title": "Corrected insurance, work injury and ownership-transfer guidance",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "Three guides asserted blanket insurance mandates and cost estimates, oversimplified work-injury coverage and worker classification, and stated a 10% ownership transfer threshold, limited local reauthorization and an unsupported transfer price and timeline.",
    "what_is_correct": "The insurance guides separate statutory, local and contract requirements, link the applicable Title 39-A provisions and state injury guidance, and drop unsourced premiums. The transfer guide describes the 5% prior-approval exception, separate principal changes and the local authorization process OCP actually publishes.",
    "verified_via": [
      {
        "label": "24-A M.R.S. §1420-C",
        "url": "https://legislature.maine.gov/legis/statutes/24-A/title24-Asec1420-C.html"
      },
      {
        "label": "39-A M.R.S. §401",
        "url": "https://legislature.maine.gov/legis/statutes/39-A/title39-Asec401.html"
      },
      {
        "label": "Maine Workers’ Compensation Board",
        "url": "https://www1.maine.gov/wcb/employees.html"
      },
      {
        "label": "28-B M.R.S. §210",
        "url": "https://legislature.maine.gov/legis/statutes/28-B/title28-Bsec210.html"
      },
      {
        "label": "OCP post-active license instructions",
        "url": "https://www1.maine.gov/dafs/ocp/adult-use/application-process/active-change-instructions"
      }
    ],
    "published_in": [
      {
        "name": "Workers’ Compensation and HR",
        "href": "/guides/maine-cannabis-workers-comp-insurance"
      },
      {
        "name": "Business Insurance",
        "href": "/guides/maine-cannabis-business-insurance"
      },
      {
        "name": "Ownership Transfers",
        "href": "/guides/maine-cannabis-business-transfer"
      }
    ]
  },
  {"date": "2026-12-16", "slug": "event-calendars-and-first-timer-archive", "title": "Corrected Maine cannabis event listings and first-visit PDF guidance", "severity": "material", "category": "cross-reference", "what_was_wrong": "The two event pages treated unverified schedules, ticket prices and access as confirmed. The first-visit PDF added general sales tax to the adult-use rate and gave an incomplete medical tax summary; its landing page promoted the PDF as current.", "what_is_correct": "The event guides link to dated official notices and distinguish adult-use specified-event permits from authorized medical conduct. The PDF remains an archive with the tax errors and stale product advice flagged on the download page; the current online guide is offered first.", "verified_via": [{"label": "Adult-use specified event law", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec504-A.html"}, {"label": "OCP September medical guidance", "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Recently%20Enacted%20Legislation%20Guidance%20for%20Municipalities%20September%202026.pdf#page=1"}, {"label": "NECANN Maine archive", "url": "https://necann.com/maine/"}, {"label": "Maine Revenue Services rates", "url": "https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"}], "published_in": [{"name": "Visitor events guide", "href": "/learn/cannabis-events-2026"}, {"name": "Industry events guide", "href": "/guides/maine-cannabis-events-2026"}, {"name": "First-Timer’s Field Guide", "href": "/download/first-timer-field-guide"}]},
  {"date": "2026-12-16", "slug": "ocp-resources-training-license-map", "title": "Corrected Maine cannabis agency, training and license-data references", "severity": "material", "category": "cross-reference", "what_was_wrong": "The resources page mislabeled Maine CDC as the medical program link and included stale local claims. The training page blurred vendor education and state credentials. The license-data page presented unsupported regional estimates and market conclusions.", "what_is_correct": "The resource pages point to controlling program-specific sources. The license-data breakdown deduplicates Active Store IDs and labels the date filter and unassigned county; the 2025 annual report remains separate.", "verified_via": [{"label": "OCP medical certification", "url": "https://www1.maine.gov/dafs/ocp/medical-use/certification-process"}, {"label": "OCP employee card instructions", "url": "https://www11.maine.gov/dafs/ocp/adult-use/application-process/iic-instructions"}, {"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP 2025 annual report", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/2025%20AUCP%20Annual%20Report.pdf#page=7"}, {"label": "OCP opt-in list", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities"}], "published_in": [{"name": "Official Resources", "href": "/resources/maine-cannabis-official-resources"}, {"name": "Education and Training", "href": "/resources/maine-cannabis-education"}, {"name": "License Data and Opt-In Tracker", "href": "/guides/maine-ocp-license-map"}]},
  {"date": "2026-12-16", "slug": "above-all-botany-lifted-records", "title": "Corrected Above All Greenery, Botany and Lifted cannabis credentials", "severity": "material", "category": "operator-data", "what_was_wrong": "The Above All Greenery and Lifted guides presented registered medical dispensary status as settled. The Botany guide presented a separate Belfast medical location as confirmed and did not identify Rockland’s address conflict.", "what_is_correct": "Above All Greenery’s operator and town sources are not proof of registered dispensary status. Lifted appears as Houlton caregiver CGR26292. Botany’s Rockland adult-use license AMS311 lists 409 Main Street, while the operator gives 403 Main Street; the Belfast medical listing was not confirmed.", "verified_via": [{"label": "OCP adult-use file", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical dispensary file", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver file", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Fryeburg Planning Board agenda", "url": "https://www.fryeburgmaine.org/AgendaCenter/ViewFile/Agenda/_03242026-96#page=1"}, {"label": "Botany operator site", "url": "https://botanymaine.com/"}], "published_in": [{"name": "Above All Greenery", "href": "/guides/above-all-greenery-dispensary"}, {"name": "Botany Cannabis", "href": "/guides/botany-cannabis"}, {"name": "Lifted Cannabis Maine", "href": "/guides/lifted-cannabis-maine"}]},
  {"date": "2026-12-16", "slug": "stratton-glass-cook-western-lakes-records", "title": "Corrected Stratton, The Glass Cook and Western Maine Lakes listings", "severity": "material", "category": "city-guide", "what_was_wrong": "The Stratton page presented a closed location as operating and implied both retail programs. The Glass Cook profile called a caregiver listing a registered medical dispensary and overstated on-site services. The lakes comparison mixed older names and medical and adult-use listings.", "what_is_correct": "The Stratton operator reports closure; the state files do not establish an active Store there. The Glass Cook caregiver row lists a future issuance date and does not verify current registration. The eight-town comparison now separates seven adult-use Store licenses, three medical dispensary registrations and nine caregiver retail-town registrations from current operations.", "verified_via": [{"label": "Stratton operator closure", "url": "https://cannabiscured.com/locations/stratton"}, {"label": "Eustis ordinance", "url": "https://eadn-wc01-5320550.nxedge.io/wp-content/uploads/2023/08/Eustis-Marijuana-Ordinance.pdf#page=4"}, {"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical dispensary export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Glass Cook operator listing", "url": "https://theglasscook.com/pages/contact"}], "published_in": [{"name": "Stratton guide", "href": "/guides/stratton-dispensary-guide"}, {"name": "The Glass Cook", "href": "/guides/the-glass-cook-fryeburg"}, {"name": "Western Maine Lakes guide", "href": "/guides/western-maine-lakes-dispensary-guide"}]},
  {"date": "2026-12-16", "slug": "medco-highbrow-hidden-greens-credential-scope", "title": "Separated credential types in the MEDCo, Highbrow and Hidden Greens profiles", "severity": "material", "category": "operator-data", "what_was_wrong": "MEDCo Gardiner was described as a registered medical dispensary. Highbrow’s location count and medical access were presented as confirmed, and Hidden Greens’ other location was not distinguished by state credential.", "what_is_correct": "The November 30 state exports identify MEDCo Gardiner as a caregiver, Highbrow-associated retail and nonretail credentials separately, and Hidden Greens’ Buxton dispensary and South Berwick caregiver registration as distinct records. The guides separate state records from city applications and operator listings.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}, {"label": "Gardiner renewal application", "url": "https://www.gardinermaine.gov/files/assets/public/v/1/city-council/2026-02-04/4.aconsideration-of-approval-of-a-medical-cannabis-retail-store-renewal-for-medco.pdf#page=3"}], "published_in": [{"name": "The Healing Community MEDCo: Gardiner Record", "href": "/guides/healing-community-medco-gardiner"}, {"name": "Highbrow Cannabis: Maine License Records", "href": "/guides/highbrow-cannabis"}, {"name": "Hidden Greens: Buxton Medical Registration", "href": "/guides/hidden-greens-dispensary"}]},
  {"date": "2026-12-16", "slug": "detroit-freedom-rome-store-and-caregiver-records", "title": "Corrected Detroit, Freedom and Rome store and medical claims", "severity": "material", "category": "city-guide", "what_was_wrong": "Rome was described as having two adult-use stores; Detroit treated the listed Store as proof of medical access. Freedom gave an unsupported next opt-in review year and mischaracterized a neighboring adult-use record as verified medical access.", "what_is_correct": "The November 30 records match one active Store in Detroit, none in Freedom and one in Rome. The distinct caregiver matches are two, zero and one, respectively. None matched an active registered medical dispensary; local ordinances and operating status are separate.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}, {"label": "Freedom ordinances", "url": "https://www.freedomme.org/ordinances"}], "published_in": [{"name": "Detroit guide", "href": "/guides/detroit-dispensary-guide"}, {"name": "Freedom guide", "href": "/guides/freedom-dispensary-guide"}, {"name": "Rome guide", "href": "/guides/rome-dispensary-guide"}]},
  {"date": "2026-12-16", "slug": "arundel-oob-south-portland-records-and-tax", "title": "Corrected Arundel, Old Orchard Beach and South Portland licensing and tax claims", "severity": "material", "category": "city-guide", "what_was_wrong": "Arundel’s lack of listed stores was treated as a definitive local rule. Old Orchard Beach and South Portland used unsourced store counts, and South Portland claimed a 2% city cannabis surcharge without support.", "what_is_correct": "November 30 state records match zero, one and 12 active adult-use Store licenses, respectively. The guides distinguish state records from municipal approval and current operations, and cite the state adult-use sales tax rather than an unverified city surcharge.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}, {"label": "Maine Revenue Services sales-tax rates", "url": "https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"}, {"label": "South Portland zoning and licensing", "url": "https://www.southportland.org/185/Medical-Adult-Use-Marijuana-Zoning-Licen"}], "published_in": [{"name": "Arundel guide", "href": "/guides/arundel-dispensary-guide"}, {"name": "Old Orchard Beach guide", "href": "/guides/old-orchard-beach-dispensary-guide"}, {"name": "South Portland guide", "href": "/guides/south-portland-dispensary-guide"}]},
  {"date": "2026-12-16", "slug": "midcoast-boothbay-woolwich-bayside-license-records", "title": "Corrected Boothbay, Woolwich and Bayside Bud Shack license claims", "severity": "material", "category": "city-guide", "what_was_wrong": "Woolwich was described as having five adult-use stores. The Boothbay guide and Bayside Bud Shack profile presented Bayside as verified for medical sales.", "what_is_correct": "November 30 OCP records show two active Woolwich Store IDs and one in Boothbay. Bayside Bud Shack is an active Northport adult-use Store record; the medical files reviewed do not confirm a separate Bayside medical credential. Local records do not prove current operations.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}], "published_in": [{"name": "Boothbay, Maine Dispensary Guide", "href": "/guides/boothbay-dispensary-guide"}, {"name": "Woolwich, Maine Dispensary Guide", "href": "/guides/woolwich-dispensary-guide"}, {"name": "Bayside Bud Shack: Northport License Profile", "href": "/guides/bayside-bud-shack"}]},
  {"date": "2026-12-16", "slug": "newry-peru-carrabassett-license-scope", "title": "Separated adult-use and medical listings in Newry, Peru and Carrabassett Valley", "severity": "material", "category": "city-guide", "what_was_wrong": "Earlier guides presented active adult-use storefront records as proof of both adult-use and medical sales, and described operations and pricing as current without support.", "what_is_correct": "The November 30 files record two active Store licenses in Newry, one in Peru and two in Carrabassett Valley. No active registered dispensary or caregiver retail-town match appeared for these towns. The records do not verify current operations or sales by program.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}], "published_in": [{"name": "Newry guide", "href": "/guides/newry-dispensary-guide"}, {"name": "Peru guide", "href": "/guides/peru-dispensary-guide"}, {"name": "Carrabassett Valley guide", "href": "/guides/carrabassett-valley-dispensary-guide"}]},
  {"date": "2026-12-16", "slug": "manchester-chelsea-somerville-license-types", "title": "Separated Manchester, Chelsea and Somerville license types", "severity": "material", "category": "city-guide", "what_was_wrong": "Earlier guides implied listed stores offered both adult-use and medical sales. Manchester included an extra adult-use storefront, and Somerville was incorrectly called unorganized territory.", "what_is_correct": "The November 30 state files show two, one and one active Store licenses in Manchester, Chelsea and Somerville, respectively. Medical dispensaries and caregiver records are separate, and Somerville has its own town ordinances.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}, {"label": "Town of Somerville ordinances", "url": "https://www.somervillemaine.org/ordinances"}], "published_in": [{"name": "Manchester guide", "href": "/guides/manchester-dispensary-guide"}, {"name": "Chelsea guide", "href": "/guides/chelsea-dispensary-guide"}, {"name": "Somerville guide", "href": "/guides/somerville-dispensary-guide"}]},
  {"date": "2026-12-16", "slug": "southwest-harbor-columbia-greenville-credentials", "title": "Verified Southwest Harbor, Columbia and Greenville-area store records", "severity": "material", "category": "city-guide", "what_was_wrong": "The Southwest Harbor guide claimed four active storefronts. The Columbia and Greenville guides treated dated listing details as current without clearly distinguishing the caregiver record or Greenville Junction license city.", "what_is_correct": "The November 30 OCP files show one active Store in Southwest Harbor, two in Columbia and one in Greenville Junction. Columbia has a separate caregiver retail-town record; none of the three guides found an active medical dispensary match. The records are not a guarantee of current operations.", "verified_via": [{"label": "OCP adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "OCP medical registrant data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}], "published_in": [{"name": "Southwest Harbor guide", "href": "/guides/southwest-harbor-dispensary-guide"}, {"name": "Columbia guide", "href": "/guides/columbia-dispensary-guide"}, {"name": "Greenville guide", "href": "/guides/greenville-dispensary-guide"}]},
  {
    "date": "2026-12-16",
    "slug": "bar-harbor-acadia-caregiver-and-store-records",
    "title": "Bar Harbor and Downeast: caregiver, storefront and regional records",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "Earlier pages presented 420 Mules as a verified storefront or delivery service, conflated medical caregiver and dispensary records, and published unsupported regional store counts and customer estimates.",
    "what_is_correct": "The November 30 OCP export lists 420 Mules as an active caregiver with a blank retail-town field. Bar Harbor has no active Store or registered dispensary match in the dated files. The guides now separate licenses, registrations and guide references from confirmed operating locations and service availability.",
    "verified_via": [
      {
        "label": "Maine OCP adult-use license files",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
      },
      {
        "label": "Maine OCP medical and caregiver files",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
      }
    ],
    "published_in": [
      { "name": "Bar Harbor dispensary guide", "href": "/guides/bar-harbor-dispensary-guide" },
      { "name": "420 Mules caregiver record", "href": "/guides/420-mules-bar-harbor" },
      { "name": "Downeast, Acadia and Aroostook regional guide", "href": "/guides/downeast-acadia-aroostook-cannabis-guide" }
    ]
  },
  {"date": "2026-12-15", "slug": "sebago-lakes-casco-records", "title": "Corrected Sebago Lakes regional totals and Casco license scope", "severity": "material", "category": "city-guide", "what_was_wrong": "The regional guide mixed categories and quoted unsupported store and seasonal estimates. The Sebago page implied guaranteed delivery and a fixed closest store. The Landrace profile presented old menu and ordering details as current.", "what_is_correct": "In the seven selected towns, November 30 exports show seven active adult-use Store licenses, three active registered dispensary records and nine active caregiver retail-town registrations. No records in those categories matched the Town of Sebago. Casco’s AMS1489 at 325 Roosevelt Trail is separate from AMS1484 at 200 Roosevelt Trail; the guide does not infer operations from licensing.", "verified_via": [{"label": "Adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "Medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "Caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "State park listing", "url": "https://apps.web.maine.gov/cgi-bin/online/doc/parksearch/details.pl?park_id=26"}], "published_in": [{"name": "Sebago, Maine Dispensary Guide", "href": "/guides/sebago-dispensary-guide"}, {"name": "Sebago Lakes Region Dispensary Guide", "href": "/guides/sebago-lakes-region-dispensary-guide"}, {"name": "Landrace Cannabis Co.: Casco License Profile", "href": "/guides/landrace-cannabis-casco"}]},
  {"date": "2026-12-15", "slug": "medway-milo-just-baked-license-records", "title": "Corrected Milo store count and verified Medway and Just Baked records", "severity": "material", "category": "city-guide", "what_was_wrong": "The Milo guide listed a single shop and the Just Baked profile described it as Lincoln’s only full-service adult-use shop. The Medway guide treated published storefront details as ongoing.", "what_is_correct": "The November 30 exports show one active adult-use Store license in Medway, two in Milo and two in Lincoln. Just Baked has one Store license and a distinct manufacturing license. Medical caregiver registrations are shown separately and license records do not establish operating hours.", "verified_via": [{"label": "Adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "Medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "Caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Medway town policies", "url": "https://www.medwaymaine.org/Resources/PoliciesAndOrdinances/"}, {"label": "Maine municipal cannabis statute", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec401.html"}, {"label": "Just Baked operator site", "url": "https://justbakedmaine.com/"}], "published_in": [{"name": "Medway, ME Dispensary Guide", "href": "/guides/medway-dispensary-guide"}, {"name": "Milo, ME Dispensary Guide", "href": "/guides/milo-dispensary-guide"}, {"name": "Just Baked Maine: Lincoln License Profile", "href": "/guides/just-baked-maine-lincoln"}]},
  {"date": "2026-12-15", "slug": "calais-baring-machias-retail-records", "title": "Corrected Calais, Baring and Machias retail records", "severity": "material", "category": "city-guide", "what_was_wrong": "Older guides grouped Calais, Baring and Machias businesses by informal storefront lists and undercounted Baring’s adult-use stores.", "what_is_correct": "November 30 state records show zero active adult-use Store licenses in Calais and Machias and two in Baring. Separate medical caregiver retail-town counts are two, one and four, respectively. Registrations and licenses do not verify operating hours or open stores.", "verified_via": [{"label": "Adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "Medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "Caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Calais medical ordinance", "url": "https://storage.googleapis.com/juniper-media-library/63/2024/01/Medical-Marijuana-Ordinance.pdf#page=2"}, {"label": "Baring LUPC planning", "url": "https://www1.maine.gov/dacf/lupc/projects/community_guided_planning/cgpz_washington.html"}, {"label": "Machias adult-use ordinance", "url": "https://machiasme.org/wp-content/uploads/AdultUseMarijuanaOrdinance062722-06282022104436.pdf#page=7"}], "published_in": [{"name": "Calais guide", "href": "/guides/calais-dispensary-guide"}, {"name": "Baring Plantation guide", "href": "/guides/baring-dispensary-guide"}, {"name": "Machias guide", "href": "/guides/machias-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "gift-card-law-and-travel-policies", "title": "Corrected gift-card rules and clarified travel policies", "severity": "material", "category": "regulation", "what_was_wrong": "The gift-card guide cited the wrong statute, omitted the medical prepared-food tax rate and presented unverified programs and market estimates. The lodging page did not flag a booking interruption; the trail guide relied on a general Forest Service notice for federal rules.", "what_is_correct": "Maine gift-obligation rules apply to covered cards; normal cannabis taxes and eligibility still apply at redemption. The lodging page dates the property’s booking notice and distinguishes host rules from delivery consent. The trail guide points to the National Park Service rule and advises checking the exact land manager.", "verified_via": [{"label": "Maine gift-obligation rules", "url": "https://legislature.maine.gov/statutes/33/title33sec2067.html"}, {"label": "Maine sales-tax rates", "url": "https://www3.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"}, {"label": "Camp Laughing Grass booking notice", "url": "https://camplaughinggrass.com/"}, {"label": "National Park Service controlled-substance rule", "url": "https://www.ecfr.gov/current/title-36/chapter-I/part-2/section-2.35"}], "published_in": [{"name": "Lodging policies", "href": "/blog/maine-cannabis-friendly-stays"}, {"name": "Trail magic", "href": "/blog/trail-magic-cannabis-appalachian-trail-maine"}, {"name": "Gift cards", "href": "/blog/maine-dispensary-gift-cards"}]},
  {"date": "2026-12-15", "slug": "caribou-presque-isle-houlton-license-records", "title": "Corrected Aroostook retail and medical records", "severity": "material", "category": "city-guide", "what_was_wrong": "These guides relied on legacy storefront descriptions, operating details and incomplete license or registration categories.", "what_is_correct": "November 30 state files show one active adult-use Store in Presque Isle and none in Caribou or Houlton. Active medical dispensary records and caregiver retail-town registrations are reported separately from store operation and town rules.", "verified_via": [{"label": "State adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "State medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "State caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Caribou council minutes", "url": "https://www.cariboumaine.org/wp-content/uploads/2026/08/May-11-2026-Minutes.pdf"}, {"label": "Presque Isle council minutes", "url": "https://www.presqueislemaine.gov/03-04-2026.pdf#page=1"}, {"label": "Houlton ordinance text in council packet", "url": "https://www.houlton-maine.com/wp-content/uploads/2024/08/August-26-2024-Agenda-Packet.pdf#page=18"}], "published_in": [{"name": "Caribou dispensary guide", "href": "/guides/caribou-dispensary-guide"}, {"name": "Presque Isle dispensary guide", "href": "/guides/presque-isle-dispensary-guide"}, {"name": "Houlton dispensary guide", "href": "/guides/houlton-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "site-selection-lease-license-denial", "title": "Corrected school setback, lease assumptions and license-denial review", "severity": "critical", "category": "regulation", "what_was_wrong": "The site-selection guide gave a 500-foot door-to-door setback. The lease guide presented unsupported insurance and timing requirements. The denial guide told readers to appeal to OCP by letter.", "what_is_correct": "Section 402 uses a 1,000-foot default from a covered preexisting school’s property line, subject to a qualifying local rule no lower than 500 feet. Site control and contingencies depend on documentation and terms. OCP denial under §206 is reviewable in Superior Court under Rule 80C; municipal deemed denial under §402(5) uses Rule 80B.", "verified_via": [{"label": "Maine §402", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"}, {"label": "Maine §206", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec206.html"}, {"label": "Maine petition procedure", "url": "https://legislature.maine.gov/statutes/5/title5sec11002.html"}, {"label": "Maine court rules", "url": "https://www.courts.maine.gov/rules/rules-civil.html"}, {"label": "OCP application instructions", "url": "https://www1.maine.gov/dafs/ocp/adult-use/application-process/establishment-application-instructions"}], "published_in": [{"name": "Maine Adult-Use Dispensary Site Selection", "href": "/guides/maine-cannabis-site-selection"}, {"name": "Commercial Lease Guide for Maine Cannabis Dispensaries", "href": "/guides/maine-cannabis-commercial-lease-guide"}, {"name": "Maine Adult-Use Cannabis License Denial: State and Local Review", "href": "/guides/maine-cannabis-license-denied"}]},
  {"date": "2026-12-15", "slug": "lincoln-millinocket-farmington-license-records", "title": "Corrected Lincoln, Millinocket and Farmington cannabis listings", "severity": "material", "category": "city-guide", "what_was_wrong": "Lincoln’s guide counted Blazin Trailz as an adult-use storefront. Millinocket’s guide said the town allows adult-use retail. Farmington’s guide treated Blue Sky as the only operator and relied on unverified hours and service details.", "what_is_correct": "The November 30 state export shows two active adult-use Store licenses in Lincoln, none in Millinocket and two in Farmington. Millinocket’s code prohibits adult-use stores. Medical dispensary and caregiver records are reported separately and are not proof of current hours or open stores.", "verified_via": [{"label": "State adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "State medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "State caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Lincoln town code", "url": "https://www.lincolnmaine.org/wp-content/uploads/2025/12/Code-Master-December-2025.pdf#page=176"}, {"label": "Millinocket Chapter 39", "url": "https://millinocket.org/wp-content/uploads/2025/10/Chapt-39-Cannabis-Ordinance-Final-2.pdf"}, {"label": "Farmington ordinance", "url": "https://farmington-maine.org/files/Ordinances%20and%20Policies/Adult_Use_and_Medical_Marijuana_Ordinanace_050922.pdf#page=5"}], "published_in": [{"name": "Lincoln dispensary guide", "href": "/guides/lincoln-dispensary-guide"}, {"name": "Millinocket dispensary guide", "href": "/guides/millinocket-dispensary-guide"}, {"name": "Farmington dispensary guide", "href": "/guides/farmington-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "skowhegan-newport-solon-license-records", "title": "Corrected Skowhegan, Newport and Solon retail records", "severity": "material", "category": "city-guide", "what_was_wrong": "The older pages listed unverified businesses or operating details. Solon’s guide presented Limited Edition Farm as an adult-use storefront.", "what_is_correct": "The November 30 state export shows two active adult-use Store licenses in Newport and none in Skowhegan or Solon. Solon’s AMS559 is Pending Conditional, not active. Separate medical licenses and caregiver retail-town records do not establish open storefronts.", "verified_via": [{"label": "State adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "State medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "State caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Skowhegan retail ordinance", "url": "https://www.skowhegan.org/DocumentCenter/View/3161/Ordinance-Prohibiting-Retail-Marijuana-Establishments-and-Retail-Marijuana-Social-Clubs#page=2"}, {"label": "Newport cannabis ordinance", "url": "https://newportme.org/vertical/sites/%7B0B8C3247-C1A9-4297-8B30-CE93B024C901%7D/uploads/FINAL_Cannabis_Ordinance_9_20_21_.pdf#page=3"}, {"label": "Solon ordinance index", "url": "https://solon.maine.gov/pages/ordinances-policies"}, {"label": "Maine §402", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"}], "published_in": [{"name": "Skowhegan dispensary guide", "href": "/guides/skowhegan-dispensary-guide"}, {"name": "Newport dispensary guide", "href": "/guides/newport-dispensary-guide"}, {"name": "Solon dispensary guide", "href": "/guides/solon-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "bangor-brewer-orono-license-records", "title": "Corrected Bangor-area store and medical records", "severity": "material", "category": "city-guide", "what_was_wrong": "Prior guides relied on older business listings and operating details. Orono’s student-facing description did not make the distinction between an off-campus license and campus rules clear.", "what_is_correct": "The November 30 state snapshot lists eight active adult-use Store licenses in Bangor, three in Brewer and one in Orono. Medical licenses and caregiver registrations are separate; Orono’s guide links the UMaine campus cannabis ban.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Bangor City Code", "url": "https://ecode360.com/14614666"}, {"label": "Brewer Land Use Code", "url": "https://www.brewermaine.gov/DocumentCenter/View/466/Article-4---Performance-Standards-PDF#page=43"}, {"label": "Town of Orono marijuana information", "url": "https://www.orono.org/645/Marijuana-Information"}, {"label": "UMaine cannabis policy guidance", "url": "https://umaine.edu/wellness/cannabis/"}], "published_in": [{"name": "Bangor dispensary guide", "href": "/guides/bangor-dispensary-guide"}, {"name": "Brewer dispensary guide", "href": "/guides/brewer-dispensary-guide"}, {"name": "Orono dispensary guide", "href": "/guides/orono-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "waterville-winslow-fairfield-license-records", "title": "Corrected Waterville, Winslow and Fairfield retail listings", "severity": "material", "category": "city-guide", "what_was_wrong": "Older pages did not consistently distinguish active license counts, medical records and operating storefronts. Fairfield’s guide claimed three adult-use storefronts.", "what_is_correct": "The November 30 state snapshot lists five distinct active adult-use Store licenses in Waterville, one in Winslow and one in Fairfield. Medical dispensary licenses and caregiver registrations are separate and are not operating-store counts.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Waterville cannabis code", "url": "https://ecode360.com/45040955"}, {"label": "Winslow §164-35", "url": "https://cms5.revize.com/revize/townofwinslowme/Chapter164.pdf#page=3"}, {"label": "Fairfield §9.24", "url": "https://www.fairfield-me.gov/DocumentCenter/View/528/Land-Use-Ordinance-Pg-102-111--Section-924-PDF#page=3"}], "published_in": [{"name": "Waterville dispensary guide", "href": "/guides/waterville-dispensary-guide"}, {"name": "Winslow dispensary guide", "href": "/guides/winslow-dispensary-guide"}, {"name": "Fairfield dispensary guide", "href": "/guides/fairfield-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "auburn-lewiston-turner-license-records", "title": "Corrected Auburn, Lewiston and Turner cannabis listings", "severity": "material", "category": "city-guide", "what_was_wrong": "Earlier city guides used older competitive or storefront claims and operating details. The Turner guide named Camp Cannabis in its active adult-use storefront list.", "what_is_correct": "The November 30 state snapshot shows seven distinct active adult-use Store licenses in Auburn, eight in Lewiston, and three in Turner. Turner’s state list includes Budz Emporium, not Camp Cannabis. Medical licenses and caregiver registrations are reported separately, and active status does not verify opening.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Auburn business licensing", "url": "https://www.auburnmaine.gov/departments/city_clerk/business_licensing.php"}, {"label": "Lewiston marijuana business licensing", "url": "https://www.lewistonmaine.gov/978/Marijuana-Information"}, {"label": "Turner Code Enforcement", "url": "https://www.turnermaine.com/depts/ceo/"}], "published_in": [{"name": "Auburn dispensary guide", "href": "/guides/auburn-dispensary-guide"}, {"name": "Lewiston dispensary guide", "href": "/guides/lewiston-dispensary-guide"}, {"name": "Turner dispensary guide", "href": "/guides/turner-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "augusta-gardiner-hallowell-license-records", "title": "Corrected Augusta, Gardiner and Hallowell cannabis records", "severity": "material", "category": "city-guide", "what_was_wrong": "Prior guides used older listings or unsupported storefront counts. Hallowell’s guide presented five adult-use storefronts; Gardiner’s combined medical and adult-use listings as five operating dispensaries.", "what_is_correct": "November 30 records show five active adult-use Store licenses in Augusta, two in Gardiner and one in Hallowell. Medical dispensary and caregiver registrations are reported separately from active adult-use store licenses and operating status.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Augusta cannabis code", "url": "https://ecode360.com/35096568"}, {"label": "Gardiner cannabis code", "url": "https://ecode360.com/45907229"}, {"label": "Hallowell Chapter 7", "url": "https://hallowell.govoffice.com/vertical/sites/%7B9B342949-3E79-4064-B52A-92C27ED57113%7D/uploads/Chapter_7_-_Business_Licenses__Permits_-_rev_2026.08.20.pdf#page=15"}], "published_in": [{"name": "Augusta dispensary guide", "href": "/guides/augusta-dispensary-guide"}, {"name": "Gardiner dispensary guide", "href": "/guides/gardiner-dispensary-guide"}, {"name": "Hallowell dispensary guide", "href": "/guides/hallowell-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "brunswick-freeport-lisbon-license-records", "title": "Corrected Brunswick, Freeport and Lisbon cannabis listings", "severity": "material", "category": "city-guide", "what_was_wrong": "Older guides mixed licensed stores with promotional or unverified business details, and Freeport’s description did not distinguish medical retail restrictions from other licensed uses.", "what_is_correct": "Nov. 30 state records show three active adult-use Store licenses in Brunswick, none in Freeport and one in Lisbon. Medical dispensary and caregiver records are separate. Freeport’s zoning distinguishes retail stores from nonretail facilities; Lisbon and Lisbon Falls are checked in the state data.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Brunswick cannabis licensing", "url": "https://brunswickme.gov/295/Cannabis-Establishment"}, {"label": "Freeport zoning", "url": "https://www.freeportmaine.com/DocumentCenter/View/2901/21-Freeport-Zoning-Ordinance-9-1-26-PDF#page=203"}, {"label": "Lisbon license applications", "url": "https://www.lisbonmaine.gov/227/Business-Licenses"}], "published_in": [{"name": "Brunswick dispensary guide", "href": "/guides/brunswick-dispensary-guide"}, {"name": "Freeport dispensary guide", "href": "/guides/freeport-dispensary-guide"}, {"name": "Lisbon dispensary guide", "href": "/guides/lisbon-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "bath-wiscasset-damariscotta-license-records", "title": "Corrected Bath, Wiscasset and Damariscotta cannabis records", "severity": "material", "category": "city-guide", "what_was_wrong": "The prior guides used outdated retail information and unsupported storefront totals or operating details. Wiscasset counted four adult-use storefronts, and the older Damariscotta guide described medical listings as dispensaries.", "what_is_correct": "Nov. 30 state records show two distinct active adult-use Store licenses in Bath, one in Wiscasset and two in Damariscotta. Bath has one active medical dispensary and one pending record; caregiver retail-town registrations are documented separately from dispensaries and operating stores.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Bath Chapter 5", "url": "https://www.cityofbathmaine.gov/files/assets/bath/v/1/city-clerk/documents/city-ordinances/chapter-5-business_1.pdf#page=81"}, {"label": "Wiscasset Article XIV", "url": "https://www.wiscasset.gov/DocumentCenter/View/199/Adult-Use-Cannabis-Business-Ordinance-Final-2023-PDF#page=4"}, {"label": "Damariscotta adult-use ordinance", "url": "https://www.damariscotta.maine.gov/DocumentCenter/View/654/2025-07-02-Select-Board-Packet-PDF#page=42"}], "published_in": [{"name": "Bath dispensary guide", "href": "/guides/bath-dispensary-guide"}, {"name": "Wiscasset dispensary guide", "href": "/guides/wiscasset-dispensary-guide"}, {"name": "Damariscotta dispensary guide", "href": "/guides/damariscotta-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "belfast-bucksport-northport-license-records", "title": "Corrected Belfast, Bucksport and Northport retail records", "severity": "material", "category": "city-guide", "what_was_wrong": "The guides treated a Belfast caregiver as a medical dispensary, overstated adult-use store counts in Bucksport and Northport, and included unverified operating details.", "what_is_correct": "November 30 records show zero active adult-use Store licenses in Belfast, one in Bucksport and two in Northport. Belfast has a pending conditional record, not an active license. Medical caregiver records and municipal rules are reported separately.", "verified_via": [{"label": "November 30 OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "November 30 medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "November 30 caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Belfast zoning", "url": "https://ecode360.com/50385932"}, {"label": "Belfast hearing notice", "url": "https://cityofbelfast.org/m/newsflash/home/detail/1627"}, {"label": "Bucksport cannabis licensing", "url": "https://ecode360.com/44622672"}, {"label": "Northport cannabis ordinance", "url": "https://northportmaine.org/wp-content/uploads/2022/04/ADULT_USE_AND_MEDICAL_USE_MARIJUANA_ORDINANCE.pdf#page=3"}], "published_in": [{"name": "Belfast dispensary guide", "href": "/guides/belfast-dispensary-guide"}, {"name": "Bucksport dispensary guide", "href": "/guides/bucksport-dispensary-guide"}, {"name": "Northport dispensary guide", "href": "/guides/northport-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "camden-rockland-thomaston-license-records", "title": "Corrected Camden, Rockland and Thomaston cannabis records", "severity": "material", "category": "city-guide", "what_was_wrong": "Camden’s guide incorrectly treated lack of a state store listing as a local ban; Rockland’s Main Street count missed licensed locations; Thomaston’s summary claimed six adult-use storefronts. The guides also included unsupported operating details.", "what_is_correct": "November 30 state records show zero, four and two active adult-use Store licenses in Camden, Rockland and Thomaston respectively. Separate medical dispensary and caregiver records, and each municipality’s own rules, are documented without treating licenses as proof a location is open.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Camden", "url": "https://ecode360.com/43896896"}, {"label": "Rockland", "url": "https://www.rocklandmaine.gov/DocumentCenter/View/631/Chapter-11---Licenses-Permits-and-Franchises#page=18"}, {"label": "Thomaston", "url": "https://thomastonmaine.gov/vertical/sites/%7B96E8F1E7-2E12-4DA6-B00A-A7D31940B917%7D/uploads/THE_FINAL_June_10_2026_LUO_w_correct_Index.pdf#page=110"}], "published_in": [{"name": "Camden dispensary guide", "href": "/guides/camden-dispensary-guide"}, {"name": "Rockland dispensary guide", "href": "/guides/rockland-dispensary-guide"}, {"name": "Thomaston dispensary guide", "href": "/guides/thomaston-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "sanford-berwick-waterboro-license-lookup", "title": "Corrected Sanford, Berwick and Waterboro retail records and local rules", "severity": "material", "category": "city-guide", "what_was_wrong": "Prior guides used unsupported operating counts, cross-border market claims, and Waterboro medical-store names, hours and promotions without verifying retail records. Sanford used unsupported local fee estimates.", "what_is_correct": "The November 30 state export shows four active adult-use Store licenses in Sanford and three in Berwick. Berwick has one active medical dispensary record, while Sanford’s medical dispensary record is pending. Separate caregiver retail-town counts are seven in Sanford and one in Berwick. No matched active retail records in the Waterboro variants checked. Municipal rules and state records are linked separately.", "verified_via": [{"label": "OCP adult-use export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"}, {"label": "OCP medical establishment export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"}, {"label": "OCP caregiver export", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"}, {"label": "Sanford Code Article IV", "url": "https://ecode360.com/37013178"}, {"label": "Berwick Land Use Ordinance §8.25", "url": "https://cms2.revize.com/revize/berwickmaine/document_center/Community%20Development%20-%20Planning/Berwick%20Land%20Use%20Ordinance%206.9.26%20Update.pdf#page=111"}, {"label": "Waterboro Zoning §3.01", "url": "https://cms6.revize.com/revize/waterborome/document_center/ordinances/Zoning_Ordinance.pdf#page=25"}], "published_in": [{"name": "Sanford dispensary guide", "href": "/guides/sanford-dispensary-guide"}, {"name": "Berwick dispensary guide", "href": "/guides/berwick-dispensary-guide"}, {"name": "Waterboro dispensary guide", "href": "/guides/waterboro-dispensary-guide"}]},
  {"date": "2026-12-15", "slug": "dispensary-count-and-consumer-comparison", "title": "Corrected dispensary totals and replaced unverified store and price rankings", "severity": "material", "category": "operator-data", "what_was_wrong": "The guides presented recommendations and price ranges without dated comparable data, and the statewide count page juxtaposed unlike store totals without a single reproducible current baseline.", "what_is_correct": "The November 30 OCP files show 183 distinct active adult-use Store licenses, 101 distinct active medical dispensary records and 263 active caregiver registrations with a retail town. These are not a storefront census. Consumer guides now explain verification, like-for-like price comparison and the applicable state tax categories.", "verified_via": [{"label": "Adult-use license data", "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"}, {"label": "Medical registry data", "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"}, {"label": "2025 adult-use annual report", "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/2025%20AUCP%20Annual%20Report.pdf#page=7"}, {"label": "Maine sales and use tax rates", "url": "https://www3.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"}, {"label": "Maine Revenue Services Bulletin 60", "url": "https://www3.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/IB60%20FINAL%20Sales%20of%20Medical%20Cannabis_2025_12_22_0.pdf"}], "published_in": [{"name": "Compare dispensaries", "href": "/blog/best-maine-dispensaries-2026"}, {"name": "Compare prices", "href": "/blog/cheapest-maine-dispensary-2026"}, {"name": "How many dispensaries", "href": "/blog/how-many-dispensaries-in-maine"}]},
  {"date": "2026-12-15", "slug": "cannabis-worker-card-and-hiring-rules", "title": "Corrected worker card, background check and hiring guidance", "severity": "critical", "category": "regulation", "what_was_wrong": "The hiring guide described blanket background checks and universal worker training, and presented unsupported processing figures. The job seeker guide did not identify the narrow medical caregiver family age exception.", "what_is_correct": "Maine’s adult-use IIC is duties-based. Principal checks are separate from ordinary employee issuance. The medical program uses separate registration and exempts assistants from its state check; registered caregivers have a narrow family exception for assistants aged 18 to 20. Employers should check applicable labor rules and train for actual duties.", "verified_via": [{"label": "Maine adult-use IIC statute", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec106.html"}, {"label": "Maine medical registration statute", "url": "https://legislature.maine.gov/statutes/22/title22sec2425-A.html"}, {"label": "Maine medical caregiver assistants", "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"}, {"label": "OCP adult-use rules", "url": "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"}], "published_in": [{"name": "Staffing and credentials", "href": "/guides/maine-cannabis-staffing-licensing"}, {"name": "Worker cards", "href": "/guides/maine-cannabis-worker-permit"}, {"name": "Dispensary hiring", "href": "/guides/maine-dispensary-hiring"}]},
  {
    date: "2026-12-15",
    slug: "school-setback-zoning-local-permit",
    title: "Corrected school setback and separated local permits from state licensing",
    severity: "critical",
    category: "regulation",
    what_was_wrong: "The school buffer guide treated 500 feet as the statewide default and used entrance-to-entrance measurement. The zoning guide assumed both measurement endpoints were property lines, and the permit guide gave unsupported statewide hearing timelines and suggested local silence could grant approval.",
    what_is_correct: "Adult-use municipal local authorization defaults to 1,000 feet from a preexisting school’s property line; an applicable shorter local rule cannot go below 500 feet under §402(2)(A). Confirm the establishment-side measurement and any separate local rules. Conditional use permit procedures are local, and silence under §402 is not adult-use local authorization.",
    verified_via: [{"label": "28-B M.R.S. §402", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"}, {"label": "28-B M.R.S. §403", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec403.html"}, {"label": "28-B M.R.S. §205", "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html"}, {"label": "City of Sanford, Article XIII Conditional Uses", "url": "https://ecode360.com/36885958"}],
    published_in: [{"name": "School buffers", "href": "/guides/maine-cannabis-school-buffer"}, {"name": "Zoning and local authorization", "href": "/guides/maine-cannabis-zoning-requirements"}, {"name": "Conditional use permits", "href": "/guides/maine-conditional-use-permit"}],
  },
{
  date: "2026-12-15",
  slug: "regulations-license-fees-approval-timelines",
  title: "Corrected Maine adult-use fee, setback and approval guidance",
  severity: "material",
  category: "compliance",
  what_was_wrong: "The regulations guide gave an unsupported processing range, inaccurate fee figures, a blanket 500-foot setback and outdated testing-rule status. The license guides blurred license fees and the sample collector exception to local authorization.",
  what_is_correct: "The revised guides distinguish state and local approval deadlines and fee schedules, cite the applicable school setback and exceptions, and identify the adopted December testing rules. Maine law specifically exempts sample collectors from the local authorization step.",
  verified_via: [
    {
      label: "Title 28-B §205",
      url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html"
    },
    {
      label: "Title 28-B §207",
      url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec207.html"
    },
    {
      label: "Title 28-B §301",
      url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec301.html"
    },
    {
      label: "Title 28-B §402",
      url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
    },
    {
      label: "Title 28-B §403",
      url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec403.html"
    },
    {
      label: "OCP application process",
      url: "https://www1.maine.gov/dafs/ocp/adult-use/application-process"
    },
    {
      label: "OCP adult-use rules",
      url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
    }
  ],
  published_in: [
    {
      name: "Cannabis Regulations in Maine",
      href: "/guides/maine-cannabis-regulations"
    },
    {
      name: "Maine Adult-Use Cannabis License Types and Fees",
      href: "/guides/maine-cannabis-license-types"
    },
    {
      name: "Maine Cannabis Conditional License: What It Allows and What Comes Next",
      href: "/guides/maine-cannabis-conditional-license"
    }
  ]
},
{
  date: "2026-12-15",
  slug: "testing-packaging-edibles-adopted-rule",
  title: "Updated testing, packaging and edibles guidance to adopted Maine rules",
  severity: "material",
  category: "compliance",
  what_was_wrong: "The testing and edibles guides presented adopted testing rules as proposals or pointed to a superseded Chapter 40. The testing infographic mixed up several contaminant categories. The packaging guide overstated package rules and blurred concentrate weight and THC content.",
  what_is_correct: "Final Chapters 5 and 40 took effect December 7. Qualifying finished edibles may skip repeat contaminant testing, but still require THC potency, cannabinoid profile and homogeneity testing. Adult-use package and label rules are set by statute and Chapter 30, with separate medical rules.",
  verified_via: [
    {
      label: "Final Chapter 40",
      url: "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2040%20Final%20Effective%2012.07.26.pdf"
    },
    {
      label: "OCP adult-use rules",
      url: "https://www1.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
    },
    {
      label: "Title 28-B §605",
      url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec605.html"
    },
    {
      label: "Title 28-B §701",
      url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec701.html"
    },
    {
      label: "Chapter 30",
      url: "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf"
    },
    {
      label: "Title 22 §2429-A",
      url: "https://mainelegislature.org/statutes/22/title22sec2429-A.html"
    }
  ],
  published_in: [
    {
      name: "Cannabis Lab Testing in Maine",
      href: "/guides/maine-cannabis-product-testing-guide"
    },
    {
      name: "Maine Cannabis Packaging and Labeling",
      href: "/guides/maine-dispensary-packaging"
    },
    {
      name: "Maine Edibles Laws: THC Limits, Packaging and Testing",
      href: "/guides/maine-cannabis-edibles-compliance"
    }
  ]
},
{
  date: "2026-12-15",
  slug: "kennebunkport-biddeford-saco-retail-rules",
  title: "Separated retail licenses and local rules in Kennebunkport, Biddeford and Saco",
  severity: "material",
  category: "city-guide",
  what_was_wrong: "Kennebunkport pointed readers to York without distinguishing its pending medical record. Biddeford gave a 500-foot school buffer and relied on speculative financial and demand forecasts. Saco implied adult-use retail was pending and that state-licensed cultivation needed no municipal approval.",
  what_is_correct: "Kennebunkport’s published code has separate opt-in provisions. Biddeford’s published performance standards specify 1,000 feet from school lot lines. Saco prohibits recreational retail and has a specific co-location provision for adult-use manufacturing. The updated guides separate dated state Store, dispensary and caregiver records.",
  verified_via: [
    {
      "label": "Maine OCP adult-use records",
      "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
    },
    {
      "label": "Maine OCP medical records",
      "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
    },
    {
      "label": "Kennebunkport Code Chapter 252",
      "url": "https://ecode360.com/33973364"
    },
    {
      "label": "Biddeford Land Development Regulations §77",
      "url": "https://ecode360.com/15170616"
    },
    {
      "label": "Saco Code Chapter 168",
      "url": "https://ecode360.com/38421117"
    }
  ],
  published_in: [
    {
      "name": "Kennebunkport",
      "href": "/guides/kennebunkport-dispensary-guide"
    },
    {
      "name": "Biddeford",
      "href": "/guides/biddeford-dispensary-guide"
    },
    {
      "name": "Saco",
      "href": "/guides/saco-dispensary-guide"
    }
  ]
},
  {
    date: '2026-12-15',
    slug: 'wells-ogunquit-kennebunk-local-rules',
    title: 'Distinguished Wells zoning, Ogunquit medical references and Kennebunk testing',
    severity: 'material',
    category: 'city-guide',
    what_was_wrong: 'The Wells guide treated the absence of an active adult-use Store as an enduring local prohibition. Ogunquit listed Tops Farm York as an active nearby option, and Kennebunk did not distinguish the testing record from retail.',
    what_is_correct: 'Wells code addresses both categories under a combined site-plan cap. Tops Farm York was Pending, not Active, in the November 30 state file. Kennebunk prohibits adult-use stores but has a separate zoning provision for testing.',
    verified_via: [
      { label: 'Maine OCP adult-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'Maine OCP medical-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search' },
      { label: 'Wells Code §145-58.2', url: 'https://ecode360.com/7612582' },
      { label: 'Kennebunk Zoning Ordinance Article 10', url: 'https://www.kennebunkmaine.us/DocumentCenter/View/19243/ARTICLE-10-APPROVED-6102025#page=69' }
    ],
    published_in: [
      { name: 'Wells', href: '/guides/wells-dispensary-guide' },
      { name: 'Ogunquit', href: '/guides/ogunquit-dispensary-guide' },
      { name: 'Kennebunk', href: '/guides/kennebunk-dispensary-guide' }
    ]
  },

  {
    date: '2026-12-14',
    slug: 'eliot-kittery-york-license-and-retail-corrections',
    title: 'Corrected store and medical records in Eliot, Kittery and York',
    severity: 'material',
    category: 'city-guide',
    what_was_wrong: 'Eliot’s roster omitted an active adult-use Store, Kittery used an estimated range and unsupported business assumptions, and York treated a pending medical record as a current retail option.',
    what_is_correct: 'The November 30 file shows six active Store licenses in Eliot and three in Kittery. York’s DSP119 entry is Pending, not Active, and the town’s published ordinance prohibits the listed retail establishments while preserving lawful medical conduct.',
    verified_via: [
      { label: 'Maine OCP adult-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'Maine OCP medical-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search' },
      { label: 'Town of York retail marijuana ordinance', url: 'https://www.yorkmaine.org/DocumentCenter/View/698/Ordinance-Prohibiting-Retail-Marijuana-Establishments-and-Retail-Marijuana-Social-Clubs-PDF#page=2' }
    ],
    published_in: [
      { name: 'Eliot', href: '/guides/eliot-dispensary-guide' },
      { name: 'Kittery', href: '/guides/kittery-dispensary-guide' },
      { name: 'York', href: '/guides/york-dispensary-guide' }
    ]
  },

  {
    date: '2026-12-14',
    slug: 'alfred-lyman-lebanon-license-roster',
    title: 'Corrected license records in Alfred, Lyman and Lebanon',
    severity: 'material',
    category: 'city-guide',
    what_was_wrong: 'The Alfred guide named High North as the current registered dispensary, Lyman presented an unverified medical storefront and address as confirmed, and Lebanon’s list did not match the state Store roster.',
    what_is_correct: 'Alfred’s state file lists DSP202 as Marijuanaville. Lyman’s public medical record identifies one caregiver retail town, not a verified storefront. Lebanon’s fifth active Store record is The B (AMS1814), and caregiver records are separate.',
    verified_via: [
      { label: 'Maine OCP adult-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'Maine OCP medical-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search' }
    ],
    published_in: [
      { name: 'Alfred', href: '/guides/alfred-dispensary-guide' },
      { name: 'Lyman', href: '/guides/lyman-dispensary-guide' },
      { name: 'Lebanon', href: '/guides/lebanon-dispensary-guide' }
    ]
  },

  {
    date: '2026-12-14',
    slug: 'dexter-dover-foxcroft-guilford-license-categories',
    title: 'Corrected license categories in Dexter, Dover-Foxcroft and Guilford',
    severity: 'critical',
    category: 'city-guide',
    what_was_wrong: 'Dexter called Puffers Place a medical dispensary and printed inconsistent hours. Dover-Foxcroft gave conflicting local retail authorization statements. Guilford attributed medical sales to an adult-use store without a matching public medical record.',
    what_is_correct: 'Dexter has two active medical caregiver retail-town records. Dover-Foxcroft’s published ordinance sets narrow exceptions rather than general retail authorization. Guilford has one active adult-use Store license; the state files did not establish a corresponding medical registration.',
    verified_via: [
      { label: 'Maine OCP adult-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'Maine OCP medical-use records', url: 'https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search' },
      { label: 'Dover-Foxcroft land-use ordinance §8.13', url: 'https://www.dover-foxcroft.org/DocumentCenter/View/186/Land-Use-Ordinance-Amended-61124-PDF#page=108' }
    ],
    published_in: [
      { name: 'Dexter', href: '/guides/dexter-dispensary-guide' },
      { name: 'Dover-Foxcroft', href: '/guides/dover-foxcroft-dispensary-guide' },
      { name: 'Guilford', href: '/guides/guilford-dispensary-guide' }
    ]
  },

  {
    date: '2026-12-14',
    slug: 'consumer-concentrate-and-edible-safety',
    title: 'Removed unsupported concentrate rankings, dosing advice and edible availability claims',
    severity: 'critical',
    category: 'cross-reference',
    what_was_wrong: 'An earlier live rosin guide treated appearance, terpene ranges and solventless processing as proof of quality or purity and offered a fixed dab-size and wait time. The edible guide implied all licensed stores stock edibles.',
    what_is_correct: 'Processing terms are not test results or safety promises. The guides explain the product record, batch checks and official notices without prescribing a dose or promising seller inventory.',
    verified_via: [
      { label: 'Maine labeling requirements, 28-B §701', url: 'https://www.legis.maine.gov/legis/statutes/28-B/title28-Bsec701.html' },
      { label: 'CDC: Cannabis and public health FAQs', url: 'https://www.cdc.gov/cannabis/faq/' },
      { label: 'Maine OCP: Cannabis Recalls & Advisories', url: 'https://www1.maine.gov/dafs/ocp/resources/recalls' }
    ],
    published_in: [
      { name: 'Live rosin in Maine', href: '/blog/best-live-rosin-maine' },
      { name: 'Maine edible label and safety guide', href: '/blog/best-maine-edibles-2026' }
    ]
  },

  {
    "date": "2026-12-14",
    "slug": "baldwin-buxton-hollis-license-records",
    "title": "Baldwin, Buxton and Hollis: correct jurisdiction and separate license categories",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "Baldwin’s guide cited an out-of-state local law. Hollis’s guide said there were no adult-use stores and counted the Landrace location as medical. Buxton’s guide used an older state snapshot.",
    "what_is_correct": "The November 30 OCP exports show two active adult-use Store licenses in Hollis Center, including Landrace, and two separate caregiver retail-town records. Buxton has an active medical dispensary record and a separate caregiver retail-town record. The checked state files show no adult-use Store records for Baldwin or Buxton. Use the correct Maine municipality’s records for local authorization.",
    "verified_via": [
      {
        "label": "State adult-use records",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
      },
      {
        "label": "State medical records",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
      },
      {
        "label": "Town of Baldwin, Maine",
        "url": "https://www.baldwinmaine.org/documents"
      },
      {
        "label": "Hollis cannabis information",
        "url": "https://www.hollismaine.org/1384/Cannabis-Information-Applications"
      }
    ],
    "published_in": [
      {
        "name": "Baldwin Dispensary Guide",
        "href": "/guides/baldwin-dispensary-guide"
      },
      {
        "name": "Buxton Dispensary Guide",
        "href": "/guides/buxton-dispensary-guide"
      },
      {
        "name": "Hollis Dispensary Guide",
        "href": "/guides/hollis-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "porter-parsonsfield-limington-license-records",
    "title": "Porter, Parsonsfield and Limington: corrected retail license records",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The town guides said Parsonsfield had no cannabis retailers, treated absence of records as proof of municipal policy, or repeated unverified delivery and travel claims.",
    "what_is_correct": "The November 30 state file shows two active adult-use Store licenses with Parsonsfield as the licensed city, plus a separate conditional Store record. Neither Porter nor Limington has an active Store license in that extract. The separate medical files show no active dispensary or caregiver retail-town matches for the three towns. A record is not confirmation of service, hours or local authorization at another address.",
    "verified_via": [
      {
        "label": "Maine OCP adult-use license data",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
      },
      {
        "label": "Maine OCP medical registrant data",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
      },
      {
        "label": "Parsonsfield Code Enforcement",
        "url": "https://www.parsonsfield.org/1239/Code-Enforcement"
      }
    ],
    "published_in": [
      {
        "name": "Porter Dispensary Guide",
        "href": "/guides/porter-dispensary-guide"
      },
      {
        "name": "Parsonsfield Dispensary Guide",
        "href": "/guides/parsonsfield-dispensary-guide"
      },
      {
        "name": "Limington Dispensary Guide",
        "href": "/guides/limington-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "brownfield-hiram-cornish-license-records",
    "title": "Brownfield, Hiram and Cornish: separate state license records from local rules",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The guides treated unverified medical delivery listings as Brownfield dispensaries, overlooked the Cornish caregiver retail records, and used unsupported hours, locations, or travel estimates to describe nearby access.",
    "what_is_correct": "The November 30 OCP files show no active Store or medical dispensary record with Brownfield, Hiram or Cornish as its licensed city. One active caregiver lists Cornish as retail town; none list Brownfield or Hiram. Municipal authorization, service area and opening status require separate evidence.",
    "verified_via": [
      {
        "label": "OCP adult-use export, November 30",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "OCP medical establishment export, November 30",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "OCP medical caregiver export, November 30",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Hiram Planning Board’s 2024 Town Report",
        "url": "https://img1.wsimg.com/blobby/go/7f564db5-346e-4648-974c-59e836dea411/downloads/dcaf8576-b9a6-4e7f-91e8-4a1e235afee1/2024%20Town%20Report.pdf?ver=1749154680125#page=54"
      },
      {
        "label": "Cornish land-use ordinances, Chapter 17",
        "url": "https://www.cornishme.com/wp-content/uploads/2025/04/Cornish-Land-Use-Ordinances-FINAL-05-01-24_compressed.pdf#page=232"
      }
    ],
    "published_in": [
      {
        "name": "Brownfield Dispensary Guide",
        "href": "/guides/brownfield-dispensary-guide"
      },
      {
        "name": "Hiram Dispensary Guide",
        "href": "/guides/hiram-dispensary-guide"
      },
      {
        "name": "Cornish Dispensary Guide",
        "href": "/guides/cornish-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "slug": "mechanic-falls-poland-west-paris-license-records",
    "title": "Mechanic Falls, Poland and West Paris: active store licenses and separate medical records",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "Town guides overstated active adult-use store counts in Mechanic Falls and Poland, blurred medical and adult-use records, and gave unverified pricing or operating details.",
    "what_is_correct": "The November 30 OCP export lists one active adult-use Store license in Mechanic Falls, two in Poland, and one in West Paris. Mechanic Falls has a separate conditional Store record. West Paris Mercantile appears in the adult-use export and West Paris Provisions in the medical caregiver export. The records do not establish current opening hours or authorize another program.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP November 30 medical establishments export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 medical caregivers export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Mechanic Falls land use code",
        "url": "https://webgen1files1.revize.com/townofmechanicfallsme/Document%20Center/Departments/Code%20Enforcement%20%26%20Planning/McFalls_Land_Use_Ordinance_Updated_3.1.2021%281%29.pdf#page=93"
      },
      {
        "label": "Poland land use section",
        "url": "https://www.polandtownoffice.org/sites/g/files/vyhlif4886/f/uploads/land_use_section_506.2_2025.pdf#page=1"
      },
      {
        "label": "Town of West Paris departments",
        "url": "https://westparisme.com/pages/town-departments"
      }
    ],
    "published_in": [
      {
        "name": "Mechanic Falls town guide",
        "href": "/guides/mechanic-falls-dispensary-guide"
      },
      {
        "name": "Poland town guide",
        "href": "/guides/poland-dispensary-guide"
      },
      {
        "name": "West Paris town guide",
        "href": "/guides/west-paris-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "slug": "lovell-waterford-harrison-license-records",
    "title": "Lovell, Waterford and Harrison: separate license records and town rules",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The guides treated the absence of confirmed storefronts as proof of local policy or lack of medical access, and listed unverified operators, distances or business details in neighboring towns.",
    "what_is_correct": "The November 30 state exports list no active adult-use Store licenses, medical dispensary registrations, or caregiver retail-town entries for Lovell, Waterford or Harrison in the checked fields. Lovell’s published zoning ordinance expressly prohibits adult-use establishments while preserving rights under state medical law. The license absence alone does not resolve Harrison or Waterford’s local authorization rules.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP November 30 medical establishments export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 medical caregivers export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Town of Lovell zoning ordinance §6.1(B)",
        "url": "https://www.lovellmaine.org/DocumentCenter/View/235/Zoning-Ordinance#page=32"
      },
      {
        "label": "Maine local authorization statute",
        "url": "https://www.legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Lovell town guide",
        "href": "/guides/lovell-dispensary-guide"
      },
      {
        "name": "Waterford town guide",
        "href": "/guides/waterford-dispensary-guide"
      },
      {
        "name": "Harrison town guide",
        "href": "/guides/harrison-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "slug": "western-maine-store-license-records",
    "title": "Western Maine town guides: Bethel, Norway and Oxford license records",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The guides confused verified storefronts with state licenses, gave unsupported opening or pricing details, and speculated that Norway had opted into adult-use retail.",
    "what_is_correct": "Maine’s November 30 export shows two active adult-use Store licenses in Bethel, none in Norway, and four in Oxford. Norway’s published 2017 amendment prohibits adult-use stores and leaves lawful medical conduct separate. A license is not proof of current hours, an open storefront or a medical registration.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Bethel Code Chapter 46",
        "url": "https://ecode360.com/34394200"
      },
      {
        "label": "Norway published 2017 retail ordinance amendment",
        "url": "https://norwaymaine.com/uploads/retail-marijuana-ordinance.pdf"
      },
      {
        "label": "Oxford Codes and Ordinances",
        "url": "https://www.oxfordmaine.org/1296/Codes-and-Ordinances"
      }
    ],
    "published_in": [
      {
        "name": "Bethel town guide",
        "href": "/guides/bethel-dispensary-guide"
      },
      {
        "name": "Norway town guide",
        "href": "/guides/norway-dispensary-guide"
      },
      {
        "name": "Oxford town guide",
        "href": "/guides/oxford-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "white-mountain-adult-use-store-record",
    "title": "White Mountain Craft Cannabis: Fryeburg adult-use records",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The profile described the operator’s former medical activity as current alongside adult-use retail and repeated unsupported first-store and operating details.",
    "what_is_correct": "The operator describes its current store as adult-use. Maine’s November 30 export lists an active Store license alongside separate cultivation and manufacturing licenses at 285 Main Street in Fryeburg. These records do not establish current hours or a current medical storefront.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "White Mountain Craft Cannabis operator site",
        "url": "https://www.whitemountaincraftcannabis.com/"
      },
      {
        "label": "White Mountain Craft Cannabis contact page",
        "url": "https://www.whitemountaincraftcannabis.com/contact/"
      }
    ],
    "published_in": [
      {
        "name": "White Mountain Craft Cannabis in Fryeburg",
        "href": "/guides/white-mountain-craft-cannabis"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "founding-farmers-limerick-registration",
    "title": "Founding Farmers: Limerick medical caregiver record",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The profile described fast-changing menu and delivery details without current verification and did not distinguish the medical caregiver record from a dispensary registration.",
    "what_is_correct": "Maine’s November 30 export lists an active medical caregiver registration for Founding Farmers 207 with Limerick as the retail town. The operator’s contact page establishes the listed address, not the registration export. Hours and services are not inferred from registration.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 medical caregiver export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Founding Farmers contact page",
        "url": "https://ffmaine.com/contact"
      },
      {
        "label": "Maine OCP visiting patient guidance",
        "url": "https://www11.maine.gov/dafs/ocp/medical-use/visiting-patients"
      }
    ],
    "published_in": [
      {
        "name": "Founding Farmers in Limerick, Maine",
        "href": "/guides/founding-farmers-dispensary"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "limerick-caregiver-versus-store-records",
    "title": "Limerick: medical caregiver registrations and adult-use store records",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The guide described a single medical dispensary, inferred broad adult-use policy from the opt-in list, and repeated old nearby operator names.",
    "what_is_correct": "The dated state records show five active caregiver registrations with Limerick as retail town, no registered medical dispensary listed with Limerick as licensed city, and no adult-use Store license listed there. The Founding Farmers address comes from the operator; the town’s medical licensing ordinance is a separate source.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 medical caregiver export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Maine OCP November 30 medical establishments export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Founding Farmers contact page",
        "url": "https://ffmaine.com/contact"
      },
      {
        "label": "Town of Limerick ordinances",
        "url": "https://limerickme.org/ordinances"
      }
    ],
    "published_in": [
      {
        "name": "Limerick, Maine Cannabis Guide",
        "href": "/guides/limerick-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "denmark-ordinance-medical-scope",
    "title": "Denmark: adult-use ordinance does not bar lawful medical conduct",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The page treated the town’s retail marijuana ordinance as a ban on medical and adult-use retail alike and repeated an old Fryeburg storefront address.",
    "what_is_correct": "Section 3 expressly preserves lawful medical conduct. Separate November 30 state exports show no Store license or medical dispensary listed in Denmark and no caregiver using Denmark as a retail town. Nearby operator information is maintained in the linked town and operator guides.",
    "verified_via": [
      {
        "label": "Denmark retail marijuana ordinance, Section 3",
        "url": "https://denmarkmaine.org/uploads/ordinance_prohibiting_retail_marijuana_establishments_and_retail_marijuana_social_clubs-adopted_march_28_2017.pdf"
      },
      {
        "label": "Denmark ordinance index",
        "url": "https://denmarkmaine.org/documents"
      },
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP November 30 medical establishment export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 caregiver export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      }
    ],
    "published_in": [
      {
        "name": "Denmark, Maine Cannabis Guide",
        "href": "/guides/denmark-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "puffin-separate-program-records",
    "title": "Great Atlantic Puffin: two locations, separate state records",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The profile treated the two storefronts as sharing one operator record and phone number and included changing offers and overly narrow guidance for visiting medical patients.",
    "what_is_correct": "The November 30 state records identify a medical caregiver registration in Fryeburg and a distinct adult-use Store license in Bridgton. The operator lists different contact pages and phone numbers. Visiting patients should use Maine’s current list of recognized jurisdictions and identification rules.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP November 30 caregiver export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Fryeburg operator contact page",
        "url": "https://greatatlanticpuffinco.com/contact-us"
      },
      {
        "label": "Bridgton operator contact page",
        "url": "https://greatatlanticpuffincorec.com/contact-us"
      }
    ],
    "published_in": [
      {
        "name": "Great Atlantic Puffin Company in Fryeburg and Bridgton",
        "href": "/guides/great-atlantic-puffin-company"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "bridgton-operator-status-and-license-records",
    "title": "Bridgton: store license and medical caregiver records",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The guide used an unsourced combined dispensary count, named Canuvo as the current operator at 152 Portland Road, and repeated overbroad delivery and setback statements.",
    "what_is_correct": "The November 30 records list three active adult-use store licenses, including Coastal Roots at 152 Portland Road, and separate medical caregiver entries. State records do not confirm open storefronts. Local licensing, setbacks and delivery destinations require address-specific checks.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 adult-use establishments",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP November 30 medical establishments",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 medical caregivers",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Bridgton Town Clerk",
        "url": "https://bridgtonmaine.org/town-clerk/"
      },
      {
        "label": "Coastal Roots contact page",
        "url": "https://www.coastalroots.com/contact/"
      },
      {
        "label": "Maine adult-use local authorization statute",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Bridgton Cannabis Guide",
        "href": "/guides/bridgton-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "lakewood-medical-registration-types",
    "title": "Lakewood profile: different medical registration types",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The profile described both locations as dispensaries without distinguishing the state registration types and suggested readers check for adult-use access.",
    "what_is_correct": "Maine’s November 30 records list an active medical dispensary registration in Standish and an active medical caregiver registration with Madison as the retail town. The operator describes both locations as medical.",
    "verified_via": [
      {
        "label": "Maine OCP November 30 medical establishments",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      },
      {
        "label": "Maine OCP November 30 medical caregivers",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_as_of_30_Nov_2026_1.csv"
      },
      {
        "label": "Lakewood Madison location",
        "url": "https://lakewood-cannabis.com/madison-store/"
      }
    ],
    "published_in": [
      {
        "name": "Lakewood Cannabis in Standish and Madison",
        "href": "/guides/lakewood-cannabis"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "standish-retail-versus-cultivation",
    "title": "Standish guide: adult-use storefronts versus cultivation",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The broad opt-in label could be read as saying every adult-use activity was prohibited, while the medical record used a June export.",
    "what_is_correct": "Chapter 220 prohibits adult-use stores and the other categories it lists. Chapter 181 separately regulates qualifying cultivation, not retail sales. The November 30 exports list an active cultivation record and no adult-use Store licenses in Standish; DSP184 is listed separately as an active medical dispensary registration.",
    "verified_via": [
      {
        "label": "Standish Chapter 220: adult-use retail establishments",
        "url": "https://ecode360.com/32867669"
      },
      {
        "label": "Standish Chapter 181: adult-use cultivation",
        "url": "https://ecode360.com/50736412"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP: November 30 medical establishments",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_as_of_30_Nov_2026_0.csv"
      }
    ],
    "published_in": [
      {
        "name": "Standish Medical Cannabis Guide",
        "href": "/guides/standish-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "naples-licensed-city-and-nearby-records",
    "title": "Naples guide: in-town license records and nearby listings",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The title highlighted stores in other towns, while the page made a definitive claim about local operations and gave stale hours and drive times.",
    "what_is_correct": "The November 30 OCP export lists no adult-use Store license with Naples as the licensed city. That does not establish a local ban or current medical storefront count. The guide uses nearby town references and directs readers to current town and state records.",
    "verified_via": [
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Town of Naples planning and code",
        "url": "https://www.townofnaples.org/index.asp?SEC=2E88462C-9030-4B10-BD43-9D967AE005EA&Type=B_BASIC"
      },
      {
        "label": "Maine law: municipal authorization",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Naples, Maine Cannabis Guide",
        "href": "/guides/naples-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "eclipse-location-and-license-status",
    "title": "Eclipse guide: medical location and conditional adult-use record",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The page was ambiguous about Raymond adult-use service, repeated stale hours and unsupported ratings, and described storefront services as a medical procedure in structured data.",
    "what_is_correct": "Eclipse describes both locations as medical. The November 30 OCP export lists a conditional adult-use record with jurisdiction approval for the Mechanic Falls address, which is not active licensure. The guide keeps location and patient sources separate and removes the unsupported procedure description.",
    "verified_via": [
      {
        "label": "Eclipse: operator location descriptions",
        "url": "https://eclipsemaine.com/"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine law: adult-use license issuance",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html"
      }
    ],
    "published_in": [
      {
        "name": "Eclipse Cannabis in Raymond and Mechanic Falls",
        "href": "/guides/eclipse-cannabis-company"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "raymond-eclipse-medical-and-town-records",
    "title": "Raymond guide: Eclipse, state licenses and local authorization",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The guide described Eclipse’s Raymond location as recreational, asserted an unsupported number of stores and repeated unverified operating and market information.",
    "what_is_correct": "Eclipse describes the 1259 Roosevelt Trail location as medical. The state November 30 export lists no adult-use Store license with Raymond as the licensed city. A dated state export does not establish Raymond’s current local authorization; check the town’s adopted text.",
    "verified_via": [
      {
        "label": "Eclipse: operator location and program description",
        "url": "https://eclipsemaine.com/"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Town of Raymond",
        "url": "https://www.raymondmaine.org/"
      }
    ],
    "published_in": [
      {
        "name": "Raymond, Maine Cannabis Guide",
        "href": "/guides/raymond-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "casco-state-store-records-local-authorization",
    "title": "Casco guide: separate state license records from current operations",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The guide mixed local business details with unverified operating, marketing and investment claims, including presumed discounts and seasonal patterns.",
    "what_is_correct": "Maine’s November 30 export shows two distinct active Store license records with Casco as the licensed city. The dated list establishes neither current hours, medical storefronts nor local permit availability. Confirm local zoning and authorization with Casco Code Enforcement.",
    "verified_via": [
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Casco Code Enforcement",
        "url": "https://www.cascomaine.org/243/Code-Enforcement"
      },
      {
        "label": "Maine law: municipal authorization",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Casco, Maine Cannabis Guide",
        "href": "/guides/casco-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "windham-store-records-and-local-cap",
    "title": "Windham guide: state Store records and town licensing",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The page mixed a four-to-five storefront estimate with separate medical and adult-use categories and repeated unsupported ratings, costs and market forecasts.",
    "what_is_correct": "Windham’s ordinance limits adult-use store licenses to two. The November 30 state snapshot separately lists two distinct active Store licenses with Windham as the licensed city. Neither record establishes current application availability, open hours or a medical storefront total.",
    "verified_via": [
      {
        "label": "Windham Town Clerk: marijuana business license",
        "url": "https://www.windhammaine.us/677/Marijuana-Business-License"
      },
      {
        "label": "Windham Chapter 128, §128-7(B)",
        "url": "https://ecode360.com/37098232"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      }
    ],
    "published_in": [
      {
        "name": "Windham, Maine Cannabis Guide",
        "href": "/guides/windham-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "scarborough-storefront-and-facility-licensing",
    "title": "Scarborough guide: storefronts, local licensing and delivery",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The guide said adult-use cultivation could operate with only a state license, treated delivery as allowed at any address and gave unsupported fees, timelines and market forecasts.",
    "what_is_correct": "Chapter 1018 bars adult-use stores and new medical caregiver retail stores, distinguishes medical dispensaries and qualified older uses, and requires local licensing for covered facilities. Maine law separately governs limited delivery, not delivery to every address. The state’s November export had no Store licenses with Scarborough as the licensed city.",
    "verified_via": [
      {
        "label": "Scarborough Chapter 1018, as amended March 4, 2026",
        "url": "https://resources.finalsite.net/images/v1772735167/scarboroughmaineorg/kiqqcvoighezqy8ncpmt/1018-Cannabis-Establishment-Licensing-Ordinance.pdf"
      },
      {
        "label": "Scarborough adopted zoning ordinance",
        "url": "https://code.communityscale.io/scarborough-me/zoning/"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP: consumer delivery FAQ",
        "url": "https://www11.maine.gov/dafs/ocp/resources/faq"
      }
    ],
    "published_in": [
      {
        "name": "Scarborough, Maine Cannabis Guide",
        "href": "/guides/scarborough-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "westbrook-cultivation-medical-and-delivery-rules",
    "title": "Westbrook guide: adult-use establishments, medical conditions and delivery",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The guide suggested state cultivation and manufacturing licenses could bypass Westbrook’s adult-use prohibition, said medical dispensaries were categorically prohibited and overstated who could deliver and where.",
    "what_is_correct": "Westbrook’s Chapter 335 explicitly bars adult-use establishments including cultivation and manufacturing. The medical section has separate conditional-use requirements. State law separately governs eligible adult-use delivery to a private residence. No city approval, current operating storefront or investment outcome is implied.",
    "verified_via": [
      {
        "label": "Westbrook Codes in Effect",
        "url": "https://www.westbrookmaine.gov/285/Codes-in-Effect"
      },
      {
        "label": "Westbrook land-use code: adult-use establishments",
        "url": "https://ecode360.com/37729888"
      },
      {
        "label": "Westbrook land-use code: medical marijuana",
        "url": "https://ecode360.com/42348423"
      },
      {
        "label": "Maine OCP: adult-use delivery and consumer FAQ",
        "url": "https://www11.maine.gov/dafs/ocp/resources/faq"
      }
    ],
    "published_in": [
      {
        "name": "Westbrook, Maine Cannabis Guide",
        "href": "/guides/westbrook-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "greater-portland-sebago-market-and-licensing",
    "title": "Greater Portland and Sebago Lakes guide: local rules and evidence",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The regional hub misstated Gray’s adult-use store rules, used inconsistent store counts and historical dates, and presented unsupported fee, interview and traffic estimates.",
    "what_is_correct": "The hub now distinguishes local authorization from state licenses and current operations. Gray’s ordinance prohibits adult-use stores. The November 30 state export supports dated license counts for Portland and South Portland, not traffic or purchaser origins. Town-specific licensing details belong in the linked town guides and current public ordinances.",
    "verified_via": [
      {
        "label": "Town of Gray zoning: adult-use stores",
        "url": "https://www.graymaine.org/DocumentCenter/View/1124/Zoning-Ordinance-PDF#page=65"
      },
      {
        "label": "City of Portland: Chapter 35",
        "url": "https://content.civicplus.com/api/assets/me-portland/56a46e28-75c3-4d81-9882-91ef8844353a?cache=1800"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine law: municipal authorization",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Greater Portland and Sebago Lakes Cannabis Guide",
        "href": "/guides/greater-portland-sebago-lakes-cannabis-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "high-road-gray-medical-caregiver-records",
    "title": "High Road Gray: medical caregiver retail and current verification",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The page misidentified caregiver retail as a registered dispensary, repeated Gray’s incorrect adult-use opt-in claim and treated old ratings and hours as current.",
    "what_is_correct": "The FY25 town report and the November 30 state caregiver export support the medical caregiver retail classification. Gray’s zoning prohibits adult-use storefronts. High Road’s contact page is the source for its listed address and description as medical-only; its FAQ says it accepts visitors from recognized jurisdictions. Check current hours and documentation directly.",
    "verified_via": [
      {
        "label": "Town of Gray FY25 report: caregiver retail reviews",
        "url": "https://www.graymaine.org/DocumentCenter/View/1275#page=44"
      },
      {
        "label": "Town of Gray zoning: adult-use stores",
        "url": "https://www.graymaine.org/DocumentCenter/View/1124/Zoning-Ordinance-PDF#page=65"
      },
      {
        "label": "Maine OCP: medical caregiver export and registrant search",
        "url": "https://www11.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
      },
      {
        "label": "High Road: operator contact page",
        "url": "https://highroad207.com/contact/"
      }
    ],
    "published_in": [
      {
        "name": "High Road in Gray, Maine",
        "href": "/guides/high-road-gray"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "gray-adult-use-store-and-medical-zoning",
    "title": "Gray guide: adult-use stores and medical caregiver zoning",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The guide said Gray had opted into adult-use stores, guaranteed a current medical storefront count and inferred an investment opportunity.",
    "what_is_correct": "Gray’s published zoning ordinance prohibits adult-use stores in all zoning districts and treats medical caregiver retail stores as conditional uses in designated districts. The state’s November 30 adult-use export showed no active Store licenses with Gray as the licensed city. The town’s FY25 approval history is not proof of current storefront operations.",
    "verified_via": [
      {
        "label": "Town of Gray zoning: §402.7.20 adult-use retail",
        "url": "https://www.graymaine.org/DocumentCenter/View/1124/Zoning-Ordinance-PDF#page=65"
      },
      {
        "label": "Town of Gray zoning: §402.8.7 medical cannabis",
        "url": "https://www.graymaine.org/DocumentCenter/View/1124/Zoning-Ordinance-PDF#page=84"
      },
      {
        "label": "Town of Gray FY25 report: caregiver retail reviews",
        "url": "https://www.graymaine.org/DocumentCenter/View/1275#page=44"
      },
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      }
    ],
    "published_in": [
      {
        "name": "Gray, Maine Cannabis Guide",
        "href": "/guides/gray-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "fryeburg-licensed-location-and-retail-status",
    "title": "Fryeburg guide: license records and storefront claims",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The guide claimed a verified total of four open dispensaries, implied current business hours, and repeated an unsupported first-in-western-Maine claim and buyer-origin assumptions.",
    "what_is_correct": "The November 30 OCP adult-use export shows one distinct active Store license with Fryeburg as its licensed city. Contacts and conditional licenses do not establish open stores. Medical records are separate and do not establish a live storefront count.",
    "verified_via": [
      {
        "label": "Maine OCP: November 30 adult-use export",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      },
      {
        "label": "Maine OCP: medical applicant and registrant search",
        "url": "https://www11.maine.gov/dafs/ocp/open-data/medical-use/registrant-search"
      }
    ],
    "published_in": [
      {
        "name": "Fryeburg, Maine Cannabis Guide",
        "href": "/guides/fryeburg-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "first-adult-use-visit-id-and-limit",
    "title": "First Maine adult-use visit: ID and transaction rules",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The first-visit guide treated government-issued photo ID as the only acceptable form and described the one-transaction limit without the statutory exception.",
    "what_is_correct": "Section 504 allows valid government-issued photo ID or other photo ID accepted under OCP rules and exempts nonedible adult-use products with no THC from the transaction cap. The guide now separates checkout from personal possession and cites current state consumer and storage guidance.",
    "verified_via": [
      {
        "label": "Maine law: age and transaction rules for cannabis stores",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec504.html"
      },
      {
        "label": "Maine law: adult-use possession and consumption",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec1501.pdf"
      },
      {
        "label": "Maine Office of Cannabis Policy: consumer FAQ",
        "url": "https://www11.maine.gov/dafs/ocp/resources/faq"
      }
    ],
    "published_in": [
      {
        "name": "First-Time Maine Dispensary Buyer Guide",
        "href": "/guides/first-time-maine-dispensary-buyer"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "market-stats-new-hampshire-border-demand",
    "title": "Market Stats: New Hampshire law and what Maine sales measure",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The market overview and FAQ treated geographic sales patterns and transactions per resident as evidence of how much demand came from residents of other states, without customer-residence data, and did not clearly distinguish OCP’s 2024 combined county figure from our modeled 2025 shares.",
    "what_is_correct": "Maine’s Office of Cannabis Policy found a geographic association, not a measurement of where buyers live. State and county totals record where sales occurred. OCP’s 59% combined share was for 2024; the table’s 2025 county figures are modeled. The new legislative outlook distinguishes the failed 2026 New Hampshire bill, 2027 drafting requests and a hypothetical future retail market.",
    "verified_via": [
      {
        "label": "Maine OCP: October 2025 market presentation, county comparison",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/10.9.25%20Cannabis%20Conversation%20Presentation.pdf#page=27"
      },
      {
        "label": "Maine OCP: October 2025 market presentation, 2024 county share",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/10.9.25%20Cannabis%20Conversation%20Presentation.pdf#page=24"
      },
      {
        "label": "New Hampshire General Court: HB 186 docket",
        "url": "https://gc.nh.gov/bill_status/billinfo.aspx?id=175&inflect=2"
      },
      {
        "label": "New Hampshire General Court: 2027 public drafting requests",
        "url": "https://gc.nh.gov/lsr_search/LSR_Results.aspx"
      }
    ],
    "published_in": [
      {
        "name": "Maine Cannabis Market Stats",
        "href": "/market-stats#new-hampshire-outlook"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-cannabis-business-faq-worker-cards-and-taxes",
    "title": "Maine cannabis business FAQ: worker cards, taxes and compliance",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The FAQ said all adult-use workers needed background checks, generalized medical cannabis tax and federal §280E treatment, and gave unsupported operating and local market claims.",
    "what_is_correct": "Maine law distinguishes principals from employees, contractors and support staff for IIC background checks. Prepared food containing medical cannabis has a separate sales-tax rate; the federal Schedule III rule is limited to qualifying medical marijuana. The FAQ now links to the applicable rules and focused guides rather than repeating unsupported thresholds or forecasts.",
    "verified_via": [
      {
        "label": "Maine law: adult-use individual identification cards",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec106.html"
      },
      {
        "label": "Maine Revenue Services: current sales tax rates",
        "url": "https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"
      },
      {
        "label": "Federal Register: April 28, 2026 final rule",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm"
      },
      {
        "label": "OCP adult-use rules",
        "url": "https://www11.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
      }
    ],
    "published_in": [
      {
        "name": "Maine Cannabis Business FAQ",
        "href": "/guides/faq"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "edible-label-math-not-dosing",
    "title": "Edible labels: product limits and arithmetic are not dosing advice",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The article recommended starting and escalating amounts, promised a precise amount when splitting edibles, and described adult poisoning as not life-threatening while suggesting CBD as a response.",
    "what_is_correct": "Adult-use product limits are not a recommendation for an individual. Package-label arithmetic is not a measurement of a cut piece. Edible effects can be delayed and poisoning can require professional help. Use Poison Control or 911 as appropriate.",
    "verified_via": [
      {
        "label": "Maine statute: adult-use edible product limits",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec703.pdf#page=1"
      },
      {
        "label": "CDC: cannabis and poisoning",
        "url": "https://www.cdc.gov/cannabis/health-effects/poisoning.html"
      },
      {
        "label": "Poison Control: emergency guidance",
        "url": "https://www.poison.org/first-aid-for-poisonings"
      }
    ],
    "published_in": [
      {
        "name": "How to read a cannabis edible label",
        "href": "/guides/cannabis-edible-dose-calculator-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-budtender-career-claims",
    "title": "Maine budtender careers: application checks, pay and hiring claims",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The article presented a state criminal-history check as a requirement for employees and claimed statewide pay bands and hiring patterns without adequate evidence.",
    "what_is_correct": "Section 106 distinguishes principals from employees, contractors and support staff; the latter are not required to submit to a §204 check before card issuance. Applicants should confirm the pay and duties for a real opening rather than relying on statewide figures not established here.",
    "verified_via": [
      {
        "label": "Maine law: adult-use identification cards",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec106.html"
      },
      {
        "label": "Maine OCP: adult-use licensee search",
        "url": "https://www11.maine.gov/dafs/ocp/open-data/adult-use/licensee-search"
      },
      {
        "label": "Maine JobLink: job-seeker search",
        "url": "https://joblink.maine.gov/job_seeker"
      }
    ],
    "published_in": [
      {
        "name": "Getting a budtender job in Maine",
        "href": "/blog/maine-cannabis-budtender-careers"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-dispensary-employment-iic-checks",
    "title": "Maine dispensary work: employment IIC versus principal checks",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide told adult-use employment applicants to complete the principal fingerprint or criminal-history check, and did not adequately distinguish the credentials issued for medical roles.",
    "what_is_correct": "Title 28-B §106 exempts contractors, employees and other support staff from a §204 criminal-history check before IIC issuance; principals follow the separate rules. The age and application conditions for an adult-use employment IIC remain. Covered medical roles use a registry identification card under Title 22.",
    "verified_via": [
      {
        "label": "Maine law: adult-use individual identification cards",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec106.html"
      },
      {
        "label": "Maine OCP: individual identification card application instructions",
        "url": "https://www11.maine.gov/dafs/ocp/adult-use/application-process/iic-instructions"
      },
      {
        "label": "Maine law: medical cannabis registry identification cards",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2425-A.html"
      }
    ],
    "published_in": [
      {
        "name": "How to work at a Maine dispensary",
        "href": "/guides/how-to-work-at-a-maine-dispensary"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "terpene-effects-claims-evidence",
    "title": "Cannabis terpene effects: what the human evidence does and does not show",
    "severity": "material",
    "category": "compliance",
    "what_was_wrong": "The guide used lab, animal and limited human results to rank terpene effects and make claims about products available to Maine consumers.",
    "what_is_correct": "A product’s terpene measurements do not establish individual effects or a medical benefit. The small 2024 d-limonene study found a narrow short-term result for specified exposures, not a treatment for anxiety or an effects forecast for a retail product.",
    "verified_via": [
      {
        "label": "Spindle et al., 2024, controlled human study (author-hosted paper)",
        "url": "https://ethanrusso.org/wp-content/uploads/2024/03/Spindle-Zamarripa-Russo-Vaporized-D-limonene-selectively-mitigates-the-acute-anxiogenic-effects-of-delta-9-tetrahydrocannabinol-in-health-adults-who-intermittently-us.pdf#page=1"
      },
      {
        "label": "CDC: cannabis and mental health",
        "url": "https://www.cdc.gov/cannabis/health-effects/mental-health.html"
      }
    ],
    "published_in": [
      {
        "name": "Do cannabis terpenes predict effects?",
        "href": "/guides/cannabis-terpenes-effects-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "coa-batch-report-results",
    "title": "Maine cannabis lab reports: identifiers, status and reporting limits",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide promised universal QR and on-request public report access, suggested a generic potency tolerance, and treated a pass as a broad indication of safety.",
    "what_is_correct": "Read the report for the relevant sample and batch, distinguish reporting and detection limits, and confirm the applicable testing and final status. The lab provides the COA to the requester and OCP. A specific analysis does not guarantee every package is safe or predict individual effects.",
    "verified_via": [
      {
        "label": "OCP: final Chapter 5, testing facilities and COA rules",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%205%20Final%20Effective%2012.07.26.pdf"
      },
      {
        "label": "OCP: final Chapter 40, adult-use testing",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2040%20Final%20Effective%2012.07.26.pdf"
      },
      {
        "label": "Maine law: adult-use labeling",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec701.html"
      }
    ],
    "published_in": [
      {
        "name": "How to read a cannabis test report",
        "href": "/guides/cannabis-coa-maine-how-to-read"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "topical-labels-absorption-and-claims",
    "title": "Cannabis topicals: route, absorption and unsupported effects claims",
    "severity": "material",
    "category": "compliance",
    "what_was_wrong": "The guide made broad claims about relief, onset and drug testing based on product format, and did not distinguish applicability of the adult-use transaction limit exception.",
    "what_is_correct": "Topical application and transdermal delivery are distinct. A format or label cannot establish a medical benefit, reliable timing or a drug-test result. Maine's exception in §504(2)(B) applies to nonedible adult-use products without THC, not every topical.",
    "verified_via": [
      {
        "label": "FDA: definitions of routes of administration",
        "url": "https://www.fda.gov/drugs/data-standards-manual-monographs/route-administration"
      },
      {
        "label": "Maine statute: adult-use retail sale provisions",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec504.html"
      },
      {
        "label": "Maine statute: adult-use labeling and packaging",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec701.html"
      }
    ],
    "published_in": [
      {
        "name": "How to read a cannabis topical label",
        "href": "/guides/cannabis-topicals-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-tincture-labels-and-timing",
    "title": "Maine cannabis tinctures: label units, packaging and timing claims",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The guide treated edible limits as universal tincture rules, asserted fixed onset and duration, and recommended self-dosing steps and a timed increase.",
    "what_is_correct": "Maine's adult-use label and multi-serving liquid packaging requirements are in §701 and depend on the product. Volume, mass of concentrate and THC content are different. Timing varies; the guide no longer offers an intake or escalation regimen.",
    "verified_via": [
      {
        "label": "Maine law: adult-use labeling and packaging",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec701.html"
      },
      {
        "label": "Maine CDC: cannabis and duration of effects",
        "url": "https://www5.maine.gov/dhhs/mecdc/healthy-living/substance-use-and-behavioral-health/substance-use/cannabis"
      },
      {
        "label": "CDC: cannabis and poisoning",
        "url": "https://www.cdc.gov/cannabis/health-effects/poisoning.html"
      }
    ],
    "published_in": [
      {
        "name": "How to read a cannabis tincture label",
        "href": "/guides/cannabis-tinctures-sublingual-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "cannabis-anxiety-self-dosing",
    "title": "Cannabis and anxiety: evidence limits and removal of self-dosing protocol",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The guide presented a 14-day THC escalation schedule for anxiety and applied limited CBD studies to retail products. It described specific amounts and products as appropriate for readers without a clinical assessment.",
    "what_is_correct": "Limited studies of specific preparations are not evidence for a retail self-treatment regimen. Cannabis can cause anxiety and paranoia. Maine certification is not treatment approval. Readers with symptoms should discuss options with a qualified clinician.",
    "verified_via": [
      {
        "label": "NIH NCCIH: cannabinoid research and anxiety",
        "url": "https://www.nccih.nih.gov/health/cannabis-marijuana-and-cannabinoids-what-you-need-to-know"
      },
      {
        "label": "CDC: cannabis and mental health",
        "url": "https://www.cdc.gov/cannabis/health-effects/mental-health.html"
      },
      {
        "label": "NIMH: anxiety disorders and treatment",
        "url": "https://www.nimh.nih.gov/health/topics/anxiety-disorders"
      },
      {
        "label": "FDA: approved cannabis-related products",
        "url": "https://www.fda.gov/news-events/public-health-focus/fda-and-cannabis-research-and-drug-approval-process"
      }
    ],
    "published_in": [
      {
        "name": "Cannabis and anxiety: what we know",
        "href": "/guides/cannabis-microdosing-anxiety-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "cannabis-waste-lab-rule-scope",
    "title": "Cannabis waste: separate requirements for certified testing laboratories",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The operating guide described Chapter 30 and sample-collector rules without distinguishing the additional Chapter 5 disposal requirements for certified testing facilities, and pointed to archived sector guidance.",
    "what_is_correct": "Chapter 5 §8 sets laboratory disposal SOP, on-site quarantine, documentation and batch tracking requirements. Sample collectors return waste samples to the originating licensee. DEP's sector guidance is a reference, not a substitute for checking current waste requirements.",
    "verified_via": [
      {
        "label": "OCP: final Chapter 5, laboratory waste disposal",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%205%20Final%20Effective%2012.07.26.pdf#page=77"
      },
      {
        "label": "OCP: Chapter 30, waste management",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf"
      },
      {
        "label": "DEP: environmental guidance for the cannabis sector",
        "url": "https://www11.maine.gov/dep/sustainability/compost/depcannabiswaste.pdf"
      }
    ],
    "published_in": [
      {
        "name": "Maine cannabis waste management",
        "href": "/guides/maine-cannabis-waste-management"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "delivery-business-plan-and-destinations",
    "title": "Maine delivery businesses: facility-plan approval and safe zones",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide treated approval to add or stop delivery as uncertain, omitted safe-zone restrictions for hotel and business destinations, and asserted a categorical local permit exception without citing a controlling provision.",
    "what_is_correct": "Starting or stopping delivery is a material facility-plan change that needs OCP approval under Chapter 30 §1(4)(D). The rule excludes destinations in municipal safe zones and requires written hotel or business consent. §504(9) bars municipalities from prohibiting the delivery it authorizes; local authorization for the business premises is separate.",
    "verified_via": [
      {
        "label": "OCP: Chapter 30 compliance rules",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf"
      },
      {
        "label": "Maine statute: limited adult-use delivery",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec504.html"
      }
    ],
    "published_in": [
      {
        "name": "Maine cannabis delivery business guide",
        "href": "/blog/maine-cannabis-delivery-business-guide-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "adult-use-delivery-safe-zones",
    "title": "Maine adult-use delivery: safe zones and the separate medical program",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The destination table did not apply the safe-zone condition to hotels and other businesses, and the guide made a categorical claim about local delivery permits without citing an applicable provision.",
    "what_is_correct": "Chapter 30 §1(8)(F) limits adult-use store deliveries to private residences, hotels and other businesses outside municipal safe zones. Hotels and other businesses also require express written consent on the OCP form. Title 28-B §504(9) bars municipalities from prohibiting delivery authorized by that subsection. Medical caregiver delivery follows separate Title 22 authority.",
    "verified_via": [
      {
        "label": "Maine law: adult-use limited delivery",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec504.html"
      },
      {
        "label": "OCP: Chapter 30 compliance rule",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf"
      },
      {
        "label": "Maine law: medical caregiver conduct",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      }
    ],
    "published_in": [
      {
        "name": "Maine cannabis delivery laws",
        "href": "/guides/maine-cannabis-delivery-rules"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-rso-medical-and-safety-claims",
    "title": "Rick Simpson oil: treatment claims, strength and accidental exposure",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The article gave numerical and visual dosing instructions, applied evidence from other cannabis products to RSO, and described appearance as evidence of strength or authenticity.",
    "what_is_correct": "RSO is not an FDA-approved cancer treatment. Evidence or approval for specific cannabinoid medicines is not interchangeable with a concentrated oil. Visual cues cannot establish strength or safety. The revised guide points readers to clinicians, reliable label information and Poison Control.",
    "verified_via": [
      {
        "label": "National Cancer Institute: cannabis and cannabinoids patient summary",
        "url": "https://www.cancer.gov/about-cancer/treatment/cam/patient/cannabis-pdq"
      },
      {
        "label": "FDA: cannabis research and approved drug products",
        "url": "https://www.fda.gov/news-events/public-health-focus/fda-and-cannabis-research-and-drug-approval-process"
      },
      {
        "label": "Maine CDC: cannabis and safe storage",
        "url": "https://www5.maine.gov/dhhs/mecdc/healthy-living/substance-use-and-behavioral-health/substance-use/cannabis"
      },
      {
        "label": "Poison Control: first aid for poisonings",
        "url": "https://www.poison.org/first-aid-for-poisonings"
      }
    ],
    "published_in": [
      {
        "name": "Rick Simpson oil: what to know",
        "href": "/blog/maine-rso-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "cannabis-menu-effect-claims",
    "title": "Cannabis effect labels: terpene percentages are not an effects forecast",
    "severity": "material",
    "category": "compliance",
    "what_was_wrong": "The article recommended specific terpene profiles and numerical thresholds to achieve effects or address symptoms, and promised access to full lab reports. The evidence did not support those recommendations.",
    "what_is_correct": "A lab report describes measurements in a sample, not the response of a person using the product. Routine product information, warnings, and applicable tests are different from a marketing claim or medical recommendation.",
    "verified_via": [
      {
        "label": "Smith et al.: measured commercial cannabis profiles and label categories",
        "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0267498"
      },
      {
        "label": "Maine CDC: cannabis effects and safety",
        "url": "https://www5.maine.gov/dhhs/mecdc/healthy-living/substance-use-and-behavioral-health/substance-use/cannabis"
      },
      {
        "label": "CDC: factors that affect cannabis-related risks",
        "url": "https://www.cdc.gov/cannabis/about/index.html"
      }
    ],
    "published_in": [
      {
        "name": "What cannabis effect labels can’t tell you",
        "href": "/blog/buying-cannabis-by-effect-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "terpene-labels-chemistry-and-effects",
    "title": "Cannabis terpene explainer: chemical categories do not predict effects",
    "severity": "material",
    "category": "compliance",
    "what_was_wrong": "The explainer overstated the sample count of a U.S. chemistry study and gave unsupported terpene-specific effects, rankings and claims about universal access to lab reports.",
    "what_is_correct": "Smith et al. studied 89,923 samples across six states, with usable terpene results for 42,843. Retail labels did not closely align with chemistry in that dataset, which did not measure individual effects. Maine's optional terpene report is not a measure of safety, quality or likely effects.",
    "verified_via": [
      {
        "label": "Smith et al. (2022): observed commercial cannabis chemistry",
        "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0267498"
      },
      {
        "label": "OCP: current adult-use testing rules",
        "url": "https://www11.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
      }
    ],
    "published_in": [
      {
        "name": "Cannabis terpenes, explained",
        "href": "/blog/cannabis-terpenes-explained-maine-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-coa-testing-rules-effective",
    "title": "Maine lab report guide: current testing rules and what a COA can show",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide called Chapters 5 and 40 proposed after they took effect, promised retail access to full COAs without identifying an applicable rule, and presented arbitrary terpene quality cutoffs.",
    "what_is_correct": "Chapters 5 and 40 took effect Dec. 7, 2026. Chapter 5 §6(5) directs the lab to provide the report to the requester and OCP. OCP's public tables are aggregate, and optional terpene results are not a quality, safety or effects rating.",
    "verified_via": [
      {
        "label": "OCP: adult-use program rules and effective dates",
        "url": "https://www11.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
      },
      {
        "label": "OCP: adult-use testing data and reporting",
        "url": "https://www11.maine.gov/dafs/ocp/open-data/adult-use/testing-data"
      }
    ],
    "published_in": [
      {
        "name": "How to read a Maine cannabis lab report",
        "href": "/blog/how-to-read-maine-cannabis-coa-terpenes-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "terpene-drying-study-measurement",
    "title": "Terpene research: the one-week comparison measured total volatile oil",
    "severity": "material",
    "category": "compliance",
    "what_was_wrong": "The article used the one-week result as a monoterpene loss rate in finished cannabis and presented unsupported numerical storage and curing claims.",
    "what_is_correct": "Ross and ElSohly compared total steam-distilled volatile oil yield from fresh and air-dried samples. The one-week comparison is not a weekly rate for storing finished flower. Later experiments used different conditions and endpoints; they do not establish a universal method or label guarantee.",
    "verified_via": [
      {
        "label": "Ross and ElSohly, 1996: fresh and air-dried cannabis samples",
        "url": "https://diverdi.colostate.edu/C442/references/analysis/GC/j_nat_prod_1996_v59_p49.pdf#page=1"
      },
      {
        "label": "Milay et al., 2020: postharvest storage experiment",
        "url": "https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2020.583605/full"
      }
    ],
    "published_in": [
      {
        "name": "What drying and storage studies tell us about terpenes",
        "href": "/blog/terpene-preservation-drying-curing-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "medical-caregiver-outdoor-only-guidance",
    "title": "Outdoor-only medical caregiver option: fees, season and registration",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The guide overstated top-tier fees, treated the limit as annual production rather than a registration limit, and described unsupported Metrc and site requirements. It did not reflect the August OCP clarifications.",
    "what_is_correct": "OCP lists $1,200 for the top outdoor-only plant-count tier and $1,500 for canopy. The March–December window applies; OCP separately addresses temporary immature-plant and seedling treatment for January and February 2027. Check the statutory site rules and current OCP change instructions. Medical cannabis is not subject to statewide inventory tracking.",
    "verified_via": [
      {
        "label": "Maine law: registered caregiver cultivation",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "OCP: July registration and fee guidance",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Outdoor%20Cultivation%20Registration%20%26%20Licensing%20Requirements%20July%202026.pdf#page=1"
      },
      {
        "label": "OCP: August 27 outdoor-only guidance",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Caregiver%20Outdoor%20Only%20Cultivation%20Guidance%208.27.26.pdf#page=1"
      }
    ],
    "published_in": [
      {
        "name": "Maine’s outdoor-only caregiver rules",
        "href": "/guides/maine-cannabis-sun-grown-caregiver-150-plants"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "medical-caregiver-event-rules",
    "title": "Medical caregiver events: what changed and what did not",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The guide still treated the July 2026 change as pending. It asserted requirements for Metrc manifests, described municipal safe zones as consumption areas, and said adult-use stores could not sell off premises at permitted events.",
    "what_is_correct": "The medical event provision took effect July 29, 2026. OCP says medical trip-ticket and other existing requirements continue without a new OCP permit for the authorized medical off-premises sales; this is not public-consumption authority. Adult-use stores have a separate specified-event permit under Title 28-B §504-A.",
    "verified_via": [
      {
        "label": "Maine law: medical caregiver conduct",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "OCP: September 2026 guidance for municipalities",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Recently%20Enacted%20Legislation%20Guidance%20for%20Municipalities%20September%202026.pdf#page=1"
      },
      {
        "label": "Maine law: adult-use specified-event sales",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec504-A.html"
      }
    ],
    "published_in": [
      {
        "name": "Maine medical cannabis at trade shows",
        "href": "/guides/maine-cannabis-caregiver-trade-show-sales"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "maine-caregiver-eligibility-and-registration",
    "title": "Maine caregiver guide: patient designation, registration and outdoor-only rules",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The guide told patients to register with a particular caregiver and applicants that Maine residency was required, presented an outdated background-check interval, and omitted the outdoor-only registration pathway.",
    "what_is_correct": "Qualifying patients generally do not need to designate a caregiver to obtain harvested cannabis. Specific designations and registration exemptions are separate. OCP says it stopped enforcing caregiver residency and its current application instructions use a 24-month medical-program background-check lookback. The separate outdoor-only option took effect July 29, 2026.",
    "verified_via": [
      {
        "label": "Maine law: authorized medical cannabis conduct",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "OCP: caregiver application instructions",
        "url": "https://www1.maine.gov/dafs/ocp/medical-use/applications-forms/caregiver-instructions"
      },
      {
        "label": "OCP: outdoor-only registration guidance",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Outdoor%20Cultivation%20Registration%20%26%20Licensing%20Requirements%20July%202026.pdf#page=1"
      },
      {
        "label": "OCP: caregiver and medical dispensary residency enforcement",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/OCP%20Letter%20Residency%20Requirements%20for%20Registered%20Dispensaries%20%26%20Caregivers.pdf#page=1"
      }
    ],
    "published_in": [
      {
        "name": "Maine medical cannabis caregiver guide",
        "href": "/guides/maine-cannabis-caregiver-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "medical-patient-grow-caregiver-scope",
    "title": "Medical home grow: who shares the patient plant allowance",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide applied the patient’s shared limit to any caregiver and presented the general registered-caregiver limits without noting the later outdoor-only provision.",
    "what_is_correct": "The shared 6-mature and 12-immature limit in §2423-A(1)(B) expressly covers the patient and a designated caregiver operating under the subsection 3(C) exemption. Registered-caregiver rules, including the outdoor-only provision, are separate from the patient’s home-grow allowance.",
    "verified_via": [
      {
        "label": "Maine law: patient and caregiver authorized conduct",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "Maine law: medical cannabis definitions",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2421-A.html"
      }
    ],
    "published_in": [
      {
        "name": "Can Maine Medical Cannabis Patients Grow Their Own?",
        "href": "/blog/maine-medical-cannabis-patient-grow-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "municipal-county-snapshot-scope",
    "title": "County cannabis list: adult-use authorization is not local store approval",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The county article described recorded authorization as current, used county counts to characterize permissiveness, and did not consistently distinguish adult-use authorization from the ability to open a specific dispensary.",
    "what_is_correct": "The article now labels the July OCP data as a snapshot, derives the figures and ranking from the same municipal records as the tracker, and directs readers to separate resources for town lookup, existing stores, and operator approvals. The underlying datasets were not refreshed.",
    "verified_via": [
      {
        "label": "Maine OCP: municipal opt-in data",
        "url": "https://www1.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities"
      },
      {
        "label": "Maine law: adult-use local authorization",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Which Towns Allow Dispensaries in Maine?",
        "href": "/blog/which-towns-allow-dispensaries-in-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "recall-guide-final-december-testing-rules",
    "title": "Recall response: final December testing rules and incident-specific directions",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The response guide directed readers to an earlier proposal and did not identify the operative December testing rules or distinguish the failed-batch response from potency verification.",
    "what_is_correct": "Final Chapters 5 and 40 took effect December 7, 2026. Chapter 40 separates the failed-batch response from a request to verify potency. The guide now directs readers to the final rules and separates an administrative hold or adult-use recall from a medical patient advisory.",
    "verified_via": [
      {
        "label": "Maine OCP: current adult-use rules",
        "url": "https://www11.maine.gov/dafs/ocp/adult-use/rules-statutes/rules"
      },
      {
        "label": "Maine OCP: final Chapter 40 testing rule",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2040%20Final%20Effective%2012.07.26.pdf"
      },
      {
        "label": "Maine OCP: recalls and advisories",
        "url": "https://www1.maine.gov/dafs/ocp/resources/recalls"
      }
    ],
    "published_in": [
      {
        "name": "Maine Cannabis Product Recall & Failed-Test Response Guide",
        "href": "/guides/maine-cannabis-product-recall-response"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "medical-delivery-handoff-and-id",
    "title": "Medical delivery: caregiver handoff locations and visiting patient ID",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The delivery checklist mentioned safe zones without explaining the caregiver handoff location rule and did not clearly say visiting patients’ medical credentials and photo ID must come from the same approved jurisdiction.",
    "what_is_correct": "The guide now explains the location rules for caregiver delivery under §2423-A(2)(O), including lease or rental terms and public-space restrictions. Visiting patients must present a valid medical credential and photo ID or driver’s license from the same approved jurisdiction.",
    "verified_via": [
      {
        "label": "Maine law: caregiver authorized conduct",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "Maine law: visiting qualifying patients",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-D.html"
      },
      {
        "label": "Maine OCP: visiting patient guidance",
        "url": "https://www11.maine.gov/dafs/ocp/medical-use/visiting-patients"
      }
    ],
    "published_in": [
      {
        "name": "Maine Medical Marijuana Patient Delivery Services in 2026",
        "href": "/blog/maine-medical-patient-delivery-services-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "medical-pesticide-advisory-scope",
    "title": "January medical pesticide advisory: scope, source, and bill status",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The article presented a dated advisory as breaking news and included unsupported claims about current product status, an Ellsworth licensing vote, and a company response. It also gave the wrong end date and disposition for LD 1847.",
    "what_is_correct": "The January 22 notice covered five strains of medical cannabis concentrate sold by MarijuanaVille. Maine OCP issued a patient advisory, not a recall, and reported that the company agreed to remove the contaminated products voluntarily. The Legislature records LD 1847 as having died on adjournment on April 29, 2026.",
    "verified_via": [
      {
        "label": "Maine OCP: January 22 patient advisory",
        "url": "https://www11.maine.gov/dafs/ocp/recalls/marijuanaville-1-2026"
      },
      {
        "label": "Maine OCP: January advisory announcement",
        "url": "https://www11.maine.gov/dafs/ocp/news-events/news/maine-office-cannabis-policy-issues-medical-cannabis-patient-advisory-cannabis"
      },
      {
        "label": "Maine Legislature: official LD 1847 status",
        "url": "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1847&snum=132"
      }
    ],
    "published_in": [
      {
        "name": "Maine’s January 2026 medical cannabis advisory",
        "href": "/blog/maine-medical-cannabis-pesticide-advisory-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "purchase-guide-same-day-store-limit",
    "title": "Maine purchase limits: the same-day store rule and medical limits",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The purchase guide described the adult-use store limit only as per-transaction, gave a generic product-equivalency explanation, and did not state medical dispensing limits.",
    "what_is_correct": "Maine’s adult-use law caps each transaction; Chapter 30 also limits what a store may knowingly sell to one person within one day, including applicable samples, and counts concentrate in edibles and inhalants. Medical dispensing has separate transaction and visiting-patient rules.",
    "verified_via": [
      {
        "label": "Maine OCP: Adult-use Chapter 30 Sales Limits",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf#page=36"
      },
      {
        "label": "Maine law: adult-use store restrictions",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec504.html"
      },
      {
        "label": "Maine law: medical caregiver dispensing",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "Maine law: medical dispensary limits",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2428.html"
      }
    ],
    "published_in": [
      {
        "name": "How Much Weed Can You Buy in Maine?",
        "href": "/blog/how-much-weed-can-you-buy-in-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "portland-operator-site-and-license-checklist",
    "title": "Portland, Maine operator guide: verify site, approvals, and fees",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The separate operator guide misstated the city’s licensing authority, retail hours, and school setback framework, and presented unsupported local fees, approval timelines, store counts, rents and market estimates.",
    "what_is_correct": "Use the city’s Chapter 35 and the Maine adult-use licensing sequence. Verify the exact use and address before leasing, confirm fees by license type, and distinguish a license record from a storefront’s operation. The city’s published retail window is 7 a.m. to 10 p.m.",
    "verified_via": [
      {
        "label": "City of Portland, Maine: Chapter 35, Marijuana Businesses",
        "url": "https://content.civicplus.com/api/assets/me-portland/56a46e28-75c3-4d81-9882-91ef8844353a?cache=1800"
      },
      {
        "label": "Maine law: application and issuance of state license",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html"
      },
      {
        "label": "Maine law: formal local authorization",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Portland, Maine Cannabis: Operator’s Guide",
        "href": "/guides/portland-maine-cannabis"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "portland-reader-guide-hours-and-store-data",
    "title": "Portland, Maine reader guide: retail hours and license counts",
    "severity": "material",
    "category": "city-guide",
    "what_was_wrong": "The reader guide presented an unsupported count of open dispensaries as current, misstated the city retail hours, and mixed buyer information with unsupported business fees, rents, and market claims.",
    "what_is_correct": "The published Portland, Maine Chapter 35 sets a 7 a.m. to 10 p.m. public retail window; individual hours vary. Maine’s November 30 adult-use roster has 27 distinct active Store licenses at Portland, Maine addresses, not 27 verified open shops. Medical records are separate.",
    "verified_via": [
      {
        "label": "City of Portland, Maine: Chapter 35, Marijuana Businesses",
        "url": "https://content.civicplus.com/api/assets/me-portland/56a46e28-75c3-4d81-9882-91ef8844353a?cache=1800"
      },
      {
        "label": "Maine Office of Cannabis Policy: November 30, 2026 adult-use roster (CSV)",
        "url": "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_30_Nov_2026.csv"
      }
    ],
    "published_in": [
      {
        "name": "Where to Buy Cannabis in Portland, Maine",
        "href": "/guides/portland-dispensary-guide"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "portland-maine-ordinance-and-licensing",
    "title": "Portland, Maine cannabis rules: municipal code and licensing sequence",
    "severity": "critical",
    "category": "city-guide",
    "what_was_wrong": "The Portland operator guide cited the wrong city chapter for business licensing, reversed formal local and state adult-use approval steps, and gave incorrect retail hours and unsupported setback, fee, market, and enforcement claims.",
    "what_is_correct": "Portland, Maine’s published Chapter 35 governs the city business license; its retail-store and dispensary window is 7 a.m. to 10 p.m. In the state adult-use process, formal local authorization follows the conditional license and precedes the active state license. Check the address, fee schedule, and license type with the issuing authority.",
    "verified_via": [
      {
        "label": "City of Portland, Maine: Chapter 35, Marijuana Businesses",
        "url": "https://content.civicplus.com/api/assets/me-portland/56a46e28-75c3-4d81-9882-91ef8844353a?cache=1800"
      },
      {
        "label": "Maine law: adult-use application and license issuance",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html"
      },
      {
        "label": "Maine law: municipal authorization and school setback",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Portland Maine Cannabis Rules",
        "href": "/blog/portland-maine-cannabis-rules-2026"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "legality-consumer-and-patient-paths",
    "title": "Maine legality guide: separate adult-use, medical, and local rules",
    "severity": "material",
    "category": "regulation",
    "what_was_wrong": "The guide presented older store and opt-in counts as current and described medical home cultivation as having higher limits without distinguishing a patient’s personal plants from caregiver rules.",
    "what_is_correct": "The guide distinguishes local authorization, active licensure, and actual store operation; directs readers to regulator records; and links the separate medical and adult-use requirements. Buying, travel and medical certification are now distinct sections.",
    "verified_via": [
      {
        "label": "Maine law: adult-use home cultivation",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec1502.html"
      },
      {
        "label": "Maine law: medical program activities",
        "url": "https://legislature.maine.gov/statutes/22/title22sec2423-A.html"
      },
      {
        "label": "Maine law: municipal authorization",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec402.html"
      },
      {
        "label": "Maine Office of Cannabis Policy: adult-use data",
        "url": "https://www11.maine.gov/dafs/ocp/open-data/adult-use"
      }
    ],
    "published_in": [
      {
        "name": "Is Weed Legal in Maine?",
        "href": "/blog/is-weed-legal-in-maine"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "banking-fincen-december-2026",
    "title": "Banking guide: distinguish new FinCEN guidance from account eligibility",
    "severity": "critical",
    "category": "compliance",
    "what_was_wrong": "The banking guide described marijuana as uniformly Schedule I, published unverified institution, fee and timing claims, and suggested that setting aside cash reserves reduces taxable income.",
    "what_is_correct": "The guide now distinguishes the limited federal medical rescheduling, the December 10 FinCEN guidance and separate enforcement statement, and each institution’s account decision. Unsupported provider, price and tax assertions were removed.",
    "verified_via": [
      {
        "label": "FinCEN: December 10 guidance and enforcement policy",
        "url": "https://www.fincen.gov/news/news-releases/fincen-issues-guidance-statement-enforcement-policy-concerning-bsa-obligations-financial-institutions-serving-marijuana-related-businesses"
      },
      {
        "label": "Federal Register: April 2026 rule",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm"
      },
      {
        "label": "U.S. Code: Section 280E",
        "url": "https://uscode.house.gov/us/usc/t26/s280E/"
      }
    ],
    "published_in": [
      {
        "name": "Cannabis Banking in Maine",
        "href": "/guides/maine-cannabis-banking-solutions#fincen-guidance"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "slug": "contact-operator-faq-and-reporting",
    "title": "Contact page: correct operator FAQs and contact expectations",
    "severity": "critical",
    "category": "regulation",
    "what_was_wrong": "The Contact page presented unsupported opening timelines, budgets and tax rates, gave a categorical banking answer, and made deadline, vendor-vetting and data-handling promises that the page did not substantiate.",
    "what_is_correct": "The page now separates the conditional state decision from local and active licensing, directs readers to current official banking, delivery and tax information, and explains how to report errors without making guarantees. Form routing and the Privacy Policy were not changed.",
    "verified_via": [
      {
        "label": "Maine law: application process",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec205.html"
      },
      {
        "label": "Maine law: state application and license fees",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec207.html"
      },
      {
        "label": "FinCEN: December 10, 2026 guidance",
        "url": "https://www.fincen.gov/news/news-releases/fincen-issues-guidance-statement-enforcement-policy-concerning-bsa-obligations-financial-institutions-serving-marijuana-related-businesses"
      },
      {
        "label": "Maine law: adult-use delivery",
        "url": "https://legislature.maine.gov/statutes/28-b/title28-Bsec504.html"
      },
      {
        "label": "26 U.S.C. §280E",
        "url": "https://uscode.house.gov/us/usc/t26/s280E/"
      },
      {
        "label": "Federal Register: April 2026 final rule",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm"
      }
    ],
    "published_in": [
      {
        "name": "Contact Maine Dispensary Guide",
        "href": "/contact"
      }
    ]
  },
  {
    date: '2026-12-11',
    slug: 'glossary-patient-credentials-and-programs',
    title: 'Glossary: correct patient eligibility, credentials, labels and federal tax terms',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The glossary described a debilitating condition as required for medical certification, listed a separate adult-use AIC, conflated two packaging symbols, and implied a universal federal cannabis tax treatment and a 70% or higher effective rate.',
    what_is_correct: 'The glossary now separates Maine medical certification from adult-use business credentials and labeling. It defines the federal deduction restriction without asserting a tax rate and distinguishes the limited federal medical rescheduling from adult use.',
    verified_via: [
      { label: 'Maine law: medical certification', url: 'https://legislature.maine.gov/statutes/22/title22sec2423-B.html' },
      { label: 'Maine law: adult-use Individual Identification Cards', url: 'https://legislature.maine.gov/statutes/28-b/title28-Bsec106.html' },
      { label: 'Maine Office of Cannabis Policy: universal symbol', url: 'https://www11.maine.gov/dafs/ocp/resources/universal-symbol' },
      { label: '26 U.S.C. §280E', url: 'https://uscode.house.gov/us/usc/t26/s280E/' },
      { label: 'Federal Register: April 2026 final rule', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
    ],
    published_in: [{ name: 'Maine Cannabis Glossary', href: '/glossary' }],
  },
  {
    date: '2026-12-11',
    slug: 'our-team-publisher-and-review',
    title: 'Our Team page: clarify publisher responsibility and review claims',
    severity: 'material',
    category: 'cross-reference',
    what_was_wrong: 'The Our Team page represented every regulatory claim as reviewed by a Maine-licensed professional and presented editorial profiles as evidence of credentials.',
    what_is_correct: 'The page identifies the project’s founder and publisher responsibility, links to the explanation of editorial credits, and no longer makes a universal licensed-review claim.',
    verified_via: [
      { label: 'Maine Dispensary Guide: author attribution and editorial standards', url: 'https://mainedispensaryguide.com/about/authors#bylines' },
    ],
    published_in: [{ name: 'Our Team', href: '/about/our-team#editorial-roles' }],
  },
  {
    date: '2026-12-11',
    slug: 'authors-editorial-attribution',
    title: 'Authors page: distinguish bylines from professional review',
    severity: 'material',
    category: 'cross-reference',
    what_was_wrong: 'The Authors page described all regulatory content as reviewed by a Maine-licensed professional and made blanket review and update promises.',
    what_is_correct: 'Existing byline references are preserved. The page explains publisher responsibility, source checking and the scope of article updates without presenting bylines as professional credentials or promising universal review.',
    verified_via: [
      { label: 'Maine Dispensary Guide: editorial method and correction reporting', url: 'https://mainedispensaryguide.com/about#editorial-method' },
    ],
    published_in: [{ name: 'Authors and Editorial Standards', href: '/about/authors#bylines' }],
  },
  {
    date: '2026-12-11',
    slug: 'about-editorial-scope-and-corrections',
    title: 'About page: clarify editorial review and correction reporting',
    severity: 'material',
    category: 'cross-reference',
    what_was_wrong: 'The About page made a five-business-day correction promise and implied the public record contained every material correction to operator guides.',
    what_is_correct: 'The About page explains what a dated editorial update means, links the correction record, and tells readers what to include in an error report without promising a response or publication deadline.',
    verified_via: [
      { label: 'Maine Dispensary Guide: public correction feed', url: 'https://mainedispensaryguide.com/about/corrections/feed.xml' },
    ],
    published_in: [{ name: 'About Maine Dispensary Guide', href: '/about#editorial-method' }],
  },
  {
    date: '2026-12-10',
    slug: 'cannabis-tax-guide-medical-and-federal',
    title: 'Maine cannabis tax guide: medical prepared food and federal §280E scope',
    severity: 'material',
    category: 'compliance',
    what_was_wrong: 'The guide treated 5.5% as the rate for all medical cannabis sales and summarized §280E without distinguishing the April 2026 change for qualifying medical marijuana.',
    what_is_correct: 'Medical cannabis generally uses 5.5%, while prepared food containing medical cannabis is taxed at 8%. The April federal rule is limited to qualifying medical marijuana, not adult use. Maine’s separate income-tax subtraction does not change the federal return.',
    verified_via: [
      { label: 'Maine Revenue Services: Sales and Use Tax Rates', url: 'https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates' },
      { label: 'Federal Register: April 28, 2026 final rule', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
      { label: 'Maine Legislature: 36 M.R.S. §4923', url: 'https://legislature.maine.gov/statutes/36/title36sec4923-2.html' },
    ],
    published_in: [{ name: 'Maine Cannabis Tax Guide', href: '/guides/maine-cannabis-taxes-2026' }],
  },
  {
    date: '2026-12-10',
    slug: 'cannabis-tax-calculator-model',
    title: 'Cannabis tax calculator: correct modeled profit and explain scope',
    severity: 'material',
    category: 'compliance',
    what_was_wrong: 'The profit result ignored operating expenses, the initial results did not match the inputs, and the page presented a simplified estimate as applicable to any Maine cannabis scenario.',
    what_is_correct: 'Modeled profit now subtracts operating expenses and illustrative federal tax. The retail tax example is adult-use only; the federal example is limited to an adult-use retailer taxed as a C corporation. It does not calculate cultivation excise or actual liability.',
    verified_via: [
      { label: 'Maine Revenue Services: Sales and Use Tax Rates', url: 'https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates' },
      { label: 'IRS: Cannabis industry frequently asked questions', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/cannabis-industry-frequently-asked-questions' },
      { label: 'IRS: Instructions for Form 1120', url: 'https://www.irs.gov/instructions/i1120' },
      { label: 'Federal Register: April 28, 2026 final rule', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
    ],
    published_in: [{ name: 'Maine Cannabis Tax + 280E Cost Calculator', href: '/maine-cannabis-tax-calculator#model-scope' }],
  },
  {
    date: '2026-12-10',
    slug: 'resources-licensing-and-tax-references',
    title: 'Resources hub: distinguish Maine licensing and state and federal tax rules',
    severity: 'material',
    category: 'compliance',
    what_was_wrong: 'The resources hub described a Maine 8.93% gross-expense tax and treated federal §280E as if medical and adult-use marijuana were still subject to identical rules.',
    what_is_correct: 'Maine provides an income-tax subtraction for eligible expenses disallowed under federal §280E, not a gross-expense tax. The hub now distinguishes the scope of the April 2026 federal rule and links to official licensing, sales tax and excise tax guidance in place of the outdated tool description.',
    verified_via: [
      { label: 'Federal Register: April 28, 2026 final rule', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
      { label: 'Maine Legislature: 36 M.R.S. §5122', url: 'https://www.legislature.maine.gov/legis/statutes/36/title36sec5122.html' },
      { label: 'Maine Legislature: 36 M.R.S. §5200-A', url: 'https://www.legislature.maine.gov/legis/statutes/36/title36sec5200-A.html' },
      { label: 'Maine OCP: adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
    ],
    published_in: [{ name: 'Maine Cannabis Resources', href: '/resources#official-licensing-and-tax' }],
  },
  {
    date: '2026-12-10',
    slug: 'maine-edibles-program-and-tax-rules',
    title: 'Maine edibles guide: medical taxes, testing and hemp rules',
    severity: 'material',
    category: 'regulation',
    what_was_wrong: 'The guide implied every medical edible was taxed at 5.5%, treated the type of seller as deciding hemp legality, and described half of a gummy as an exact dose. It did not distinguish mandatory adult-use testing from medical contaminant testing.',
    what_is_correct: 'Medical prepared food is taxed at 8%; medical cannabis is not subject to mandatory contaminant testing. Adult-use potency limits are not a dose recommendation, and hemp products must be assessed under their separate state and federal rules.',
    verified_via: [
      { label: 'Maine Revenue Services: sales and use tax rates', url: 'https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates' },
      { label: 'Maine Office of Cannabis Policy: medical and adult-use FAQs', url: 'https://www11.maine.gov/dafs/ocp/resources/faq' },
      { label: 'Maine OCP: adult-use THC limits and variance', url: 'https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/FINAL%20Testing%20FAQ%2010.16.2023.pdf#page=4' },
      { label: 'Maine Legislature: hemp', url: 'https://legislature.maine.gov/statutes/7/title7sec2231.html' },
    ],
    published_in: [{ name: 'Are Edibles Legal in Maine?', href: '/blog/are-edibles-legal-in-maine' }],
  },
  {
    date: '2026-12-10',
    slug: 'hemp-federal-definition-timeline',
    title: 'Maine hemp guide: federal dates and the finished-product rule',
    severity: 'material',
    category: 'regulation',
    what_was_wrong: 'The guide listed an approximate November date for the whole federal change and implied that passing a crop test qualified hemp products for nationwide sale.',
    what_is_correct: 'The enacted schedule distinguishes two product exclusions that took effect November 12 from the broader December 11 amendments. One of the broader exclusions is measured per finished container. The crop test does not decide whether a finished product qualifies.',
    verified_via: [
      { label: 'Public Law 119-37, section 781', url: 'https://www.govinfo.gov/content/pkg/PLAW-119publ37/html/PLAW-119publ37.htm' },
      { label: 'Public Law 119-103, section 2019', url: 'https://www.govinfo.gov/content/pkg/PLAW-119publ103/pdf/PLAW-119publ103.pdf#page=17' },
      { label: 'Maine BABLO and OCP: joint hemp notice', url: 'https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/2026-11/BABLO-OCP%20Notice%20of%20Federal%20Hemp%20Changes%20Effective%20December%2011%2C%202026.pdf' },
    ],
    published_in: [{ name: 'Maine Hemp Cultivation Guide', href: '/guides/maine-hemp-cultivation-guide' }],
  },
  {
    date: '2026-12-10',
    slug: 'ellsworth-cannabis-license-snapshot',
    title: 'Ellsworth guide: separate medical registration, adult-use licensing and store hours',
    severity: 'material',
    category: 'city-guide',
    what_was_wrong: 'The guide treated a fixed storefront count, program labels and store hours as current without distinguishing municipal approval, state license status and actual operations.',
    what_is_correct: 'The adult-use export checked December 10 showed no Active Store row with Ellsworth as the license city. The separate medical export showed DSP105 as active under Curaleaf Maine and Maine Organic Therapy, both names on the same record. Neither export verifies current hours or provides a complete storefront count.',
    verified_via: [
      { label: 'City of Ellsworth: store licensing', url: 'https://www.ellsworthmaine.gov/services/licensing/' },
      { label: 'Maine OCP: adult-use state records', url: 'https://www11.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'Maine OCP: medical state records', url: 'https://www11.maine.gov/dafs/ocp/open-data/medical-use/registrant-search' },
    ],
    published_in: [{ name: 'Ellsworth, Maine Dispensary Guide', href: '/guides/ellsworth-dispensary-guide' }],
  },
  {
    date: '2026-12-10',
    slug: 'acadia-park-boundaries-and-visitor-guidance',
    title: 'Acadia visitor guide: park boundaries, local listings and the Canada ferry',
    severity: 'material',
    category: 'regulation',
    what_was_wrong: 'The guide made sweeping claims about park boundaries and enforcement, listed contradictory license types, and gave unsupported prices, hours, lodging policies and a medical tax exemption.',
    what_is_correct: 'The park publishes a prohibition on marijuana use and possession. Use the official maps for trip planning, Maine law for adult-use consumption outside the park, and Canadian border guidance for the ferry. Unverified store-specific claims were removed rather than treated as a current directory.',
    verified_via: [
      { label: 'National Park Service: Acadia park rules', url: 'https://www.nps.gov/acad/planyourvisit/park-rules-and-regulations.htm' },
      { label: 'National Park Service: Acadia maps', url: 'https://www.nps.gov/acad/planyourvisit/maps.htm' },
      { label: 'Maine Legislature: adult-use rules', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec1501.html' },
      { label: 'Canada Border Services Agency: cannabis at the border', url: 'https://www.cbsa-asfc.gc.ca/travel-voyage/cannabis-eng.html' },
    ],
    published_in: [{ name: 'Cannabis in Acadia National Park', href: '/blog/recreational-cannabis-near-acadia' }],
  },
  {
    date: '2026-12-10',
    slug: 'maine-travel-air-and-park-rules',
    title: 'Maine travel guide: air travel and campsite rules',
    severity: 'material',
    category: 'regulation',
    what_was_wrong: 'The travel guide generalized across airports and federal property, and mixed smoking and alcohol rules into its explanation of public campsites.',
    what_is_correct: 'A Maine retail sale or state medical credential does not grant permission to fly with dispensary cannabis or cross borders with it. Maine’s adult-use private-location rule governs consumption; Acadia has its own published prohibition on marijuana possession and use.',
    verified_via: [
      { label: 'Maine Legislature: adult-use consumption and possession', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec1501.html' },
      { label: 'Maine Office of Cannabis Policy: travel FAQ', url: 'https://www11.maine.gov/dafs/ocp/resources/faq' },
      { label: 'National Park Service: Acadia park rules', url: 'https://www.nps.gov/acad/planyourvisit/park-rules-and-regulations.htm' },
    ],
    published_in: [{ name: 'Maine Cannabis Travel Guide', href: '/blog/cannabis-friendly-maine-travel' }],
  },
  {
    date: '2026-12-10',
    slug: 'cannabis-store-license-stages-and-fees',
    title: 'Adult-use store license: approval stages, state fees, and timing',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide told applicants to get municipal approval first, offered unsupported opening timelines and startup estimates, and overstated several eligibility and operating requirements.',
    what_is_correct: 'For an adult-use store within a municipality, get a conditional state license, then local authorization for the premises, then an active state license. The state application fee is $250 and the license fee is capped at $2,500. Neither the fees nor the conditional and municipal decision windows are a total startup budget or an opening timeline.',
    verified_via: [
      { label: 'Maine Legislature: Conditional and active licensure, §205', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html' },
      { label: 'Maine Legislature: State application and license fees, §207', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec207.html' },
      { label: 'Maine Legislature: Municipal authorization, §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
    ],
    published_in: [{ name: 'How to Open a Dispensary in Maine', href: '/guides/maine-dispensary-license' }],
  },

  {
    date: '2026-12-10',
    slug: 'municipal-approval-checklist-sequence',
    title: 'Municipal approval checklist: conditional licensure comes first',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The checklist told applicants to obtain municipal authorization before applying to OCP and presented unsupported statewide claims about local hearing, plan, fee and appeal requirements.',
    what_is_correct: 'For adult-use establishments covered by §402, municipal authorization for the business type and a conditional state license are prerequisites to seeking local authorization for the proposed premises. Verify local forms and conditions, use OCP’s Local Authorization Form, and obtain an active state license before operating. The 90- and 180-day rules concern inaction, not guaranteed approval dates.',
    verified_via: [
      { label: 'Maine Legislature: Local authorization, §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
      { label: 'Maine Legislature: State licensing, §205', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html' },
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine OCP: Current adult-use forms', url: 'https://www1.maine.gov/dafs/ocp/adult-use/applications-forms' },
      { label: 'Maine OCP: Establishment application instructions', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process/establishment-application-instructions' },
    ],
    published_in: [{ name: 'Maine Municipal Approval Checklist', href: '/guides/maine-municipal-approval-checklist' }],
  },

  {
    date: '2026-12-10',
    slug: 'dispensary-location-site-checks',
    title: 'Dispensary locations: school setback, eligibility, and site comparisons',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide used a blanket 500-foot school setback, gave an entrance-based measurement, and listed unsupported store counts, costs, traffic and lease targets, opening timelines and city zoning claims.',
    what_is_correct: 'The default setback is 1,000 feet from a covered school’s property line, with a locally adopted shorter distance no lower than 500 feet. Verify the adopted town authorization and the exact site, distinguish licensing stages, and check official traffic and license records without treating them as forecasts or proof of open stores.',
    verified_via: [
      { label: 'Maine Legislature: Local authorization and school setbacks, §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
      { label: 'Maine Legislature: Local regulation, §401', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec401.html' },
      { label: 'Maine OCP: Adult-use licensing process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine OCP: Adult-use opt-in community data', url: 'https://www11.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities' },
      { label: 'Maine OCP: Adult-use licensee search', url: 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search' },
      { label: 'MaineDOT: Yearly traffic counts', url: 'https://www1.maine.gov/dot/publications/traffic-engineering/yearly-traffic-counts' },
    ],
    published_in: [{ name: 'Maine Dispensary Locations Guide', href: '/guides/maine-dispensary-locations' }],
  },

  {
    date: '2026-12-09',
    slug: 'municipal-opt-in-approval-and-setback',
    title: 'Municipal opt-in: state and local approvals, school setbacks, and town records',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide told applicants to get local approval before applying to the state, gave a blanket 500-foot school buffer measured by walking route, and treated missing state listings as proof of no opt-in.',
    what_is_correct: 'For adult-use establishments covered by §402, the applicable town vote and a conditional state license precede the local authorization request; an active state license follows local approval. The default distance is 1,000 feet from a covered school’s property line; a locally adopted shorter distance cannot be below 500 feet. Check adopted local records when state listings and town records differ.',
    verified_via: [
      { label: 'Maine law: Municipal regulations, §401', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec401.html' },
      { label: 'Maine law: Local authorization and setbacks, §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
      { label: 'Maine law: State licensing, §205', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html' },
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine OCP: Opt-in community data', url: 'https://www11.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities' },
    ],
    published_in: [{ name: 'Maine Cannabis Municipal Opt-In Guide', href: '/guides/maine-cannabis-municipal-opt-in-guide' }],
  },

  {
    date: '2026-12-09',
    slug: 'cross-border-travel-rules',
    title: 'Cannabis travel: Maine–New Hampshire and Canada are different legal questions',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide conflated interstate and international rules, treated personal transport as generally proving intent to distribute, attached blanket penalty estimates, and overstated what changed at airports after rescheduling.',
    what_is_correct: 'A state medical credential does not authorize cross-border transport. Maine OCP advises against taking cannabis across state lines or approaching a border crossing with it. Canada prohibits import and export without authorization and has separate requirements for prescription medicines containing cannabis. New Hampshire’s recognition of eligible credentials is an in-state rule. The unsupported penalty, enforcement, and screening claims were removed.',
    verified_via: [
      { label: 'Maine OCP: Consumer and traveler guidance', url: 'https://www11.maine.gov/dafs/ocp/resources/faq' },
      { label: 'New Hampshire: Therapeutic Use of Cannabis Protections', url: 'https://gc.nh.gov/rsa/html/X/126-X/126-X-2.htm' },
      { label: 'Canada: Cannabis Act, section 11', url: 'https://laws-lois.justice.gc.ca/eng/acts/C-24.5/section-11.html' },
      { label: 'Canada Border Services Agency: Crossing the border with cannabis', url: 'https://www.cbsa-asfc.gc.ca/travel-voyage/cannabis-eng.html' },
      { label: 'Federal Register: limited Schedule III rule', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
    ],
    published_in: [{ name: 'Can I Bring Medical Marijuana from Maine to New Hampshire or Canada?', href: '/guides/bring-cannabis-from-maine-to-new-hampshire-or-canada' }],
  },

  {
    date: '2026-12-09',
    slug: 'visiting-patient-credentials-and-limits',
    title: 'Visiting medical patients: required documents and 15-day limits',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide implied that a medical card alone was enough and that Maine residents had the same 15-day limit as visitors. It also incorrectly said Maine requires medical operators to use statewide inventory tracking.',
    what_is_correct: 'Qualifying visitors need a valid medical credential and photo identification from the same recognized jurisdiction. OCP describes a 2.5-ounce combined purchase limit per 15 days; the statutes separately specify a 2.5-ounce harvested-cannabis visitor possession and dispensing limit. Resident dispensing rules are separate. The unsupported product and tracking comparisons were removed.',
    verified_via: [
      { label: 'Maine OCP: Visiting patients and officially recognized jurisdictions', url: 'https://www11.maine.gov/dafs/ocp/medical-use/visiting-patients' },
      { label: 'Maine law: Visiting qualifying patients, 22 M.R.S. §2423-D', url: 'https://legislature.maine.gov/statutes/22/title22sec2423-D.html' },
      { label: 'Maine law: Dispensary limits, 22 M.R.S. §2428', url: 'https://legislature.maine.gov/statutes/22/title22sec2428.html' },
    ],
    published_in: [{ name: 'Out-of-State Medical Cannabis Patients in Maine', href: '/guides/maine-out-of-state-patient-reciprocity' }],
  },

  {
    date: '2026-12-09',
    slug: 'maine-federal-cannabis-scope',
    title: 'Maine cannabis legality: federal rescheduling, Acadia and interstate travel',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The legality guide made blanket claims about all cannabis on federal property and in transit and described the broader rulemaking by its July hearing alone.',
    what_is_correct: 'The April 28 federal rule applies to FDA-approved products containing marijuana and marijuana subject to a state medical marijuana license, not adult-use cannabis. The broader rulemaking is separate. Acadia’s published rules prohibit possession and use, and Maine OCP advises against crossing state lines with cannabis.',
    verified_via: [
      { label: 'Federal Register: limited Schedule III rule, 91 FR 22714', url: 'https://www.govinfo.gov/content/pkg/FR-2026-04-28/html/2026-08176.htm' },
      { label: 'DEA: separate broader rulemaking', url: 'https://www.dea.gov/NPRM2026' },
      { label: 'National Park Service: Acadia park rules', url: 'https://www.nps.gov/acad/planyourvisit/park-rules-and-regulations.htm' },
      { label: 'Maine OCP: consumer FAQs', url: 'https://www1.maine.gov/dafs/ocp/resources/faq' },
    ],
    published_in: [{ name: 'Is Weed Legal in Maine?', href: '/blog/is-weed-legal-in-maine' }],
  },

  {
    date: '2026-12-09',
    slug: 'adult-use-retail-site-authorization',
    title: 'Adult-use store real estate: state and local approval order and school setback',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The guide put local approval before the initial state license, cited the wrong statute for school setbacks, and presented broad zoning and timing assumptions as statewide rules. Its graphic also suggested a fixed 500-foot setback.',
    what_is_correct: 'For a site within a municipality, obtain a conditional state license before requesting local authorization, then seek an active state license. Section 402 defaults to 1,000 feet from a preexisting covered school’s property line and lets municipalities adopt a shorter distance down to 500 feet. Confirm the address and current local rules rather than relying on generic timelines.',
    verified_via: [
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine law: State application and licensure, 28-B §205', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html' },
      { label: 'Maine law: Municipal authorization and school setback, 28-B §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
    ],
    published_in: [{ name: 'Cannabis Zoning & Real Estate', href: '/guides/maine-cannabis-real-estate' }],
  },

  {
    date: '2026-12-09',
    slug: 'archived-founder-roadmap',
    title: 'July 2026 founder roadmap: archive notice and corrected references',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The request page promoted the July 2026 PDF as a current guide, repeated unreliable licensing, school-buffer and tax claims, and implied that opening its confirmation page proved an email had been sent.',
    what_is_correct: 'The PDF is identified as historical, not a guide to current requirements. Readers can go directly to the updated checklist, official licensing process and statute without requesting the PDF. The request page does not confirm email delivery.',
    verified_via: [
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine OCP: Applications and forms', url: 'https://www1.maine.gov/dafs/ocp/adult-use/applications-forms/' },
      { label: 'Maine law: Municipal authorization and school buffer, 28-B §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
    ],
    published_in: [{ name: 'Archived Maine Dispensary Roadmap', href: '/download-checklist' }],
  },

  {
    date: '2026-12-09',
    slug: 'adult-use-launch-checklist',
    title: 'Adult-use store launch checklist: licensing stages, fees, and timing',
    severity: 'critical',
    category: 'regulation',
    what_was_wrong: 'The checklist presented generic startup costs and opening timelines as expectations, quoted a stale identification-card fee, and treated adult-use and medical licensing as nearly the same.',
    what_is_correct: 'This checklist covers adult-use stores only. OCP’s three licensing steps are conditional license, local authorization, and active license. State and local decision windows are separate and do not predict an opening date. Use official forms and the statutory fee schedule instead of the old estimates.',
    verified_via: [
      { label: 'Maine OCP: Adult-use application process', url: 'https://www1.maine.gov/dafs/ocp/adult-use/application-process' },
      { label: 'Maine law: State license process, 28-B §205', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec205.html' },
      { label: 'Maine law: Application and license fees, 28-B §207', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec207.html' },
      { label: 'Maine law: Municipal authorization, 28-B §402', url: 'https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html' },
    ],
    published_in: [{ name: 'Maine Dispensary Launch Checklist', href: '/launch-checklist' }],
  },

  {
    date: "2026-12-09",
    slug: "warren-retail-records",
    title: "Warren: distinguish the state retail flag, town ordinance and dated license record",
    severity: "critical",
    category: "city-guide",
    what_was_wrong: "The tracker did not explain why Warren’s dated state retail flag and local ordinance differ. The town guide described a currently operating store and both adult-use and medical licensing without evidence for those claims, and listed unverified local prices.",
    what_is_correct: "The July state snapshot is unchanged. The live state report still showed retail N on December 9, while Warren’s posted ordinance provides for permitted adult-use retail. The October 31 state roster listed one active adult-use Store license in Warren; that record does not confirm current operation, a current town permit or medical registration. The guide now labels the record by date and cites the state sales-tax rates.",
    verified_via: [
      { label: "Warren cannabis ordinance, §V.B", url: "https://warrenmaine.org/uploads/dm/3978/Cannabis_Ordinance__62023#page=10" },
      { label: "OCP adult-use opt-in communities", url: "https://www1.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities" },
      { label: "OCP October 31, 2026 adult-use roster", url: "https://www11.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_as_of_31_Oct_2026.csv" },
      { label: "Maine Revenue Services sales tax rates", url: "https://www3.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates" },
    ],
    published_in: [
      { name: "Warren dispensary guide", href: "/guides/warren-dispensary-guide" },
      { name: "Municipal authorization tracker: Warren note", href: "/guides/maine-cannabis-opt-in-tracker" },
    ],
  },
  {
    date: "2026-12-08",
    slug: "statewide-consumer-medical-rules",
    title: "Statewide consumer guides: medical tax, possession, purchase and cultivation rules",
    severity: "critical",
    category: "regulation",
    what_was_wrong: "The guides generalized the medical tax rate, mixed a visitor limit with Maine patients’ purchase and possession rules, and overstated the personal cultivation allowance. The comparison also cited a repealed section for patient rules.",
    what_is_correct: "Medical cannabis is generally taxed at 5.5%, with 8% on prepared food containing it. The corrected guides distinguish a Maine qualifying patient’s possession limit from transaction limits and the visitor-specific 15-day limits. They separate personal cultivation from other caregiver authority and link the current certification and visiting-patient rules.",
    verified_via: [
      { label: "Maine Revenue Services: sales tax rates", url: "https://www3.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates" },
      { label: "22 M.R.S. §2423-A: patients and caregivers", url: "https://legislature.maine.gov/statutes/22/title22sec2423-A.html" },
      { label: "22 M.R.S. §2423-B: certification", url: "https://legislature.maine.gov/statutes/22/title22sec2423-B.html" },
      { label: "22 M.R.S. §2423-D: visiting qualifying patients", url: "https://legislature.maine.gov/statutes/22/title22sec2423-D.html" },
      { label: "22 M.R.S. §2428: registered dispensaries", url: "https://legislature.maine.gov/statutes/22/title22sec2428.html" },
      { label: "28-B M.R.S. §1502: personal adult-use cultivation", url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec1502.html" },
    ],
    published_in: [
      { name: "Is Weed Legal in Maine?", href: "/blog/is-weed-legal-in-maine" },
      { name: "Medical vs. Recreational Cannabis in Maine", href: "/blog/medical-vs-recreational-cannabis-maine" },
    ],
  },
  {
    date: "2026-08-11",
    slug: "maine-opt-in-towns-dataset",
    title: "Opt-In Tracker dataset — rebuilt to the complete OCP-authorized statewide universe: removed 13 unsupported rows, added 57 missing authorized municipalities, re-derived active Store counts",
    severity: "critical",
    category: "operator-data",
    what_was_wrong:
      "The CC BY 4.0 dataset behind /embed/opt-in-tracker, /for-journalists, and /market-pulse-2026 (maine-opt-in-towns.json, last updated 2026-04-15, 34 towns) was contradicted by the OCP's own data on three axes. (1) Opt-in status: 13 of 34 listed towns have NO recorded adult-use retail authorization in the OCP municipal opt-in model (refreshed 2026-07-09, maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities): Westbrook, Scarborough, Saco, Topsham, Camden, Bar Harbor, Dover-Foxcroft, Caribou, Houlton, York, Wells, Skowhegan, Belfast. Two of those are proven vote rejections: Bar Harbor voters turned down citizen-initiated retail ordinances at town meeting in June 2022 and again in November 2022 (Mount Desert Islander; Bangor Daily News 2022-11-09); Wells voters rejected adult-use retail June 10, 2025 (Article 17, York County Star / Seacoast Online). The dataset nonetheless listed them as opted-in — including Bar Harbor with 'dispensaries_operating: 2' — and the journalist-facing citation formats propagated the aggregate ('34 municipalities', '41+-town patchwork'). (2) Completeness: the 34-row file was a partial fee/detail table, not the statewide authorization universe; after removing the 13 unsupported rows, retaining only 21 would still omit 57 OCP-authorized incorporated municipalities and understate the statewide count of 78. (3) Store counts: every one of the remaining 21 OCP-verified opted-in towns was undercounted or stale against the OCP licensee roster retrieved 2026-08-11 — Portland was 12 vs 27 active store licenses, South Portland 0 vs 12, Bangor 6 vs 10, Lewiston 4 vs 8, Auburn 2 vs 7, Augusta 0 vs 5, Waterville 1 vs 6, Rockland 2 vs 4, Sanford 1 vs 4, etc. Three downstream prose errors propagated from the dataset: the Bar Harbor dispensary guide claimed Bar Harbor 'opted in 2019' (three places), the Greater Portland / Sebago Lakes cluster guide claimed Westbrook 'opted in for adult-use retail in 2019' and Scarborough 'has two active dispensaries', the York guide claimed York 'has opted in to recreational cannabis retail', and the Dover-Foxcroft guide FAQ cited the stale tracker as proof of opt-in.",
    what_is_correct:
      "The dataset now covers the complete statewide universe of 78 incorporated municipalities that the OCP model (refreshed 2026-07-09) records as retail-authorized, spanning all 16 counties. It removes the 13 unsupported legacy rows and adds the 57 authorized municipalities omitted by the old detail table. dispensaries_operating is re-derived as distinct active adult-use Store license IDs per the OCP roster retrieved 2026-08-11 (source filename dated 2026-07-01; HTTP Last-Modified 2026-08-10), with documented canonical place-name normalization: 184 active Store licenses link to the 78 authorized municipalities; roster locations that conflict with the authorization model are excluded pending reconciliation. The 21 previously reviewed rows retain their opt-in-year and municipal-fee details; the 57 additions use null for those fields rather than an estimate. The canonical 485-municipality model reports 78 retail-authorized, 407 with no OCP-recorded retail authorization, and zero evidence-backed explicit opt-outs; an OCP N activity flag alone is not treated as proof of a local rejection vote. Removed towns and their status: Bar Harbor and Wells rejected retail by vote (2022, 2025); Westbrook, Scarborough, Saco, Topsham, Camden, Dover-Foxcroft, Caribou, Houlton, York, Skowhegan, and Belfast have no OCP-recorded retail authorization (verify with town clerk). Downstream citation and market-report surfaces now distinguish statewide authorization counts from the 21-row fee/year detail subset.",
    verified_via: [
      { label: "OCP municipal opt-in model (maine-municipal-authorization.json, refreshed from OCP 2026-07-09)", url: "https://www.maine.gov/dafs/ocp/open-data/adult-use/opt-in-communities" },
      { label: "OCP adult-use licensee roster CSV — retrieved 2026-08-11; filename dated 2026-07-01, HTTP Last-Modified 2026-08-10; SHA-256 37c678ced16a14eaba81821f254b5596bf6b1ee3f5a4619ef95a17dfa2aee0fa — store-count re-derivation", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_2026_07_01.csv" },
      { label: "Bangor Daily News 2022-11-09 — 'Bar Harbor voters also voted against allowing recreational marijuana shops'", url: "https://www.bangordailynews.com/2022/11/09/hancock/bar-harbor-cruise-ships-election/" },
      { label: "Mount Desert Islander — Bar Harbor retail initiatives (June 2022 town-meeting rejection; November 2022 ballot)", url: "https://www.mdislander.com/maine-news/bar-harbor-to-consider-adult-use-marijuana-shops-again" },
      { label: "Seacoast Online 2025-06-10 — Wells voters reject recreational cannabis (Article 17)", url: "https://www.seacoastonline.com/story/news/local/york-star/2025/06/10/wells-maine-election-results-voters-nix-recreational-cannabis-select-board-race/84129030007/" },
      { label: "MDG generated retail-licenses product (data_as_of 2026-06-01, 187 active AU store licenses statewide) — counting-method cross-check", url: "https://mainedispensaryguide.com/market-stats" },
    ],
    published_in: [
      { name: "Opt-In Tracker (embed)", href: "/embed/opt-in-tracker" },
      { name: "For Journalists", href: "/for-journalists" },
      { name: "Market Pulse 2026", href: "/market-pulse-2026" },
      { name: "Bar Harbor dispensary guide", href: "/guides/bar-harbor-dispensary-guide" },
      { name: "Greater Portland / Sebago Lakes cluster guide", href: "/guides/greater-portland-sebago-lakes-cannabis-guide" },
      { name: "York dispensary guide", href: "/guides/york-dispensary-guide" },
      { name: "Dover-Foxcroft dispensary guide", href: "/guides/dover-foxcroft-dispensary-guide" },
      { name: "Audit narrative: Maine Cannabis Opt-In Tracker Audit — 13 Removed, 57 Added", href: "/blog/maine-opt-in-tracker-audit-2026" },
    ],
  },
  {
    date: "2026-08-11",
    slug: "bar-harbor-dispensary-guide",
    title: "Bar Harbor guide — corrected license status of every operator (420 Mules medical-only delivery; Snare Creek medical-only; no active adult-use license in Bar Harbor) and possession limits",
    severity: "critical",
    category: "operator-data",
    what_was_wrong:
      "The guide (as corrected 2026-07-29) still carried four material license-status errors. (1) It listed 420 Mules as 'Recreational (21+) and Medical (MMMP)' with a storefront on Main Street; the OCP adult-use roster retrieved 2026-08-11 contains no adult-use license for 420 Mules anywhere, and the operator's own site describes a medical delivery service — it is a registered caregiver (Michael J. Adelmann, dba 420 Mules, active through Jan 2027). (2) It listed Snare Creek Farms as 'Recreational and Medical'; the operator's own site and the OCP medical caregiver roster say medical-only (adult-use application AMS1850 is Pending Conditional). (3) The quick-facts row 'Recreational Legal — Yes, town permits adult-use retail' and the FAQ answer 'Bar Harbor permits adult-use cannabis retail' implied a licensed Bar Harbor storefront exists; the OCP roster shows zero active adult-use store licenses in Bar Harbor and the OCP municipal opt-in model records no retail authorization (Bar Harbor voters rejected retail ordinances in June and November 2022). (4) The possession-limits FAQ said '5 g of concentrate, and edibles totaling 100 mg THC'; the statute (28-B M.R.S. §1501(1)(B), per OCP's consumer FAQ) is 2.5 oz of cannabis or a combination thereof including no more than 10 grams of concentrate, with no 100 mg edibles rule in that provision. The guide also said Acadia draws '~4 million visitors annually' and Bar Harbor has '~5,500 year-round residents (2020 Census)' — the precise NPS figure is 3.96M recreation visits in 2024 and the 2020 Census count is 5,089.",
    what_is_correct:
      "420 Mules — registered Maine medical caregiver (delivery, no public storefront), serves MMMP patients on MDI; call 207-801-0839. The Meristem — 11 Seal Cove Rd, Southwest Harbor, the only active adult-use store license in Hancock County (OCP AMS600, active through Jun 2027), Tue–Sat 10am–6pm. Snare Creek Farms — 211 Bar Harbor Rd, Trenton, medical-only dispensary (MMMP required); adult-use AMS1850 still Pending Conditional. The Happier Choice — medical caregiver retail in Trenton (OCP caregiver roster). Bar Harbor holds no active adult-use store license per the OCP roster retrieved 2026-08-11 and has not authorized retail (voters rejected citizen-initiated ordinances in June and November 2022). Possession limit: 2.5 oz cannabis, incl. up to 10 g concentrate (28-B M.R.S. §1501(1)(B)). Acadia: 3.96M recreation visits 2024 (NPS, 7th most-visited NPS unit). Bar Harbor population: 5,089 (2020 Census), 5,352 est. 2025 (Census Bureau).",
    verified_via: [
      { label: "OCP adult-use licensee roster retrieved 2026-08-11 (filename dated 2026-07-01; HTTP Last-Modified 2026-08-10): AMS600 Meristem active; AMS1850 Snare Creek Pending Conditional; no 420 Mules; no Bar Harbor stores", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Adult_Use_Establishments_And_Contacts_2026_07_01.csv" },
      { label: "OCP registered-caregiver roster (2026-06-01): Michael J. Adelmann dba 420 Mules active; Carolee D. Batson dba Snare Creek Farms (Trenton) active; Judson M. Strang dba The Happier Choice (Trenton) active", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Caregivers_2026_06_01%20.csv" },
      { label: "Snare Creek Farms official site — 'medical cannabis dispensary', Medical ID required, hours Mon–Sat 10–6, Sun 10–4", url: "https://www.snarecreekcannabis.com/" },
      { label: "420 Mules official site — 'Delivering Quality Medicinal Cannabis' (medical delivery)", url: "https://www.420mules.com/" },
      { label: "OCP consumer FAQ — 2.5 oz possession incl. no more than 10 g concentrate, per 28-B M.R.S. §1501(1)(B)", url: "https://www1.maine.gov/dafs/ocp/resources/faq" },
      { label: "U.S. Census Bureau QuickFacts — Bar Harbor town population 5,089 (2020), 5,352 (2025 est.)", url: "https://www.census.gov/quickfacts/fact/table/barharbortownhancockcountymaine/POP060210" },
      { label: "National Park Service via LendingTree/CNN 2024 visitation analysis — Acadia 3,961,661 recreation visits (2024), 7th nationally", url: "https://www.lendingtree.com/credit-cards/study/nps-statistics/" },
    ],
    published_in: [
      { name: "Bar Harbor dispensary guide", href: "/guides/bar-harbor-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-30",
    slug: "biddeford-dispensary-guide",
    title: "Biddeford guide — restored source-backed FAQ, corrected OCP roster count and state retail fee",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "The Biddeford guide stated an incorrect $500–$1,500 state application-fee range for an adult-use cannabis store and presented unsupported local-fee amounts as current Biddeford requirements. It also used an undated '2–3' dispensary/opportunity framing without identifying its source or license status.",
    what_is_correct:
      "Under 28-B M.R.S. §207(2), the cannabis-store application fee is $250 and the state license fee may not exceed $2,500; current Biddeford municipal fees and requirements must be confirmed with the City. The OCP adult-use roster, last updated July 8, 2026, lists three active Store licenses with LICENSE_CITY=Biddeford: Stoner & Co. (419 Hill St.), Pine Tree Maine 2 / Landrace (588 Elm St.), and Coastal Roots - Biddeford (4 Wellspring Rd.). This is a dated licensing snapshot, not a claim about open storefronts or market capacity.",
    verified_via: [
      { label: "OCP adult-use licensee search and downloadable roster (updated July 8, 2026)", url: "https://www.maine.gov/dafs/ocp/open-data/adult-use/licensee-search" },
      { label: "28-B M.R.S. §207(2) — Application fees; license fees", url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec207.html" },
      { label: "OCP adult-use application process", url: "https://www.maine.gov/dafs/ocp/adult-use/applications" },
      { label: "Biddeford current land-development code", url: "https://ecode360.com/BI1767" }
    ],
    published_in: [
      { name: "Biddeford dispensary guide", href: "/guides/biddeford-dispensary-guide" }
    ]
  },
  {
    date: "2026-07-30",
    slug: "maine-cannabis-cultivation-license-2026",
    title: "Cultivation license guide — corrected fabricated statutory fees and canopy limits",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "The cultivation license guide contained fabricated fee figures on every tier row. Tier 1 showed $500 app / $1,000 annual (actual: $100 app / up to $250–$500 annual). Tier 2 showed $2,000 app / $2,500 annual (actual: $500 app / up to $1,500–$3,000 annual). Tier 3 showed $5,000 app / $5,000 annual (actual: $500 app / up to $5,000–$10,000 annual). Tier 4 showed $10,000 app / $10,000 annual (actual: $500 app / up to $15,000–$30,000 annual). Tier 3 canopy was listed as 5,000 sq ft (actual: 7,000 sq ft). The title incorrectly framed the page as 'Medical Marijuana' cultivation when the content covers the OCP adult-use tier system under 28-B M.R.S. §207 and §301.",
    what_is_correct:
      "All fee figures corrected to the operative amounts published in the OCP fee schedule (maine.gov/dafs/ocp/resources/faq), which sets amounts at the statutory ceilings in 28-B M.R.S. §207: Tier 1 plant-count = $100 app / $9 per mature plant (outdoor) or $17 (indoor); Tier 1 plant-canopy = $100 app / $500 (outdoor only); Tier 2 = $500 app / $1,500 (outdoor) or $3,000 (indoor); Tier 3 = $500 app / $5,000 (outdoor) or $10,000 (indoor); Tier 4 = $500 app / $15,000 (outdoor) or $30,000 (indoor). Tier 3 canopy corrected to 7,000 sq ft per §301. Title broadened to 'Maine Cannabis Cultivation License' to accurately reflect coverage of the adult-use OCP tier system. Subtitle/description scoped to adult-use cultivators. Removed an unsourced '400+ active cultivation licenses' market-snapshot claim (OCP data shows far fewer).",
    verified_via: [
      {
        label: "28-B M.R.S. §207 — Application fees; license fees",
        url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec207.html"
      },
      {
        label: "28-B M.R.S. §301 — Cultivation facility license types",
        url: "https://legislature.maine.gov/statutes/28-b/title28-Bsec301.html"
      },
      {
        label: "OCP FAQ — Adult Use Cultivation Facility Application and License Fees",
        url: "https://www.maine.gov/dafs/ocp/resources/faq"
      }
    ],
    published_in: [
      {
        name: "Maine Cannabis Cultivation License: Tiers, Fees & How to Apply (2026)",
        href: "/blog/maine-cannabis-cultivation-license-2026"
      }
    ]
  },
  {
    date: "2026-07-29",
    slug: "recreational-cannabis-near-acadia",
    title: "Acadia-area blog posts — aligned dispensary cards with verified town-guide corrections",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Two Acadia-area blog posts (recreational-cannabis-near-acadia and best-maine-dispensaries-2026) still cited stale dispensary data that the town-guide corrections (PRs #265, #269) had fixed: The Meristem at '33 Main St, Bar Harbor' (actually 11 Seal Cove Rd, Southwest Harbor), Snare Creek Farms at '599 Bar Harbor Rd' (actually 211 Bar Harbor Rd, Suite 3, Trenton, and medical-only), and Curaleaf Ellsworth at '180 High St' labeled adult-use (actually 3 Myrick Street, medical, formerly Maine Organic Therapy).",
    what_is_correct:
      "The Meristem — 11 Seal Cove Rd, Southwest Harbor. Snare Creek Farms — 211 Bar Harbor Rd, Suite 3, Trenton, (207) 412-0209, medical (Medical ID + State ID required). Curaleaf Ellsworth — 3 Myrick Street, medical (formerly Maine Organic Therapy). Mount Desert Island has two dispensaries: 420 Mules (Bar Harbor) and The Meristem (Southwest Harbor).",
    verified_via: [
      { label: "Bar Harbor dispensary guide (Meristem relocated to Southwest Harbor)", url: "/guides/bar-harbor-dispensary-guide" },
      { label: "Snare Creek Farms — 211 Bar Harbor Rd, Trenton, medical", url: "https://www.snarecreekcannabis.com/" },
      { label: "Ellsworth dispensary guide (Curaleaf/MOT merged, 3 Myrick Street)", url: "/guides/ellsworth-dispensary-guide" },
    ],
    published_in: [
      { name: "Recreational cannabis near Acadia", href: "/blog/recreational-cannabis-near-acadia" },
      { name: "Best Maine dispensaries 2026", href: "/blog/best-maine-dispensaries-2026" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "downeast-acadia-aroostook-cannabis-guide",
    title: "Downeast/Acadia/Aroostook hub — aligned stale operator references with verified town-guide corrections",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "The regional hub still repeated claims that the town-guide corrections (PRs #265, #269, #270) had fixed: it placed The Meristem at '33 Main Street, Bar Harbor' (actually 11 Seal Cove Road, Southwest Harbor), listed Ellsworth as 'three medical dispensaries (Curaleaf MOT, Maine Organic Therapy, Main Street Medical)' treating Curaleaf and Maine Organic Therapy as separate stores (they are the same store — Curaleaf acquired MOT), and described Calais as '4 retail establishments (medical + adult-use)' (actually three in-town medical dispensaries plus Pine Island in Baring).",
    what_is_correct:
      "Mount Desert Island: 420 Mules (224 Main St, Bar Harbor) and The Meristem (11 Seal Cove Rd, Southwest Harbor), plus Snare Creek Farms in Trenton. Ellsworth: two medical dispensaries — Curaleaf (formerly Maine Organic Therapy, 3 Myrick Street) and Main Street Medical (71 Main Street). Calais: three in-town medical dispensaries (The Higher Class, Kannacopia, Smoke On The Water / Mt. Tom Therapeutics) plus Pine Island Cannabis in Baring.",
    verified_via: [
      { label: "Bar Harbor dispensary guide (Meristem relocated to Southwest Harbor)", url: "/guides/bar-harbor-dispensary-guide" },
      { label: "Ellsworth dispensary guide (Curaleaf/MOT merged)", url: "/guides/ellsworth-dispensary-guide" },
      { label: "Calais dispensary guide (three medical + Pine Island in Baring)", url: "/guides/calais-dispensary-guide" },
    ],
    published_in: [
      { name: "Downeast, Acadia and Aroostook regional hub", href: "/guides/downeast-acadia-aroostook-cannabis-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "damariscotta-dispensary-guide",
    title: "Damariscotta guide — corrected Above and Beyond address/phone; reclassified Greenport as medical",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Above and Beyond Cannabis was listed at a stale address (464 Main Street, 207-563-2100) and Greenport Cannabis was mislabeled as recreational. The quick-facts table claimed '2 rec + 1 med' when the actual structure is 1 rec + 2 med.",
    what_is_correct:
      "Above and Beyond Cannabis — 95 Biscay Road, Damariscotta, ME 04543, (207) 563-6886, medical (MMMP). Greenport Cannabis — 280 Main Street, Damariscotta, ME 04543, (207) 563-6928, medical caregiver storefront (license CGR26704 / Medical Retail 20-015), founded 2011 by Ryan Ellis. Cannabis Cured — 53A Chapman Street, (207) 682-0130, adult-use (unchanged, verified accurate). Market structure: 1 adult-use + 2 medical.",
    verified_via: [
      { label: "Above and Beyond Cannabis — 95 Biscay Road, 207-563-6886", url: "https://www.localdispensaryguide.com/maine/damariscotta/above-and-beyond-cannabis-llc-medical-marijuana-dispensary" },
      { label: "Greenport Cannabis — medical caregiver, license CGR26704", url: "https://sativauniversity.com/dispensary/maine/damariscotta/greenport-cannabis-damariscotta-damariscotta-me/" },
      { label: "Greenport Cannabis — 280 Main St, 207-563-6928, medical", url: "https://weedmaps.com/dispensaries/greenport-cannabis-damariscotta" },
    ],
    published_in: [
      { name: "Damariscotta dispensary guide", href: "/guides/damariscotta-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "skowhegan-dispensary-guide",
    title: "Skowhegan guide — corrected all three fabricated phones; ReMaine Humble Farms relocated to Winslow",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "All three Skowhegan listings had fabricated phones (207) 474-9999/474-0000/431-9100 and fabricated/misplaced addresses: 'Nuggie's Cannabis' (12 Madison Ave, 474-9999), 'ReMaine Humble Farms' (95 E Madison Rd, Skowhegan, 474-0000 — actually in Winslow), and 'Terp Valley Farms' (431-9100).",
    what_is_correct:
      "Nuggie's Cannabis — 3 Abk Dr, Skowhegan, (207) 474-2774, medical (established 2018). ReMaine Humble Farms — 746 Augusta Rd, WINSLOW (not Skowhegan; ~20 min via ME-104 S / US-201 S), (207) 509-0123, medical. Terp Valley Farms — medical delivery based in Cornville / Skowhegan, (207) 708-1776.",
    verified_via: [
      { label: "Nuggie's Cannabis — 3 Abk Dr, Skowhegan, 207-474-2774", url: "https://shopnuggies.com/contact" },
      { label: "ReMaine Humble Farms — 746 Augusta Rd, Winslow, 207-509-0123", url: "https://www.remainehumblefarms.com/visit-us/" },
      { label: "Terp Valley Farms — Cornville/Skowhegan delivery, 207-708-1776", url: "https://weedmaps.com/deliveries/terp-valley-farms" },
    ],
    published_in: [
      { name: "Skowhegan dispensary guide", href: "/guides/skowhegan-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "machias-dispensary-guide",
    title: "Machias guide — corrected both fabricated addresses/phones; both are medical",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Both Machias listings had fabricated addresses and a fake round phone pattern (207) 255-3300/8100, and were wrongly labeled 'recreational and medical': 'Indian Trail Farms' (76 Main St, 255-3300) and 'Lake Smoke Farm' (10 Court St, 255-8100).",
    what_is_correct:
      "Indian Trail Farms — 241 Dublin Street, Machias, (207) 259-6223, medical (MMMP), license CGR27408. Lake Smoke Farm — 7 Water Street, Machias, (207) 255-4201, medical. Both are medical dispensaries, not adult-use.",
    verified_via: [
      { label: "Indian Trail Farms — 241 Dublin Street, 207-259-6223, medical", url: "https://weedmaps.com/dispensaries/indian-trail-farms" },
      { label: "Lake Smoke Farm — 7 Water Street, Machias, 207-255-4201", url: "https://www.manta.com/c/mh16czg/lake-smoke-farm" },
    ],
    published_in: [
      { name: "Machias dispensary guide", href: "/guides/machias-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "millinocket-dispensary-guide",
    title: "Millinocket guide — corrected all three fabricated addresses/phones; all three are medical",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "All three Millinocket listings had fabricated addresses and a fake round phone pattern (207) 723-5000/1100/2200, and were wrongly labeled 'medical and adult-use': 'Magic City Med Shop' (113 Penobscot Ave, 723-5000), 'West Branch Wellness' (216 Penobscot Ave, 723-1100), and 'Outer Limits' (18 Spruce St, 723-2200).",
    what_is_correct:
      "Magic City Med Shop — 166 Central St, Millinocket, (207) 261-1004, medical (MMMP). West Branch Wellness — 256 Penobscot Ave, Millinocket, (207) 320-8464, medical (part of Vibes Cannabis Co.). Outer Limits Med Shop — 200 Iron Bridge Road, Millinocket, (207) 447-6870, medical. All three are medical dispensaries, not adult-use.",
    verified_via: [
      { label: "Magic City Med Shop — 166 Central St, 207-261-1004", url: "https://cannawayz.com/dispensaries/magic-city-med-shop" },
      { label: "West Branch Wellness — 256 Penobscot Ave, 207-320-8464", url: "https://bestdispensaries.munchmakers.com/dispensary/west-branch-wellness-millinocket" },
      { label: "Outer Limits Med Shop — 200 Iron Bridge Road, 207-447-6870", url: "https://cannabisshop.com/stores/outer-limits-med-shop" },
    ],
    published_in: [
      { name: "Millinocket dispensary guide", href: "/guides/millinocket-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "newport-dispensary-guide",
    title: "Newport guide — corrected all three fabricated addresses/phones",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "All three Newport listings had fabricated addresses and a fake round phone pattern (207) 368-2200/5900/1100: 'Gram's Five & Dime' (95 Moosehead Trail, 368-2200), 'Karma Cannabis' (2 Elm St, 368-5900), and 'Brothers Cannabis' (75 Main St, 368-1100).",
    what_is_correct:
      "Gram's Five & Dime — 36 Moosehead Trail, Newport, (207) 999-5000, recreational + medical (separate menus, same location). Karma Cannabis — 66 Main Street, Newport, (207) 368-6118, adult-use. Brothers Cannabis — 19 Moosehead Trail, Suite 2B, Newport, (207) 852-0575, adult-use (also Bangor/Brewer/Lincoln/Bath).",
    verified_via: [
      { label: "Gram's Five & Dime — official site (36 Moosehead Trail, 207-999-5000)", url: "https://grams5.com/dispensaries/newport-me/" },
      { label: "Karma Cannabis — 66 Main Street, Newport, 207-368-6118", url: "https://cannabisshop.com/stores/karma-cannabis/" },
      { label: "Brothers Cannabis Newport — 19 Moosehead Trail Suite 2B", url: "https://cannabisdirectory.co/places/brothers-cannabis-newport/" },
    ],
    published_in: [
      { name: "Newport dispensary guide", href: "/guides/newport-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "calais-dispensary-guide",
    title: "Calais guide — corrected all four fabricated addresses/phones; Pine Island relocated to Baring",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "All four Calais listings had fabricated addresses and a fake sequential phone pattern (207) 454-0000/1111/2222/3300: 'The Higher Class' (207 Main St, 454-0000), 'Kannacopia' (282 Main St, 454-2222), 'Smoke On The Water' (99 North St, 454-1111), and 'Pine Island Cannabis' (176 Main St, 454-3300, wrongly placed in Calais).",
    what_is_correct:
      "The Higher Class — 479 Main St, Calais, (207) 952-9146, medical. Kannacopia — 38 North St, Calais, medical. Smoke On The Water / Mt. Tom Therapeutics — 376 North St, Calais, (207) 454-0444, medical + smoke shop. Pine Island Cannabis — 461 US-1, BARING (not Calais), (207) 454-0801, medical (card + ID required). Calais has three in-town dispensaries plus Pine Island just outside in Baring; the established stores are primarily medical.",
    verified_via: [
      { label: "The Higher Class — official site (479 Main St, 207-952-9146)", url: "https://thehigherclass420.com/" },
      { label: "BBB — The Higher Class, 479 Main Street, Calais", url: "https://www.bbb.org/us/me/calais/category/cannabis" },
      { label: "Kannacopia — 38 North St, Calais", url: "https://mindcbd.com/maine/calais/kannacopia" },
      { label: "Smoke On The Water / Mt. Tom Therapeutics — 376 North St, 207-454-0444", url: "https://www.chamberofcommerce.com/business-directory/maine/calais/cannabis-store/2006361949-smoke-on-the-water-mt-tom-therapeutics" },
      { label: "Pine Island Cannabis — 461 US-1, Baring, 207-454-0801", url: "https://www.yelp.com/biz/pine-island-cannabis-baring" },
    ],
    published_in: [
      { name: "Calais dispensary guide", href: "/guides/calais-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "ellsworth-dispensary-guide",
    title: "Ellsworth guide — merged duplicate Curaleaf/Maine Organic Therapy listing; corrected all addresses, phones, and medical/adult-use status",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "The guide listed three dispensaries at fabricated addresses/phones: 'Curaleaf' (180 High St, 664-0008), 'Maine Organic Therapy' (147 State St, 667-4400), and 'Main Street Medical' (199 Main St, 610-1100, claimed 'adult-use options'). In reality Curaleaf ACQUIRED Maine Organic Therapy and rebranded it — they are the SAME store at 3 Myrick Street, Suite B (OCP license DSP105, 'MAINE ORGANIC THERAPY; CURALEAF MAINE'). Main Street Medical Caregivers is at 71 Main Street and is medical-only. Ellsworth has two medical dispensaries, not three, and no adult-use storefront.",
    what_is_correct:
      "Curaleaf (formerly Maine Organic Therapy) — 3 Myrick Street, Suite B, Ellsworth, (207) 667-0510, medical (MMMP), DSP105. Main Street Medical Caregivers — 71 Main Street, Ellsworth, (207) 667-7703, medical (MMMP). Ellsworth permits adult-use retail but no adult-use storefront currently operates; recreational shoppers should use Bar Harbor (420 Mules) or the Bridgton/Fryeburg corridor.",
    verified_via: [
      { label: "Curaleaf Ellsworth — official store page (3 Myrick Street, DSP105)", url: "https://curaleaf.com/shop/maine/curaleaf-me-ellsworth" },
      { label: "Ellsworth American — 'Maine Organic Therapy now Curaleaf in cosmetic rebrand'", url: "https://www.ellsworthamerican.com/news/politics/maine-organic-therapy-now-curaleaf-in-cosmetic-rebrand/article_d09bea06-7d35-5051-ae02-b3479c414476.html" },
      { label: "OCP Medical Use Establishments roster — DSP105 'MAINE ORGANIC THERAPY; CURALEAF MAINE', Ellsworth", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_2024_03_01.csv" },
      { label: "Main Street Medical Caregivers — 71 Main Street, Ellsworth, 207-667-7703", url: "https://www.leafly.com/dispensary-info/main-street-medical-caregivers" },
    ],
    published_in: [
      { name: "Ellsworth dispensary guide", href: "/guides/ellsworth-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "fryeburg-dispensary-guide",
    title: "Fryeburg guide — corrected stale Above All Greenery address in summary table",
    severity: "minor",
    category: "operator-data",
    what_was_wrong:
      "The 'at a Glance' summary table listed Above All Greenery at '299 Main St' — an outdated address. The detailed listing, FAQ, and the operator's own site all correctly show the current location at 48 Fair St, Unit 4 (a new location). Internal inconsistency only; the body listing was already correct.",
    what_is_correct:
      "Above All Greenery North is at 48 Fair St, Unit 4, Fryeburg, ME 04037, (207) 256-3340. The summary table now matches the detailed listing and the operator's current site. All four Fryeburg store phone numbers were independently verified as accurate against operator websites and Leafly/Yelp.",
    verified_via: [
      { label: "Above All Greenery North — official site (48 Fair St, Unit 4, 207-256-3340)", url: "https://aboveallgreenery.net/aagn-fryeburg" },
    ],
    published_in: [
      { name: "Fryeburg dispensary guide", href: "/guides/fryeburg-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "bar-harbor-dispensary-guide",
    title: "Bar Harbor dispensary guide — The Meristem relocated to Southwest Harbor; corrected Snare Creek and 420 Mules contact details",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "The guide placed The Meristem at '33 Main St, Bar Harbor' with phone (207) 288-9400. The Meristem is actually in the town of Southwest Harbor (11 Seal Cove Road), not Bar Harbor. Snare Creek Farms was listed at '599 Bar Harbor Rd' with phone (207) 667-1300, and 420 Mules with phone (207) 288-4220 — both phone numbers and the Snare Creek address were incorrect.",
    what_is_correct:
      "The Meristem — 11 Seal Cove Road, Southwest Harbor, ME 04679, (207) 244-8789, Tue–Sat 10am–6pm (closed Sun–Mon), recreational + medical, cash only. It was the first adult-use retail shop in Hancock County. Snare Creek Farms — 211 Bar Harbor Rd, Suite 3, Trenton, (207) 412-0209. 420 Mules — 224 Main St, Bar Harbor, (207) 801-0839. Hours carry a 'confirm before visiting' note.",
    verified_via: [
      { label: "The Meristem — official site (11 Seal Cove Road, Southwest Harbor, 207-244-8789)", url: "https://themeristem.com/" },
      { label: "Bar Harbor Chamber of Commerce — Meristem listing (Southwest Harbor)", url: "https://www.visitbarharbor.com/list/member/meristem-2551" },
      { label: "Snare Creek Farms — 211 Bar Harbor Rd, Trenton, 207-412-0209", url: "https://cannapages.com/dispensaries/snare-creek-farms" },
      { label: "420 Mules — Bar Harbor, 207-801-0839", url: "https://www.yelp.com/biz/420-mules-bar-harbor-2" },
    ],
    published_in: [
      { name: "Bar Harbor dispensary guide", href: "/guides/bar-harbor-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "lincoln-dispensary-guide",
    title: "Lincoln dispensary guide — corrected fabricated addresses, phone numbers, hours, and medical/adult-use status",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "The Lincoln dispensary guide listed all four stores with fabricated contact details. The addresses (75 Main St, 9 Transalpine Rd, 1 Penobscot Valley Ave, 62 Main St), the phone numbers (a uniform (207) 794-XXXX pattern), and the posted hours did not match the real businesses. The guide also labeled Experience Cannabis as 'Recreational and Medical' when it is medical-only, and stated Brothers Cannabis had 'a second location in Newport,' which is not a Brothers location.",
    what_is_correct:
      "Verified current details: Just Baked — 115 West Broadway, Unit 2B, (207) 403-9160, adult-use; Blazin' Trailz — 90 River Road, (207) 403-9151, adult-use; Brothers Cannabis — 222 West Broadway, Unit 2, (207) 403-9095, adult-use (Brothers also operates in Bangor, Brewer, and Bath); Experience Cannabis Co. — 100 River Road, (207) 403-9089, MEDICAL ONLY. Hours are listed with a 'confirm before visiting' note because they change. Lincoln has three adult-use stores and one medical-only store.",
    verified_via: [
      { label: "OCP Adult Use licensee search", url: "https://www.maine.gov/dafs/ocp/open-data/adult-use/licensee-search" },
      { label: "Just Baked — official listing (115 West Broadway, 207-403-9160)", url: "https://justbakedmaine.wm.store/about" },
      { label: "Brothers Cannabis — Lincoln (REC) store page", url: "https://broscannabis.com/stores/brothers-cannabis-lincoln-rec" },
      { label: "Experience Cannabis Co. (Medical Only) — 100 River Road", url: "https://cannabisshop.com/stores/experience-cannabis-co-medical-only/" },
      { label: "Blazin' Trailz — 90 River Road, Lincoln", url: "https://cannabisshop.com/stores/blazin-trailz/" },
    ],
    published_in: [
      { name: "Lincoln dispensary guide", href: "/guides/lincoln-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-29",
    slug: "maine-psilocybin-2026-guide",
    title: "Psychedelic pages — fabricated psilocybin commission and ibogaine voucher claim removed",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "Four psychedelic-policy pages claimed that Maine's LD 1034 (2025) 'established the Commission to Study Pathways for Creating a Psilocybin Services Program in Maine' with 'a report due November 4, 2026.' No such commission exists. The claim conflated two different bills from different sessions: the 'Commission to Study Pathways' language was a never-enacted committee amendment to LD 1914 (131st Legislature, 2023), not LD 1034 (132nd Legislature, 2025). The ibogaine page additionally and falsely stated that ibogaine received an FDA National Priority Voucher and that 'the other two have not been publicly specified.' Both claims could mislead readers about the current legal status of psilocybin and ibogaine.",
    what_is_correct:
      "LD 1034 (2025) was a narrow decriminalization bill (1 oz or less, adults 21+) that failed final enactment on June 10, 2025 (House 72-74, Senate 16-16) and created no commission, program, or framework. LD 1914 (2023), the 'Maine Psilocybin Health Access Act,' was amended into a study-commission resolve that also died when the 131st Legislature concluded on December 4, 2024; no commission was ever seated. On April 24, 2026, the FDA issued National Priority Vouchers to Compass Pathways (psilocybin/TRD), Usona Institute (psilocybin/MDD), and Transcend Therapeutics (methylone/PTSD); ibogaine was NOT a recipient — the FDA only permitted a noribogaine IND (DemeRx NB) to proceed. Psilocybin remains Schedule X under 17-A M.R.S. §1102 and a Class D crime under §1107-A.",
    verified_via: [
      { label: "Maine Legislature: LD 1034 final disposition (Enactment Failed, Jun 10 2025)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1034&snum=132" },
      { label: "Maine Legislature: LD 1914 status (Died Upon Conclusion of the 131st, Dec 4 2024)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1914&snum=131" },
      { label: "Maine Legislature: LD 1914 committee amendment (study commission, 13 members)", url: "https://legislature.maine.gov/legis/bills/getPDF.asp?paper=SP0774&item=2&snum=131" },
      { label: "17-A M.R.S. §1102 (drug schedules)", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec1102.html" },
      { label: "17-A M.R.S. §1107-A (unlawful possession, Class D)", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec1107-A.html" },
    ],
    published_in: [
      { name: "Maine psilocybin 2026 guide", href: "/blog/maine-psilocybin-2026-guide" },
      { name: "Are mushrooms legal in Maine?", href: "/blog/are-mushrooms-legal-in-maine" },
      { name: "Trump psychedelic executive order — Maine implications", href: "/blog/trump-psychedelic-executive-order-maine-psilocybin-2026" },
      { name: "Ibogaine in the federal executive order", href: "/blog/ibogaine-federal-executive-order-maine-2026" },
      { name: "Maine cannabis regulations guide", href: "/guides/maine-cannabis-regulations" },
    ],
  },
  {
    date: "2026-07-26",
    slug: "maine-cannabis-delivery-license-framework",
    title: "Maine delivery guides — nonexistent courier license and GPS mandate removed",
    severity: "critical",
    category: "compliance",
    what_was_wrong:
      "Multiple guides said Maine required a separate OCP cannabis courier or delivery license, described a courier endorsement for dispensaries, asserted a state GPS-vehicle mandate, and presented courier as an OCP license category. The delivery business guide also included unsupported fee, timeline, financial, and service-area claims. Those statements could cause patients, consumers, and operators to rely on a licensing category that does not exist.",
    what_is_correct:
      "28-B M.R.S. §504(9) authorizes specified existing adult-use licensees—cannabis stores, tier 1 and tier 2 cultivation facilities, nursery cultivation facilities, and products manufacturing facilities—to deliver consumer orders within their license authority. Current 18-691 C.M.R. ch. 30 requires licensee-controlled ordering, trained and credentialed employees, age and identity checks, a sales delivery manifest, an enclosed locked vehicle area, insurance, a manufacturer-installed alarm, tracking-system closeout, and other controls; it does not create a standalone courier license or GPS mandate, and cannabis stores may not use a third-party delivery service. Medical delivery is governed separately by Title 22, chapter 558-C and authorized medical-program conduct, not a general courier license.",
    verified_via: [
      { label: "28-B M.R.S. §504(9)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec504.html" },
      { label: "18-691 C.M.R. ch. 30 (effective 2024-11-06)", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf" },
      { label: "OCP adult-use rules and statutes", url: "https://www.maine.gov/dafs/ocp/adult-use/rules-statutes" },
      { label: "Title 22, chapter 558-C", url: "https://legislature.maine.gov/statutes/22/title22ch558-Csec0.html" },
      { label: "OCP medical-use rules and statutes", url: "https://www.maine.gov/dafs/ocp/medical-use/rules-statutes" }
    ],
    published_in: [
      { name: "Maine cannabis delivery rules", href: "/guides/maine-cannabis-delivery-rules" },
      { name: "Cannabis delivery business guide", href: "/blog/maine-cannabis-delivery-business-guide-2026" },
      { name: "Medical patient delivery guide", href: "/blog/maine-medical-patient-delivery-services-2026" },
      { name: "Cannabis business FAQ", href: "/guides/faq" },
      { name: "Great Atlantic Puffin Company guide", href: "/guides/great-atlantic-puffin-company" },
      { name: "Landrace Cannabis Casco guide", href: "/guides/landrace-cannabis-casco" },
      { name: "420 Mules Bar Harbor guide", href: "/guides/420-mules-bar-harbor" },
      { name: "Newsletter archive", href: "/newsletter" },
      { name: "OCP license map", href: "/guides/maine-ocp-license-map" },
      { name: "Cannabis POS comparison", href: "/guides/maine-cannabis-pos-comparison" },
      { name: "Cannabis wholesale guide", href: "/guides/maine-cannabis-wholesale-guide" },
    ],
  },
  {
    date: "2026-07-26",
    slug: "maine-cannabis-waste-management-framework",
    title: "Cannabis waste guide — nonexistent handler license and obsolete retention rule removed",
    severity: "critical",
    category: "compliance",
    what_was_wrong:
      "The waste guide said every cannabis waste handler needed a Maine cannabis waste-handling license, presented a universal three-year retention period, treated every product-contact item as cannabis waste, and supplied disposal and hazardous-waste instructions without distinguishing OCP cannabis controls from DEP solid-, hazardous-, universal-, and wastewater rules.",
    what_is_correct:
      "Current 18-691 C.M.R. ch. 30 §4 requires nonhazardous cannabis waste leaving an establishment to be rendered unusable by grinding and mixing it to at least 50% non-cannabis waste by volume, unless OCP approves an alternate method in the facility plan. The rule contains limited trichome-free plant-material exceptions, requires sample collectors to return samples for wasting, and treats plant material as nonhazardous unless toxic, flammable, or listed under DEP Chapter 850. There is no general cannabis waste-handler license. DEP licensing depends on the waste stream and activity. Chapter 30's general business-record rule is the current tax year plus six preceding tax years unless another provision applies.",
    verified_via: [
      { label: "18-691 C.M.R. ch. 30 (effective 2024-11-06)", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/18-691%20CMR%20Ch%2030%20Final.pdf" },
      { label: "OCP adult-use rules and statutes", url: "https://www.maine.gov/dafs/ocp/adult-use/rules-statutes" },
      { label: "Maine DEP hazardous and universal waste program", url: "https://www.maine.gov/dep/waste/hazardouswaste/index.html", note: "Reports amended hazardous-waste rules effective 2026-07-07" },
      { label: "DEP cannabis-sector environmental guidance (archived)", url: "https://www.maine.gov/dep/sustainability/compost/archive/depcannabiswaste.pdf" }
    ],
    published_in: [
      { name: "Cannabis waste management guide", href: "/guides/maine-cannabis-waste-management" },
    ],
  },
  {
    date: "2026-07-26",
    slug: "maine-cannabis-zoning-local-authorization",
    title: "Cannabis zoning guide — §402 sequence and school buffer corrected",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "The zoning guide attributed municipal opt-in and school siting to 28-B M.R.S. §301, blurred conditional licensure with local approval, and mixed unsupported nationwide-style zoning assumptions into Maine operator guidance. The sitewide FAQ separately put local authorization before OCP conditional licensure and described a 300-foot entrance-to-entrance school buffer.",
    what_is_correct:
      "28-B M.R.S. §402 controls local authorization within municipalities. OCP conditional licensure comes before a person may request local authorization; the applicant then obtains applicable municipal approvals before returning to OCP for active licensure. The statutory school buffer is 1,000 feet property line to property line, and a municipality may adopt a shorter distance only down to 500 feet. Medical establishments require a separate Title 22 and municipal analysis.",
    verified_via: [
      { label: "28-B M.R.S. §402", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec402.html" },
      { label: "OCP adult-use application process", url: "https://www.maine.gov/dafs/ocp/adult-use/application-process" },
      { label: "OCP municipal resources", url: "https://www.maine.gov/dafs/ocp/resources/municipal-resources" }
    ],
    published_in: [
      { name: "Maine cannabis zoning requirements", href: "/guides/maine-cannabis-zoning-requirements" },
      { name: "Maine cannabis FAQ", href: "/guides/faq" },
      { name: "Founder's roadmap", href: "/download/roadmap" },
    ],
  },
  {
    date: "2026-07-26",
    slug: "standish-dispensary-guide-adult-use-status",
    title: "Standish guide — false adult-use opt-in and operator-opportunity claims removed",
    severity: "critical",
    category: "city-guide",
    what_was_wrong:
      "The Standish guide said the town had opted in to cannabis retail, encouraged new adult-use operations and a regional delivery hub, and published unsupported rent, population-comparison, and competition claims. It did not distinguish Standish's municipal adult-use prohibition from the medical program or identify the selling program behind Lakewood Cannabis.",
    what_is_correct:
      "Standish Code §220-3(A)–(C) prohibits the listed adult-use retail marijuana establishments, including social clubs, stores, product manufacturing facilities, and testing facilities, while stating that the chapter is not intended to prohibit medical use. Lakewood Cannabis's official Standish page describes a medical cannabis store at 234 Northeast Road, and OCP's June 1, 2026 establishment file lists active Standish medical registration DSP184. Any delivery must be tied to the responsible authorized medical registrant or an adult-use licensee acting within Title 28-B; there is no standalone courier license.",
    verified_via: [
      { label: "Town of Standish Code §220-3(A)–(C)", url: "https://ecode360.com/32867669" },
      { label: "Lakewood Cannabis — Standish store", url: "https://lakewood-cannabis.com/standish-store/" },
      { label: "OCP medical-use establishment file — June 1, 2026", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Maine_Medical_Use_Establishments_2026_06_01.csv", note: "Active Standish registration DSP184" }
    ],
    published_in: [
      { name: "Standish dispensary guide", href: "/guides/standish-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-26",
    slug: "buxton-dispensary-guide-registry-reconciliation",
    title: "Buxton guide — unsupported hours, delivery area, and registry certainty corrected",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "The Buxton guide published unsupported Hidden Greens hours, claimed a specific delivery area, supplied estimated drive distances and nearest-store claims, and framed the town as an adult-use market opportunity without reconciling OCP's separate medical-establishment, caregiver, and adult-use datasets.",
    what_is_correct:
      "Hidden Greens's official page advertises a medical storefront at 370 Narragansett Trail and publishes (207) 298-9111, but no store hours or Buxton-specific delivery area. OCP's June 1, 2026 medical-establishment snapshot lists active dispensary DSP159 under Caberski Industries LLC / Hidden Greens with Buxton as the license city; the snapshot does not publish a street address. OCP's separate caregiver file lists The Corner Store (CGR28664) with Buxton as retail town and Caberski Industries/Hidden Greens caregiver registration CGR26972 with South Berwick as retail town. The guide now reconciles both medical datasets, directs readers to verify the responsible live registration, and notes that OCP's June adult-use file has no Buxton row.",
    verified_via: [
      { label: "Hidden Greens — official Buxton location page", url: "https://hiddengreens.com/buxton/" },
      { label: "OCP medical-use applicant and registrant search", url: "https://www.maine.gov/dafs/ocp/open-data/medical-use/registrant-search", note: "June 1, 2026 establishment record DSP159 and separate caregiver records" },
      { label: "OCP adult-use applicant and licensee search", url: "https://www.maine.gov/dafs/ocp/open-data/adult-use/licensee-search" },
      { label: "Town of Buxton Zoning Ordinance, Article 11", url: "https://www.buxton.me.us/uploads/art11.2025.pdf" }
    ],
    published_in: [
      { name: "Buxton dispensary guide", href: "/guides/buxton-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-16",
    slug: "maine-ocp-testing-rule-watch-2026",
    title: "Testing and edibles guides — proposed 2026 OCP rulemaking separated from current requirements",
    severity: "material",
    category: "regulation",
    what_was_wrong:
      "Several guides described a universal full testing panel for every adult-use product or edible and treated destruction as the automatic outcome of any failed test. The regulations guide also referred to unspecified 2026 testing updates as already effective. An intermediate correction then incorrectly described the edible concentrate-input testing exception as proposal-only even though P.L. 2025, ch. 764 made it effective April 19, 2026. Two consumer pages also continued to describe a universal contaminant panel for every finished edible. Those summaries did not correctly reconcile current statute, OCP's implementation guidance, product matrix, final form, prior input testing, and Chapter 40's analyte-specific retest and remediation pathways.",
    what_is_correct:
      "OCP's July 2026 Chapter 5 and Chapter 40 documents are proposals, not effective rules. Separately, 28-B M.R.S. § 605(4), as amended by P.L. 2025, ch. 764 effective April 19, 2026, already provides the edible concentrate-input testing exception when § 605's prior-testing, documentation, and tracking conditions are met, while preserving THC-potency, homogeneity, and cannabinoid-profile testing under § 602(1)(F). OCP's April 28, 2026 implementation guidance applies the exception effective immediately: qualifying finished edibles are not subject to additional mandatory contaminant testing, while THC-potency, cannabinoid-profile, and homogeneity testing remain mandatory. The draft Chapter 40 would incorporate that statutory exception and would add the higher-result labeling method for two passing potency-retest samples. Other current compliance details still follow the final Chapter 40 rule effective November 6, 2024, later controlling statutes, and OCP guidance until OCP adopts replacement text and publishes an effective date. Testing and failed-batch disposition depend on current statute, product matrix, input-testing history, failed analyte, and the applicable retest or remediation pathway.",
    verified_via: [
      { label: "P.L. 2025, ch. 764 (effective 2026-04-19)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1760&snum=131", note: "Session law amending 28-B M.R.S. § 605(4)" },
      { label: "28-B M.R.S. § 605(4)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec605.html" },
      { label: "28-B M.R.S. § 602(1)(F)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec602.html" },
      { label: "OCP April 2026 implementation guidance (PDF)", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/OCP%20Guidance%20for%20Mandatory%20Testing%20of%20Adult%20Use%20Edibles%20April%202026.pdf" },
      { label: "OCP rulemaking docket (proposed rules)", url: "https://www.maine.gov/dafs/ocp/adult-use/rules-statutes/rulemaking/proposed-rules" },
      { label: "Current 18-691 CMR Chapter 40 (effective 2024-11-06)", url: "https://www.maine.gov/dafs/ocp/adult-use/rules-statutes" }
    ],
    published_in: [
      { name: "Cannabis edibles compliance guide", href: "/guides/maine-cannabis-edibles-compliance" },
      { name: "Cannabis product testing guide", href: "/guides/maine-cannabis-product-testing-guide" },
      { name: "Best Edibles in Maine 2026", href: "/blog/best-maine-edibles-2026" },
      { name: "Cannabis edible dose calculator", href: "/guides/cannabis-edible-dose-calculator-maine" },
      { name: "How to read a Maine cannabis COA", href: "/guides/cannabis-coa-maine-how-to-read" },
      { name: "How to read a Maine cannabis COA for terpenes", href: "/blog/how-to-read-maine-cannabis-coa-terpenes-2026" },
      { name: "Cannabis cultivation guide", href: "/guides/maine-cannabis-cultivation-guide" },
      { name: "Cannabis waste management guide", href: "/guides/maine-cannabis-waste-management" },
      { name: "Maine cannabis regulations guide", href: "/guides/maine-cannabis-regulations" },
    ],
  },
  {
    date: "2026-07-05",
    slug: "maine-edible-dose-cap",
    title: "Maine edible dose cap — 5/100 corrected to 10/200",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "Multiple Maine Dispensary Guide pages described the Maine adult-use cannabis edible dose cap as '5mg per serving / 100mg per package' and cited a 'medical program 250mg per package' ceiling. These claims were based on the pre-2023 statutory text of Title 28-B §703(1)(F).",
    what_is_correct:
      "Title 28-B §703(1)(F), as amended by PL 2023, c. 396, §19 (effective 2023), sets the Maine adult-use edible cannabis cap at 10mg THC per single serving and 200mg THC per package, with a 10% allowable variance (floor 0.6 mg, ceiling 5 mg). The Maine medical cannabis program (Title 22 ch. 558-C; 18-691 CMR ch. 2) is provider-discretion and does not impose the same statutory per-package edible cap as the adult-use program; the practical medical ceiling is operator-determined and documented on each product's COA.",
    verified_via: [
      { label: "28-B M.R.S. §703 (current statute text)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec703.html", note: "Section history shows PL 2023 c. 396 §19 amendment" },
      { label: "PL 2023, c. 396 session law", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1090&snum=131" }
    ],
    published_in: [
      { name: "Cannabis Microdosing for Anxiety — Maine Guide", href: "/guides/cannabis-microdosing-anxiety-maine" },
      { name: "Best Edibles in Maine 2026 (blog)", href: "/blog/best-maine-edibles-2026" },
      { name: "RSO in Maine 2026 (blog)", href: "/blog/maine-rso-guide" },
      { name: "Maine Dispensary Guide Consumer Hub", href: "/learn" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "wells-dispensary-guide",
    title: "Wells dispensary guide — opt-in status corrected",
    severity: "critical",
    category: "city-guide",
    what_was_wrong:
      "The Wells guide claimed 'Opt-In Status: YES — Since 2020' for adult-use retail, implied a combined medical and adult-use market with multiple dispensaries.",
    what_is_correct:
      "Per York County Star / Seacoast Online reporting on the June 10, 2025 vote, Wells voters REJECTED Article 17 (adult-use retail) at the polls. Wells is medical-only.",
    verified_via: [
      { label: "York County Star / Seacoast Online (June 2025 election coverage)", url: "https://www.seacoastonline.com/", note: "Article 17 vote coverage from June 10, 2025" },
      { label: "Town of Wells clerk records", url: "https://www.wellstown.org/", note: "May/June 2025 warrant article confirmation" }
    ],
    published_in: [
      { name: "Wells dispensary guide", href: "/guides/wells-dispensary-guide" },
      { name: "Opt-In Tracker — Wells row", href: "/guides/maine-cannabis-opt-in-tracker" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "houlton-dispensary-guide",
    title: "Houlton dispensary guide — operator addresses and license types corrected",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Lifted Cannabis Maine was listed as '78 North St' / '(207) 532-4444' / 'adult-use product line'. Vargas Farm was listed as '35 Military St' / '(207) 532-7000' / medical + adult-use.",
    what_is_correct:
      "Per liftedmaine.com/about, Lifted is at 32 Access Road, Houlton, ME 04730, phone (207) 554-6420, open 8am-6pm daily. Medical Card Required — adult-use not offered. Vargas Farm is at 28 Airport Dr, (207) 405-5256, medical-only.",
    verified_via: [
      { label: "Lifted Cannabis Maine — About page", url: "https://liftedmaine.com/about", note: "Operator's own site, primary source for address/hours/license type" },
      { label: "Vargas Farm Alignable listing", url: "https://www.alignable.com/" },
      { label: "Vargas Farm Facebook page", url: "https://www.facebook.com/" }
    ],
    published_in: [
      { name: "Houlton dispensary guide", href: "/guides/houlton-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "presque-isle-dispensary-guide",
    title: "Presque Isle dispensary guide — operator data corrected; Caribou cross-link fixed",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Full Bloom was '483 Main St / (207) 762-5555'. Royal Leaf was '415 Main St / (207) 762-1000 / Mon-Sat 10am-7pm / Recreational and Medical'. Related Guides link claimed 'Caribou — 5 dispensaries' (drift from session 1).",
    what_is_correct:
      "Full Bloom is at 445 Main St, Presque Isle, ME 04769, (207) 760-7586, hours M-Th 8am-9pm F-Sat 8am-10pm Sun 9am-7pm. Royal Leaf is Adult-Use Only at (207) 561-7667, hours 7am-10pm 365 days. Richardson Remedies address: Bog Road, no house number publicly listed — Caribou is medical-only after September 2024 retail ban. Caribou cross-link is corrected to medical-only with 2 dispensaries.",
    verified_via: [
      { label: "Full Bloom Cannabis (operator site)", url: "https://fullbloomcannabis.com/" },
      { label: "Royal Leaf Pot (operator site)", url: "https://royalleafpot.com/" },
      { label: "The County newspaper (Sept 2024 Caribou retail-ban coverage)", url: "https://thecounty.me/" }
    ],
    published_in: [
      { name: "Presque Isle dispensary guide", href: "/guides/presque-isle-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "windham-dispensary-guide",
    title: "Windham dispensary guide — operator data corrected",
    severity: "material",
    category: "operator-data",
    what_was_wrong:
      "Operator addresses, phones, hours, and license types for Maine's Alternative Caring, JAR Cannabis Co., and Alternative Essence were either missing or unsourced.",
    what_is_correct:
      "Maine's Alternative Caring: 771 Roosevelt Trail, Windham, ME 04062, (207) 572-1603, Mon-Thu 8am-8pm Fri-Sat 9am-9pm Sun 9am-8pm, medical-only (per operator site). JAR: medical at 9 Storm Dr (207) 893-8607 + adult-use at 11 Storm Dr (207) 572-1140, both 8am-8pm. Alternative Essence: 839 Roosevelt Trail, (207) 204-9665, medical at Windham location.",
    verified_via: [
      { label: "Maine's Alternative Caring — Contact page", url: "https://mainesalternativecaring.com/contact" },
      { label: "JAR Cannabis homepage", url: "https://jarcannabis.com/" },
      { label: "Alternative Essence — Windham page", url: "https://altessence.com/" }
    ],
    published_in: [
      { name: "Windham dispensary guide", href: "/guides/windham-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "maine-cannabis-edibles-compliance",
    title: "Edibles compliance guide — statute citation corrected",
    severity: "critical",
    category: "compliance",
    what_was_wrong:
      "The page incorrectly cited 100mg per-package THC cap (actual 200mg), 15% potency variance (actual 10%), and 'LD 1713' / 'PL 2025 c. 390' as the variance authority.",
    what_is_correct:
      "Title 28-B §703(1)(F) caps edibles at 10mg per serving AND 200mg per package (cumulatively). Variance is 10%, not 15%. The variance authority is HP 1367 ≡ LD 1846 (130th Legislature, 2022), codified as PL 2021 c. 558 — NOT LD 1713 and NOT PL 2025 c. 390.",
    verified_via: [
      { label: "28-B M.R.S. §703 (current statute text)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec703.html" },
      { label: "LD 1846 / HP 1367 bill record (130th Legislature)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1846&snum=130", note: "Codified as PL 2021 c. 558" }
    ],
    published_in: [
      { name: "Edibles compliance guide", href: "/guides/maine-cannabis-edibles-compliance" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "caribou-dispensary-guide",
    title: "Caribou dispensary guide — dispensary count corrected",
    severity: "critical",
    category: "city-guide",
    what_was_wrong:
      "The guide claimed '5 adult-use dispensaries' for Caribou.",
    what_is_correct:
      "Caribou is medical-only after the September 2024 retail ban. 2 medical dispensaries remain. The County newspaper archives capture the vote.",
    verified_via: [
      { label: "The County newspaper (Sept 2024 retail-ban coverage)", url: "https://thecounty.me/" },
      { label: "Maine OCP licensee map", url: "https://www.maine.gov/dafs/ocp/adult-use/licensing/licensee-map" }
    ],
    published_in: [
      { name: "Caribou dispensary guide", href: "/guides/caribou-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "maine-metrc-compliance-guide",
    title: "Metrc compliance guide — bill session year corrected",
    severity: "material",
    category: "regulation",
    what_was_wrong:
      "LD 1847 was referenced with '2026' session attribution for the medical Metrc extension proposal.",
    what_is_correct:
      "LD 1847 is the 131st Legislature (2023-24) bill 'An Act to Institute Testing and Tracking of Medical Use Cannabis and Cannabis Products Similar to Adult Use Cannabis and Cannabis Products.' It is NOT a 2026 bill.",
    verified_via: [
      { label: "LD 1847 bill record (131st Legislature)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1847&snum=131" }
    ],
    published_in: [
      { name: "Metrc compliance guide", href: "/guides/maine-metrc-compliance-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "maine-cannabis-business-insurance",
    title: "Insurance page — Surety Bond vs Insurance callout corrected",
    severity: "material",
    category: "compliance",
    what_was_wrong:
      "Callout stated 'OCP does not require general insurance but does enforce surety bond requirements'.",
    what_is_correct:
      "Maine OCP licensing rule requires proof of financial capacity — typically demonstrated by the surety bond OR cash/line of credit. Insurance IS required for the licensed operation generally (commercial general liability per local ordinance; workers comp per Maine employment law). The two are different regulatory concepts and not interchangeable.",
    verified_via: [
      { label: "28-B M.R.S. §703-A (proof of financial capacity)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec703-A.html" },
      { label: "Maine Bureau of Insurance bulletin on cannabis operations", url: "https://www.maine.gov/pfr/insurance/" },
      { label: "26 M.R.S. §813 (workers compensation)", url: "https://legislature.maine.gov/statutes/26/title26sec813.html" }
    ],
    published_in: [
      { name: "Business insurance guide", href: "/guides/maine-cannabis-business-insurance" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "maine-cannabis-vertical-integration",
    title: "Vertical integration guide — uncited bill citations given session references",
    severity: "material",
    category: "regulation",
    what_was_wrong:
      "Bare 'LD 104' and 'LD 1847' references without session/year attribution, making them unverifiable.",
    what_is_correct:
      "LD 104 (132nd Legislature, 2025-26) = 'An Act to Protect the Health of Medical Cannabis Patients and Streamline the Mandatory Testing of Cannabis.' LD 1847 (131st Legislature, 2023-24) = 'An Act to Institute Testing and Tracking of Medical Use Cannabis.' Both verified through legislature.maine.gov. Each citation now links to its bill record.",
    verified_via: [
      { label: "LD 104 bill record (132nd Legislature)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=104&snum=132" },
      { label: "LD 1847 bill record (131st Legislature)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1847&snum=131" }
    ],
    published_in: [
      { name: "Vertical integration guide", href: "/guides/maine-cannabis-vertical-integration" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "milo-dexter-dispensary-guides",
    title: "Milo & Dexter guides — stale cross-reference to Dover-Foxcroft corrected",
    severity: "minor",
    category: "cross-reference",
    what_was_wrong:
      "Both Milo and Dexter guides referenced 'Dab Bar operating since 2020' for Dover-Foxcroft, despite the Dover-Foxcroft guide itself retracting that claim (operator domain parked).",
    what_is_correct:
      "Cross-references now link to the Dover-Foxcroft guide, which says the dispensary count is currently 'uncertain' per recent spot-checking.",
    verified_via: [
      { label: "Dover-Foxcroft dispensary guide (internal status note)", url: "/guides/dover-foxcroft-dispensary-guide" }
    ],
    published_in: [
      { name: "Milo dispensary guide", href: "/guides/milo-dispensary-guide" },
      { name: "Dexter dispensary guide", href: "/guides/dexter-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "indoor-cannabis-grow-setup-maine-cost-2026",
    title: "Indoor grow blog post — LD 555 misattributed as 'the adult-use cannabis act'",
    severity: "material",
    category: "regulation",
    what_was_wrong:
      "Post stated 'Maine Title 28-B (LD 555, adult-use cannabis) governs personal home cultivation' — conflating the 2023 home-cultivation amendment with the foundational adult-use act itself.",
    what_is_correct:
      "Title 28-B is the codification of the 2016 Question 1 ballot initiative (the Cannabis Legalization Act), implemented via P.L. 2017 c. 409. LD 555 (131st Legislature, 2023, P.L. 2023 c. 220) is the specific amendment that raised the mature home-cultivation plant cap from 3 to 6 by amending Title 28-B §1501-1502. The LD 555 bill is correctly described as 'An Act to Increase the Number of Mature Plants Allowed for the Home Cultivation of Cannabis.' Same post also cited LD 799 (2017) without session attribution — that bill is 128th Legislature, P.L. 2017 c. 5.",
    verified_via: [
      { label: "LD 555 bill record (131st Legislature)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=555&snum=131" },
      { label: "LD 799 bill record (128th Legislature)", url: "https://legislature.maine.gov/legis/bills/bills_128th/billtexts/HP057901.asp" },
      { label: "OCP enacted-legislation memo (131st Legislature)", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Memoranda%20Enacted%20Cannabis-related%20Legislation%20%E2%80%93%20First%20Regular%20and%20Special%20Sessions%20of%20the%20131st%20Legislature.pdf" }
    ],
    published_in: [
      { name: "Indoor cannabis grow setup guide", href: "/blog/indoor-cannabis-grow-setup-maine-cost-2026" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "maine-cannabis-gray-market-ocp-enforcement-2026",
    title: "Gray-market enforcement blog post — fabricated LD 1995 caregiver citation",
    severity: "critical",
    category: "regulation",
    what_was_wrong:
      "FAQ answer claimed 'The 2024 legislation (LD 1995) modestly tightened the [caregiver] framework' — citing a bill number that does not exist as a cannabis caregiver bill.",
    what_is_correct:
      "LD 1995 (131st Legislature, SP 820) is 'An Act to Bolster Maine's Workforce and Economy by Increasing Assistance for Parents Pursuing Education and Employment and by Indexing Unemployment Benefits to the Unemployment Rate' — a workforce/UI-benefits bill that was reported Ought Not to Pass on January 30, 2024 and never enacted. It has no cannabis content. The actual 2023-24 caregiver framework tightening was P.L. 2023 c. 365 ('An Act to Sustain the Medical Use of Cannabis Program,' 131st) plus the broader P.L. 2023 c. 679 (LD 40, 'An Act to Protect Liberty and Advance Justice in the Administration and Enforcement of the Cannabis Legalization Act and the Maine Medical Use of Cannabis Act').",
    verified_via: [
      { label: "LD 1995 bill record (131st Legislature, ONTP)", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=1995&snum=131" },
      { label: "P.L. 2023 c. 365 — caregiver program sustain act", url: "https://legislature.maine.gov/legis/bills/display_ps.asp?LD=240&snum=131" },
      { label: "OCP enacted-legislation memo (2nd Reg Session, 131st)", url: "https://www.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/Enacted%20Cannabis-related%20Legislation%20Memo%20%E2%80%93%202nd%20Regular%20Session%20of%20the%20131st%20Legislature.pdf" }
    ],
    published_in: [
      { name: "Maine cannabis gray-market enforcement analysis", href: "/blog/maine-cannabis-gray-market-ocp-enforcement-2026" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "bridgton-denmark-limerick-dispensary-guides",
    title: "Town guides — three 'since YYYY' operator claims cited without primary source",
    severity: "minor",
    category: "city-guide",
    what_was_wrong:
      "Three town guides cited operator-founding dates and ordinance-effective dates without primary-source attribution: Bridgton ('Canuvo, established in Maine since 2011'), Denmark ('Prohibited by ordinance since 2017'), Limerick ('Founding Farmers has operated at 16 Main Street since 2021').",
    what_is_correct:
      "Each claim is factually correct per primary sources, but the citations themselves weren't linked. Bridgton Canuvo: canuvo.org/about-us confirms Glenn Peterson founded the company in 2011 as one of Maine's eight original medical-license holders. Denmark: ordinance PDF at denmarkmaine.org confirms adoption date March 28, 2017. Limerick: ffmaine.com About page states 'Founded in 2021.' All three are now hyperlinked inline.",
    verified_via: [
      { label: "Canuvo — About Us", url: "https://canuvo.org/about-us", note: "Confirms 2011 founding by Glenn Peterson" },
      { label: "Town of Denmark ordinance PDF (adopted 2017-03-28)", url: "https://denmarkmaine.org/" },
      { label: "Founding Farmers Maine — About page", url: "https://ffmaine.com/", note: "Confirms 2021 founding" }
    ],
    published_in: [
      { name: "Bridgton dispensary guide", href: "/guides/bridgton-dispensary-guide" },
      { name: "Denmark dispensary guide", href: "/guides/denmark-dispensary-guide" },
      { name: "Limerick dispensary guide", href: "/guides/limerick-dispensary-guide" },
    ],
  },
  {
    date: "2026-07-04",
    slug: "naples-norway-lovell-waterford-dispensary-guides",
    title: "Four 'Unclear' town guides — speculative opt-in hedging replaced with primary-source framing",
    severity: "material",
    category: "city-guide",
    what_was_wrong:
      "Four town guides (Naples, Norway, Lovell, Waterford) used speculative hedging language ('Likely opted in', 'probably not opted in', 'Unclear') to describe their municipal opt-in status. None of the four appears on either the MDG Opt-In Tracker's 35-town opt-in list or its 10-town opted-out list as of April 2026. The speculative framing invited an auditor to ask 'on what basis?' — and the answer was 'we guessed.' Additionally, the Naples guide carried a 'Naples Opportunity' section framed for B2B operators on what is otherwise a B2C consumer-facing guide, and a 'Naples Town Context for Operators' H2 that emphasized operator-location viability rather than resident information.",
    what_is_correct:
      "All four guides now use the unified factual framing: 'Not documented — absent from MDG Opt-In Tracker (April 2026).' The body text points readers to the OCP municipal authorization list as the definitive source, links directly to the OCP opt-in notification form (maine.gov/dafs/ocp), and cites Title 28-B §201 as the statutory basis for the opt-in requirement. Naples' 'Opportunity' section was replaced with a consumer-facing 'Where Naples Residents Currently Access Cannabis' section. The 'Naples Town Context for Operators' H2 was renamed to 'Naples Town Context' and the operator-opportunity framing was stripped while preserving the demographic data.",
    verified_via: [
      { label: "MDG Opt-In Tracker (35 opted-in + 10 opted-out, April 2026)", url: "/guides/maine-cannabis-opt-in-tracker" },
      { label: "28-B M.R.S. §201 (opt-in statutory basis)", url: "https://legislature.maine.gov/statutes/28-B/title28-Bsec201.html" },
      { label: "OCP municipal opt-in notification form", url: "https://www.maine.gov/dafs/ocp/" }
    ],
    published_in: [
      { name: "Naples dispensary guide", href: "/guides/naples-dispensary-guide" },
      { name: "Norway dispensary guide", href: "/guides/norway-dispensary-guide" },
      { name: "Lovell dispensary guide", href: "/guides/lovell-dispensary-guide" },
      { name: "Waterford dispensary guide", href: "/guides/waterford-dispensary-guide" },
    ],
  },
  {
    "date": "2026-12-14",
    "slug": "market-stats-tax-and-license-tables",
    "title": "Market Stats: medical retail tax and historical tables",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "Market Stats treated caregiver retail sales as tax-exempt, attributed a tax decline to those sales, and misstated earlier seed excise and several license or provider table labels and counts.",
    "what_is_correct": "Caregiver retail sales are generally taxable; qualifying resale is separate. OCP reports a 5.2% decline in estimated medical sales-tax deposits without identifying a cause. The prior seed rate was $0.30; current rate is $0.20.",
    "verified_via": [
      {
        "label": "Maine Revenue Services tax rates",
        "url": "https://www1.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"
      },
      {
        "label": "OCP 2025 Medical Annual Report",
        "url": "https://www.legislature.maine.gov/doc/12333#page=17"
      },
      {
        "label": "36 M.R.S. §4923",
        "url": "https://legislature.maine.gov/statutes/36/title36sec4923-2.html"
      },
      {
        "label": "OCP 2025 Adult Use Annual Report",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/2025%20AUCP%20Annual%20Report.pdf#page=7"
      }
    ],
    "published_in": [
      {
        "name": "Market Stats",
        "href": "/market-stats"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "market-analysis-reporting-periods",
    "title": "Market Analysis: reporting periods, patient counts and local rules",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The guide combined different sales years into one 2025 total, gave an unsupported count of active medical patients and misstated the default school setback.",
    "what_is_correct": "2025 adult-use sales and medical certifications are separate measures. Printed certifications include reprints. The adult-use school setback is 1,000 feet by default, with a minimum of 500 feet where a municipality adopts a shorter distance.",
    "verified_via": [
      {
        "label": "OCP 2025 Adult Use Annual Report",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/2025%20AUCP%20Annual%20Report.pdf"
      },
      {
        "label": "OCP printed patient certifications",
        "url": "https://www.legislature.maine.gov/doc/12333#page=5"
      },
      {
        "label": "28-B M.R.S. §402",
        "url": "https://www.mainelegislature.org/legis/statutes/28-B/title28-Bsec402.html"
      }
    ],
    "published_in": [
      {
        "name": "Market Analysis",
        "href": "/guides/maine-cannabis-market"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "operator-cost-metrc-and-municipal-share",
    "title": "Operator Cost Update: Metrc effective dates and fund share",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The guide dated the monthly fee increase to May and gave the fund transfer share as 6%. It also presented the cultivation transfer exemption without the conflicting statutory text.",
    "what_is_correct": "Tag prices changed May 1; the monthly fee rose December 3. The fund receives 9% of each of the specified adult-use tax streams, down from 12%. The statutory compilation shows conflicting versions of §4923(7), including a nursery exception in one.",
    "verified_via": [
      {
        "label": "OCP October 22 Metrc notice",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/OCP%20October%20Update%20on%20New%20Adult%20Use%20Inventory%20Tracking%20Features%20and%20Pricing.pdf"
      },
      {
        "label": "OCP April 2 Metrc notice",
        "url": "https://www1.maine.gov/dafs/ocp/sites/maine.gov.dafs.ocp/files/inline-files/An%20Update%20from%20OCP%20on%20Upcoming%20Adult%20Use%20Inventory%20Tracking%20System%20Features%20and%20Price%20Changes.pdf"
      },
      {
        "label": "36 M.R.S. §1818",
        "url": "https://legislature.maine.gov/statutes/36/title36sec1818-2.html"
      },
      {
        "label": "36 M.R.S. §4925",
        "url": "https://legislature.maine.gov/statutes/36/title36sec4925-2.html"
      },
      {
        "label": "36 M.R.S. §4923",
        "url": "https://legislature.maine.gov/statutes/36/title36sec4923-2.html"
      }
    ],
    "published_in": [
      {
        "name": "Operator Cost Update",
        "href": "/guides/maine-cannabis-2026-operator-cost-update"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "dispensary-costs-metrc-and-budget-assumptions",
    "title": "Startup Costs: vendor fees and budgeting assumptions",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The guide described $300–$500 as a Metrc monthly subscription, said the fee was bundled with state licensing, and gave unsupported statewide revenue, budget and break-even estimates.",
    "what_is_correct": "Metrc lists the monthly support fee at $45 effective December 3, 2026. Tags, point-of-sale software and integration are separate. Use state and current local fees plus site-specific quotes instead of statewide projections.",
    "verified_via": [
      {
        "label": "Metrc Bulletin 71",
        "url": "https://www.metrc.com/wp-content/uploads/2026/10/ME-IB-71-Monthly-Support-Fees-Update.pdf"
      },
      {
        "label": "Maine OCP fees",
        "url": "https://www1.maine.gov/dafs/ocp/resources/faq"
      }
    ],
    "published_in": [
      {
        "name": "Startup Costs",
        "href": "/guides/maine-dispensary-costs"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "slug": "market-stats-licensing-and-cross-state-charts",
    "title": "Market Stats: license types and tax comparisons",
    "severity": "material",
    "category": "operator-data",
    "what_was_wrong": "The overview treated establishment types as cultivation tiers. Charts drew price conclusions from different measures and ranked unlike state tax rates.",
    "what_is_correct": "Maine lists establishment types and cultivation tiers separately. Maine's adult-use retail sales tax and cultivation excise apply to different transactions and cannot be described as a combined 14% rate. The page no longer ranks unlike tax rates or infers a retail price discount.",
    "verified_via": [
      {
        "label": "28-B M.R.S. §201",
        "url": "https://www.mainelegislature.org/legis/statutes/28-B/title28-Bsec201.html"
      },
      {
        "label": "28-B M.R.S. §301",
        "url": "https://legislature.maine.gov/statutes/28-B/title28-Bsec301.html"
      },
      {
        "label": "Maine Revenue Services rates",
        "url": "https://www1.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"
      }
    ],
    "published_in": [
      {
        "name": "Market Stats",
        "href": "/market-stats"
      }
    ]
  },
];

// ---------------------------------------------------------------------------
// Display metadata — used by the HTML page's severity/category chips.
// Exported so a future XML/JSON feed can render them too.
// ---------------------------------------------------------------------------
export const SEVERITY_META: Record<
  Severity,
  { label: string; tone: string; description: string }
> = {
  critical: {
    label: 'Critical',
    tone: 'severity-critical',
    description: 'A material fact was wrong in a way that could mislead a reader acting on the page. YMYL impact.'
  },
  material: {
    label: 'Material',
    tone: 'severity-material',
    description: 'A fact was wrong but unlikely to drive an irreversible reader decision.'
  },
  minor: {
    label: 'Minor',
    tone: 'severity-minor',
    description: 'A navigational, formatting, or cross-reference issue. No fact in the body text was wrong.'
  }
};

export const CATEGORY_META: Record<
  Category,
  { label: string; tone: string }
> = {
  regulation: { label: 'Regulation / Statute', tone: 'cat-regulation' },
  compliance: { label: 'Compliance Guide', tone: 'cat-compliance' },
  'city-guide': { label: 'City Guide', tone: 'cat-city' },
  'operator-data': { label: 'Operator Data', tone: 'cat-operator' },
  'cross-reference': { label: 'Cross-reference', tone: 'cat-xref' }
};

// ---------------------------------------------------------------------------
// Derived counts (used by hero strip on the HTML page).
// ---------------------------------------------------------------------------
export function getCorrectionCounts(corrections: Correction[] = CORRECTIONS) {
  return corrections.reduce(
    (acc, c) => {
      acc.severity[c.severity]++;
      acc.category[c.category]++;
      return acc;
    },
    {
      severity: { critical: 0, material: 0, minor: 0 },
      category: { regulation: 0, compliance: 0, 'city-guide': 0, 'operator-data': 0, 'cross-reference': 0 }
    }
  );
}

// ---------------------------------------------------------------------------
// Latest entry date (newest first) — drives the "How to use this page"
// reader cutoff. Kept here so the .astro and the RSS feed share one
// source of truth.
// ---------------------------------------------------------------------------
export const LATEST_CORRECTION_DATE = CORRECTIONS[0]?.date ?? '';