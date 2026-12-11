export type HeroKind = "portfolio" | "loan-tape" | "bank-monitor" | "cashflow" | "exposure" | "benchmark";
export type PracticeKind =
  | "index-slider"
  | "pool-toggle"
  | "market-monitor"
  | "cecl-stress"
  | "prepay-slider"
  | "book-toggle"
  | "state-benchmark";

type Link = { title: string; body: string; href: string };

export type Solution = {
  slug: string;
  title: string;
  body: string;
  applications: string[];
  value: string;
  eyebrow: string;
  headline: [string, string];
  lead: [string, string];
  cta: string;
  hero: HeroKind;
  challenge: { eyebrow: string; heading: string; body: string[] };
  uses: { eyebrow?: string; title: string; body: string }[];
  practice: { heading: string; body: string; takeaway: string; kind: PracticeKind };
  integration: { heading: string; steps: { title: string; body: string }[] };
  evidence: { figure: string; finding: string; source: string; href: string };
  insights: Link[];
  close: { heading: string; body: string };
};

const blog = "/insights";

export const solutions: Solution[] = [
  {
    slug: "residential-credit",
    title: "Mortgage REITs & Credit Funds",
    body: "Supports acquisition analysis and portfolio risk assessment with geographic default and prepayment indices.",
    applications: ["Acquisition analysis", "Portfolio risk", "Life of Loan · Prospective"],
    value: "Investment selection and portfolio risk",
    eyebrow: "Residential credit intelligence",
    headline: ["See beyond the borrower.", "Invest with a clearer view of risk."],
    lead: [
      "Evaluate residential mortgage investments with forward-looking intelligence on local housing markets, default risk and prepayment behavior.",
      "ForeScore complements existing investment models, bringing geographic precision to investment selection and portfolio risk assessment.",
    ],
    cta: "Request sample data",
    hero: "portfolio",
    challenge: {
      eyebrow: "The investment challenge",
      heading: "The same credit profile can carry a different investment risk.",
      body: [
        "Residential mortgage portfolios are exposed to thousands of local economies, each with different housing supply, employment conditions and collateral value trajectories.",
        "Aggregate metrics such as weighted FICO and LTV describe the borrowers in a portfolio. Location describes the economy those borrowers depend on: whether local employment is softening, housing supply is rising or home prices have moved ahead of incomes.",
        "ForeScore helps investment teams distinguish these geographic differences when evaluating expected losses, cash flows and relative value.",
      ],
    },
    uses: [
      {
        title: "Supports portfolio valuation",
        body: "Incorporate geographic default and prepayment intelligence into existing mortgage valuation frameworks.",
      },
      {
        title: "Investment selection",
        body: "Differentiate residential mortgage assets based on forward-looking local economic conditions.",
      },
      {
        title: "Concentration risk",
        body: "Identify geographic exposures that may be hidden by aggregate portfolio credit metrics.",
      },
      {
        title: "Relative value analysis",
        body: "Evaluate differences in underlying mortgage risk across investment opportunities with comparable borrower characteristics.",
      },
    ],
    practice: {
      heading: "Similar credit characteristics. Different risk profiles.",
      body: "Comparable borrower characteristics can conceal materially different geographic risk exposures. ForeScore provides an additional dimension of intelligence when assessing residential credit investments.",
      takeaway: "For an investment committee, the difference between Portfolio A and Portfolio B is a question of where the loans sit. ForeScore brings that question into the same framework as the rest of the credit analysis.",
      kind: "index-slider",
    },
    integration: {
      heading: "Designed to complement your investment infrastructure.",
      steps: [
        { title: "Match", body: "Associate mortgage assets with ForeScore indices by ZIP code and origination vintage." },
        { title: "Integrate", body: "Incorporate geographic risk intelligence into existing credit and cash-flow models." },
        { title: "Evaluate", body: "Assess portfolio exposures, valuation sensitivities and investment opportunities." },
      ],
    },
    evidence: {
      figure: "380 bp",
      finding:
        "Applying ForeScore to a 37-million-loan mortgage dataset improved pool valuation by up to 380 basis points.",
      source: "ForeScore: A New Frontier in Mortgage Risk Assessment",
      href: `${blog}/forescore-mortgage-risk-assessment`,
    },
    insights: [
      {
        title: "Bad News for New Loans, Good News for Old Ones",
        body: "Rising mortgage rates increase default risk for new loans while protecting older vintages, reshaping portfolio risk and CECL reserves.",
        href: `${blog}/rising-mortgage-rates-default-risk`,
      },
      {
        title: "Your Loss History Comes From the Safest Decade on Record",
        body: "Historical mortgage loss data may underestimate future credit risk as deteriorating economic conditions expose vulnerabilities masked by exceptionally favorable markets.",
        href: "/research/historical-loss-data",
      },
    ],
    close: {
      heading: "Understand the risks behind your residential credit investments.",
      body: "Explore how ForeScore can complement your portfolio analytics and investment decision-making.",
    },
  },
  {
    slug: "whole-loan-acquisitions",
    title: "Whole-Loan Buyers & Aggregators",
    body: "Informs geographic due diligence and loan-pool evaluation with life-of-loan ForeScore indices.",
    applications: ["Geographic due diligence", "Loan-pool evaluation", "Life of Loan"],
    value: "Acquisition due diligence and loan pricing",
    eyebrow: "Whole-loan acquisition intelligence",
    headline: ["Know the market", "before you price the loan."],
    lead: [
      "Incorporate forward-looking geographic risk intelligence into residential mortgage acquisitions, due diligence and loan-pool pricing.",
      "Evaluate the local economic conditions behind the collateral before committing capital.",
    ],
    cta: "Request sample data",
    hero: "loan-tape",
    challenge: {
      eyebrow: "The acquisition challenge",
      heading: "Borrower quality is only part of the acquisition decision.",
      body: [
        "Credit scores, loan-to-value ratios and underwriting characteristics provide essential borrower-level information. Future mortgage performance is also shaped by the local economies in which properties are located.",
        "Loan tapes arrive with borrower and property fields already populated. Adding ZIP-level default and prepayment indices turns the same tape into a view of the local markets behind each loan, before bids are submitted.",
        "ForeScore helps acquisition teams evaluate these differences before loans enter their portfolios.",
      ],
    },
    uses: [
      {
        title: "Acquisition due diligence",
        body: "Identify geographic risk concentrations within prospective mortgage pools before purchase.",
      },
      {
        title: "Informs loan pricing",
        body: "Informs loan pricing by adding location-specific default and prepayment indices to existing assumptions.",
      },
      {
        title: "Pool selection",
        body: "Compare prospective acquisitions using standardized geographic risk measures.",
      },
      {
        title: "Adverse selection analysis",
        body: "Investigate geographic risk differences that aggregate underwriting characteristics can obscure.",
      },
    ],
    practice: {
      heading: "What is hiding inside your next loan pool?",
      body: "The two pools appear comparable using traditional credit characteristics. ForeScore reveals a different geographic risk profile for further investigation.",
      takeaway: "Toggle the measures to see how the pools differ across default and prepayment. Each view points diligence toward the loans and markets that merit a closer look before pricing.",
      kind: "pool-toggle",
    },
    integration: {
      heading: "From loan tape to acquisition intelligence.",
      steps: [
        { title: "Match loan data", body: "Associate ZIP codes and origination dates with licensed ForeScore data." },
        { title: "Enrich the loan tape", body: "Add geographic risk indices to existing underwriting and acquisition data." },
        {
          title: "Evaluate the acquisition",
          body: "Incorporate the additional intelligence into pricing, due diligence and pool selection.",
        },
      ],
    },
    evidence: {
      figure: "5×",
      finding:
        "Borrowers with identical credit scores can carry up to five times the default risk depending on where they live.",
      source: "Two Signals Are Better Than One: Why ForeScore Complements Credit Scores",
      href: `${blog}/credit-scores-location-mortgage-risk`,
    },
    insights: [
      {
        title: "Where Will Today’s Mortgage Default?",
        body: "One identical loan placed in every U.S. ZIP code. For the riskiest places, the odds of default run four to five times the national average.",
        href: `${blog}/mortgage-default-risk-by-zip-code`,
      },
      {
        title: "The Local Price Cycle: The Hidden Engine Behind Default Rates",
        body: "Local home price cycles drive equity, negative equity and default risk, so mortgage models need local price paths to get it right.",
        href: `${blog}/local-price-cycle-mortgage-default-risk`,
      },
    ],
    close: {
      heading: "Make geography part of your next acquisition decision.",
      body: "Evaluate how ForeScore can complement your residential mortgage acquisition process.",
    },
  },
  {
    slug: "banking",
    title: "Banks & Credit Unions",
    body: "Enhance CECL loss estimation, stress testing and portfolio monitoring with forward-looking geographic mortgage risk intelligence.",
    applications: [
      "CECL reserve modeling · CCAR stress testing · Concentration risk",
      "Historical · Prospective",
    ],
    value: "Expected losses and portfolio risk",
    eyebrow: "Bank portfolio intelligence",
    headline: ["Reserve for the markets you lend in.", "Monitor risk where it emerges."],
    lead: [
      "Bring forward-looking geographic intelligence to expected credit loss estimation, stress testing and residential mortgage portfolio monitoring.",
      "ForeScore adds a location dimension to the models your credit and finance teams already run, matched to every loan by ZIP code and origination date.",
    ],
    cta: "Request sample data",
    hero: "bank-monitor",
    challenge: {
      eyebrow: "The reserving challenge",
      heading: "Expected losses look forward. Loss history looks back.",
      body: [
        "Expected credit loss frameworks ask institutions to estimate losses over the life of each loan. UFA research suggests that historical mortgage loss data may understate future credit risk as economic conditions change.",
        "Community and regional lenders often concentrate in a defined footprint, so local conditions carry outsized weight. A forward-looking view of those markets helps align reserves, stress scenarios and origination strategy with where risk is heading.",
        "ForeScore gives credit and finance teams a forward-looking, location-specific view of default and prepayment risk for every market in the lending footprint.",
      ],
    },
    uses: [
      {
        eyebrow: "Loss estimation",
        title: "CECL reserve modeling",
        body: "Incorporate forward-looking geographic default and prepayment intelligence into lifetime expected credit loss models and qualitative adjustments.",
      },
      {
        eyebrow: "Scenario analysis",
        title: "CCAR & stress testing",
        body: "Assess geographic mortgage risk under adverse economic scenarios and identify markets contributing disproportionately to stressed portfolio exposure.",
      },
      {
        eyebrow: "Surveillance",
        title: "Portfolio monitoring",
        body: "Track evolving geographic risk across residential mortgage holdings.",
      },
      {
        eyebrow: "Exposure",
        title: "Concentration management",
        body: "Identify exposure to correlated local economic and housing market risks.",
      },
    ],
    practice: {
      heading: "The same book. A different loss estimate.",
      body: "Apply an illustrative lifetime loss rate to five markets. Without geography, estimated losses follow balances. With ForeScore, each market’s default index scales the estimate. Switch to a severely adverse rate to see which markets drive stressed exposure.",
      takeaway: "A reserve that follows balances and a reserve that follows geography are not the same reserve. The index changes both the lifetime loss estimate and which markets contribute to it.",
      kind: "cecl-stress",
    },
    integration: {
      heading: "Built into the models you already run.",
      steps: [
        { title: "Match", body: "Join each residential loan to ForeScore indices by ZIP code and origination date." },
        {
          title: "Integrate",
          body: "Add geographic indices to expected credit loss, stress testing and monitoring models as forward-looking inputs.",
        },
        {
          title: "Monitor",
          body: "Track geographic risk across the footprint and support reserve and concentration decisions.",
        },
      ],
    },
    evidence: {
      figure: "Vintage matters",
      finding:
        "Rising mortgage rates increase default risk for new loans while protecting older vintages, reshaping portfolio risk and CECL reserves.",
      source: "Bad News for New Loans, Good News for Old Ones",
      href: `${blog}/rising-mortgage-rates-default-risk`,
    },
    insights: [
      {
        title: "America’s Housing Market Is Splitting in Two",
        body: "Rising housing supply across the South and Mountain West is eroding the price cushion that protects mortgage lenders.",
        href: `${blog}/housing-supply-mortgage-default-risk`,
      },
      {
        title: "Why Mortgage Default Risk is Local, Not National",
        body: "Mortgage default is a local event, and models built on national averages miss the risks that matter most.",
        href: `${blog}/why-mortgage-default-risk-is-local`,
      },
    ],
    close: {
      heading: "See the markets behind your mortgage book.",
      body: "Explore how ForeScore can complement your expected credit loss, stress testing and portfolio monitoring processes.",
    },
  },
  {
    slug: "structured-finance",
    title: "Investment Banks & RMBS Platforms",
    body: "Provides default and prepayment model inputs for structuring and collateral analysis.",
    applications: ["Default and prepayment model inputs", "Structuring support", "All three perspectives"],
    value: "Securitization and model inputs",
    eyebrow: "Structured finance intelligence",
    headline: ["Model the collateral.", "Then structure the deal."],
    lead: [
      "Provides default and prepayment inputs that complement RMBS structuring, collateral analysis and cash-flow modeling.",
      "ForeScore default and prepayment indices let structuring and analytics teams reflect the local markets behind every pool in the assumptions that drive each tranche.",
    ],
    cta: "Request sample data",
    hero: "cashflow",
    challenge: {
      eyebrow: "The structuring challenge",
      heading: "Every tranche inherits the geography of its collateral.",
      body: [
        "Deal-level default and prepayment assumptions are often set from pool-wide characteristics. The loans underneath sit in many local markets, each moving through its own housing and economic cycle.",
        "Two pools with matching weighted averages can produce different cash-flow profiles when their collateral is concentrated in different local markets. ForeScore helps structuring teams see those differences in the collateral tape itself.",
        "Where collateral is concentrated shapes the timing of defaults and prepayments, and with it the cash flows that reach each part of the capital structure. ForeScore quantifies those local differences for every loan.",
      ],
    },
    uses: [
      {
        title: "Collateral analysis",
        body: "Profile geographic default and prepayment risk across the collateral before a deal is structured.",
      },
      {
        title: "Inputs for cash-flow modeling",
        body: "Incorporate location-specific default and prepayment indices into vector and scenario assumptions.",
      },
      {
        title: "Structuring",
        body: "Inform credit enhancement and tranche sizing discussions with a forward-looking view of collateral risk.",
      },
      {
        title: "Supports RMBS valuation",
        body: "Compare secondary RMBS opportunities using standardized geographic risk measures for the underlying loans.",
      },
    ],
    practice: {
      heading: "How geography moves a prepayment curve.",
      body: "Adjust the prepayment index of a hypothetical collateral pool and watch an illustrative baseline CPR vector respond. A higher index points to faster local prepayment conditions; a lower index, slower.",
      takeaway: "Collateral concentrated in faster-prepaying markets shortens expected cash flows; collateral in slower markets extends them. Reflecting that geography in prepayment vectors informs structuring, pricing and investor analysis.",
      kind: "prepay-slider",
    },
    integration: {
      heading: "From collateral tape to cash-flow assumptions.",
      steps: [
        { title: "Match the collateral", body: "Join loans to ForeScore indices by ZIP code and origination date." },
        {
          title: "Build the vectors",
          body: "Use geographic indices to inform default and prepayment assumptions by loan or cohort.",
        },
        { title: "Run the deal", body: "Evaluate tranche cash flows, credit enhancement and valuation sensitivities." },
      ],
    },
    evidence: {
      figure: "1.7–3.7×",
      finding:
        "Scoring 59 mortgage pools from 2006–07, UFA found local economic risk of 1.7 to 3.7 times the 1990s loss rate.",
      source: "Diversified is Not the Same as Safe",
      href: `${blog}/mortgage-pool-diversification-risk`,
    },
    insights: [
      {
        title: "ForeScore: A New Frontier in Mortgage Risk Assessment",
        body: "Applying ForeScore to a 37-million-loan mortgage dataset improved pool valuation by up to 380 basis points.",
        href: `${blog}/forescore-mortgage-risk-assessment`,
      },
      {
        title: "Your Loss History Comes From the Safest Decade on Record",
        body: "Historical mortgage loss data may underestimate future credit risk as deteriorating economic conditions expose vulnerabilities masked by exceptionally favorable markets.",
        href: "/research/historical-loss-data",
      },
    ],
    close: {
      heading: "Bring geography into your next securitization.",
      body: "Explore how ForeScore can complement your collateral analysis, structuring and cash-flow modeling.",
    },
  },
  {
    slug: "insurance-servicing",
    title: "Mortgage Insurers & Servicers",
    body: "Informs geographic credit and prepayment exposure across insured and serviced portfolios.",
    applications: ["Geographic credit exposure", "Prepayment exposure", "Historical · Prospective"],
    value: "Loss exposure and servicing economics",
    eyebrow: "Insurance & servicing intelligence",
    headline: ["Anticipate claims and runoff,", "market by market."],
    lead: [
      "Identify where mortgage default and prepayment risk are building across insured and serviced portfolios.",
      "ForeScore gives mortgage insurers a forward-looking view of loss exposure and gives servicers a location-specific view of prepayment and servicing economics.",
    ],
    cta: "Request sample data",
    hero: "exposure",
    challenge: {
      eyebrow: "The exposure challenge",
      heading: "Losses and runoff begin in local markets.",
      body: [
        "Mortgage insurance losses depend on where defaults occur and how far collateral values move. Servicing values depend on how quickly loans prepay. Both are shaped by local employment, housing supply and home price cycles.",
        "Insurers carry exposure for the life of each policy, and servicers hold rights whose value depends on how long loans stay on the books. Both benefit from a view of local conditions that extends across the full 30-year horizon of the mortgage.",
        "ForeScore measures default and prepayment risk at the ZIP code level, helping insurers and servicers anticipate changes in performance across their portfolios.",
      ],
    },
    uses: [
      {
        title: "Loss forecasting",
        body: "Incorporate geographic default risk into claim frequency and severity assumptions.",
      },
      {
        title: "Exposure monitoring",
        body: "Track risk in force across local markets and identify concentrations in elevated-risk areas.",
      },
      {
        title: "Inputs for MSR valuation",
        body: "Provides inputs for MSR valuation and hedging analysis with location-specific prepayment indices.",
      },
      {
        title: "Portfolio strategy",
        body: "Inform pricing, underwriting guidelines and servicing acquisitions with forward-looking geographic intelligence.",
      },
    ],
    practice: {
      heading: "One portfolio. Two lenses.",
      body: "Switch between an insurer’s view of default risk and a servicer’s view of prepayment risk across the same illustrative portfolio. The share of balance in each index band shifts with the lens.",
      takeaway: "The same loans look different through each lens. Markets that concentrate claim exposure can differ from those that drive servicing runoff, so loss and MSR teams can each focus on the measure that moves their economics.",
      kind: "book-toggle",
    },
    integration: {
      heading: "Built for loss, exposure and servicing models.",
      steps: [
        {
          title: "Match the portfolio",
          body: "Associate insured or serviced loans with ForeScore indices by ZIP code and origination date.",
        },
        {
          title: "Integrate the indices",
          body: "Add geographic default and prepayment risk to loss forecasting and MSR models.",
        },
        {
          title: "Monitor exposure",
          body: "Track changing geographic risk across risk in force and servicing portfolios.",
        },
      ],
    },
    evidence: {
      figure: "4–5×",
      finding:
        "Placing one identical loan in every U.S. ZIP code, UFA found the odds of default in the riskiest places run four to five times the national average.",
      source: "Where Will Today’s Mortgage Default?",
      href: `${blog}/mortgage-default-risk-by-zip-code`,
    },
    insights: [
      {
        title: "Prices Make Promises: Can House Prices Keep Theirs?",
        body: "Buyers still expect prices to rise as fast as before while household growth slows. The gap is a mortgage risk concentrated in supply-constrained markets.",
        href: `${blog}/house-price-growth-expectations`,
      },
      {
        title: "Property Taxes Pour Fuel on the Housing Cycle",
        body: "Falling millage rates and rising home prices feed each other, turning the property tax into an accelerator of the housing cycle.",
        href: `${blog}/property-taxes-housing-cycle`,
      },
    ],
    close: {
      heading: "See where your next losses could emerge.",
      body: "Explore how ForeScore can complement your loss forecasting, exposure monitoring and servicing analytics.",
    },
  },
  {
    slug: "ratings-regulatory",
    title: "Rating Agencies & Regulators",
    body: "Supports risk benchmarking and model development with independent geographic indices.",
    applications: ["Risk benchmarking", "Model development", "Historical · Prospective"],
    value: "Independent risk benchmarking",
    eyebrow: "Independent risk benchmarking",
    headline: ["An independent benchmark", "for geographic mortgage risk."],
    lead: [
      "Access standardized, forward-looking measures of local mortgage risk for credit assessment, market surveillance and supervisory analysis.",
      "ForeScore has supported Fitch Ratings’ mortgage credit risk analytics since 2006, providing a consistent view of location risk across markets and loan vintages.",
    ],
    cta: "Request sample data",
    hero: "benchmark",
    challenge: {
      eyebrow: "The benchmarking challenge",
      heading: "Comparable measures across every market.",
      body: [
        "Rating agencies and supervisors evaluate mortgage exposures across issuers, institutions and regions. Consistent comparison requires a measure of local risk defined the same way everywhere.",
        "A consistent external measure also supports transparency. Analysts and examiners can reference the same index when comparing pools across issuers or institutions across regions, and track how geographic risk evolves over time.",
        "ForeScore indexes default and prepayment risk to a common base of 100 for every ZIP code and origination vintage, creating a standardized reference independent of any single lender’s data.",
      ],
    },
    uses: [
      {
        title: "Credit assessment",
        body: "Incorporate standardized geographic risk measures into mortgage pool and RMBS credit analysis.",
      },
      {
        title: "Market surveillance",
        body: "Monitor changing local risk across regions and loan vintages using a consistent, forward-looking index.",
      },
      {
        title: "Risk benchmarking",
        body: "Compare institutions’ geographic exposures against an independent reference measure.",
      },
      {
        title: "Supervisory analysis",
        body: "Support review of concentrations and stress scenarios with location-specific risk data.",
      },
    ],
    practice: {
      heading: "Benchmark any state against the base.",
      body: "Select a state to see its ForeScore default index, its band and where it ranks among scored jurisdictions. Licensed data applies the same standardized scale at the ZIP code level.",
      takeaway: "State-level readings illustrate the scale. Licensed ForeScore data extends the same standardized index to every ZIP code and origination vintage, the level at which pool and institution reviews take place.",
      kind: "state-benchmark",
    },
    integration: {
      heading: "A consistent reference for every review.",
      steps: [
        { title: "Access", body: "License standardized ForeScore indices at the ZIP code and vintage level." },
        { title: "Benchmark", body: "Compare pools, institutions and regions against a common base of 100." },
        { title: "Surveil", body: "Track changes in geographic risk across markets and over time." },
      ],
    },
    evidence: {
      figure: "Two forces",
      finding:
        "UFA’s peer-reviewed study decomposed the 2008 mortgage crisis into underwriting quality and economic conditions, and how each contributed independently to the collapse.",
      source: "Deconstructing a Mortgage Meltdown",
      href: "/research/deconstructing-a-mortgage-meltdown",
    },
    insights: [
      {
        title: "Toward a Unified Theory of Real Estate Pricing",
        body: "Price models say prices revert to fundamental value but rarely define it. This paper draws on urban economics to supply that anchor.",
        href: "/research/unified-theory-of-real-estate-pricing",
      },
      {
        title: "Diversified is Not the Same as Safe",
        body: "Big mortgage pools look diversified, but borrowers in the same town struggle together when the local economy turns.",
        href: `${blog}/mortgage-pool-diversification-risk`,
      },
    ],
    close: {
      heading: "Benchmark geographic mortgage risk independently.",
      body: "Explore how ForeScore can support credit assessment, market surveillance and supervisory analysis.",
    },
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
