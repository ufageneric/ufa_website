import twoSignals from "./insights/credit-scores-location-mortgage-risk.json";
import newFrontier from "./insights/forescore-mortgage-risk-assessment.json";
import priceExpectations from "./insights/house-price-growth-expectations.json";
import housingSupply from "./insights/housing-supply-mortgage-default-risk.json";
import localPriceCycle from "./insights/local-price-cycle-mortgage-default-risk.json";
import zipCode from "./insights/mortgage-default-risk-by-zip-code.json";
import diversified from "./insights/mortgage-pool-diversification-risk.json";
import propertyTaxes from "./insights/property-taxes-housing-cycle.json";
import risingRates from "./insights/rising-mortgage-rates-default-risk.json";
import riskIsLocal from "./insights/why-mortgage-default-risk-is-local.json";
import { type Article, type ArticleImage, type Block, readingMinutes } from "./research";

type PostData = {
  slug: string;
  title: string;
  summary: string;
  date: string | null;
  thumbnail: ArticleImage;
  blocks: unknown[];
};

function post(data: PostData, kind: string, seo: NonNullable<Article["seo"]>): Article {
  const blocks = data.blocks as Block[];
  return {
    slug: data.slug,
    title: data.title,
    summary: data.summary,
    date: data.date,
    thumbnail: data.thumbnail,
    blocks,
    kind,
    author: "Dennis Capozza",
    minutes: readingMinutes(blocks),
    seo,
  };
}

export const insights: Article[] = [
  post(twoSignals, "ForeScore", {
    title: "Credit Scores and Location: Two Mortgage Risk Signals",
    description:
      "Borrowers with identical credit scores can carry up to five times the default risk depending on where they live. ForeScore adds the location signal.",
    keywords: ["credit score", "mortgage default risk", "location risk", "ForeScore", "mortgage credit risk"],
  }),
  post(risingRates, "Credit risk", {
    title: "How Rising Mortgage Rates Change Default Risk",
    description:
      "Rising mortgage rates increase default risk for new loans while protecting older vintages. What that means for portfolio risk and CECL reserves.",
    keywords: ["rising mortgage rates", "mortgage default risk", "loan vintage", "CECL reserves", "portfolio risk"],
  }),
  post(diversified, "Structured finance", {
    title: "Why Diversified Mortgage Pools Are Not Always Safe",
    description:
      "Borrowers in the same town struggle together when the local economy turns. Scoring 59 pools from 2006–07, we found local risk of 1.7 to 3.7 times 1990s losses.",
    keywords: ["mortgage pool diversification", "RMBS risk", "local economic risk", "mortgage-backed securities", "pool loss rates"],
  }),
  post(zipCode, "Local markets", {
    title: "Mortgage Default Risk by ZIP Code: The Riskiest Places",
    description:
      "We placed one identical loan in every U.S. ZIP code. In the riskiest, led by Detroit, Newark and rural South Carolina, default odds run 4 to 5 times average.",
    keywords: ["mortgage default risk by ZIP code", "default risk map", "Detroit", "Newark", "local mortgage risk"],
  }),
  post(priceExpectations, "Housing markets", {
    title: "House Price Growth Expectations vs. Household Growth",
    description:
      "Buyers still expect prices to rise as fast as before, but household growth is the slowest in a century. The gap is a mortgage risk in supply-constrained metros.",
    keywords: ["house price growth expectations", "household formation", "housing market outlook", "mortgage risk", "supply-constrained metros"],
  }),
  post(propertyTaxes, "Housing markets", {
    title: "How Property Taxes Amplify the Housing Cycle",
    description:
      "Falling millage rates and rising home prices feed each other, turning the property tax from a stable cost into an accelerator of the housing cycle.",
    keywords: ["property taxes", "millage rates", "housing cycle", "home prices", "housing market"],
  }),
  post(housingSupply, "Housing supply", {
    title: "Housing Supply and Mortgage Default Risk by Region",
    description:
      "Rising housing supply across the South and Mountain West erodes lenders' price cushion. UFA's Residential Supply Index shows where default risk surfaces first.",
    keywords: ["housing supply", "mortgage default risk", "Residential Supply Index", "regional housing markets", "home price cushion"],
  }),
  post(localPriceCycle, "Local markets", {
    title: "Local Home Price Cycles Drive Mortgage Default Rates",
    description:
      "Local home price cycles, not national trends, drive equity, negative equity and default risk. Why mortgage models need local price paths to get risk right.",
    keywords: ["local home price cycle", "negative equity", "mortgage default rates", "mortgage models", "home equity"],
  }),
  post(newFrontier, "ForeScore", {
    title: "ForeScore: A New Frontier in Mortgage Risk Assessment",
    description:
      "Applied to a 37-million-loan mortgage dataset, ForeScore improved pool valuation by up to 380 basis points. See how location-based mortgage risk scoring works.",
    keywords: ["ForeScore", "mortgage risk assessment", "mortgage pool valuation", "location-based risk", "mortgage analytics"],
  }),
  post(riskIsLocal, "Local markets", {
    title: "Why Mortgage Default Risk Is Local, Not National",
    description:
      "Mortgage default is a local event, not a national one. Models built on national averages miss the risks that matter most to lenders and investors.",
    keywords: ["mortgage default risk", "local housing markets", "national averages", "mortgage risk models", "regional risk"],
  }),
];

export function getInsight(slug: string) {
  return insights.find((entry) => entry.slug === slug);
}
