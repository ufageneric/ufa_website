import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "../components/legal-document";

export const metadata: Metadata = {
  title: "Model disclosures",
  description:
    "How to read a ForeScore index: a relative measure of geographic default and prepayment risk, scaled to a baseline of 100%.",
};

export default function DisclosuresPage() {
  return (
    <LegalDocument
      eyebrow="Disclosures"
      title="Model disclosures"
      lede="ForeScore is a geographic risk index for U.S. residential mortgages. These disclosures explain what the number means, and what it should not be used to mean."
      sections={[
        {
          heading: "The index",
          body: [
            "Each ForeScore is scaled to a baseline of 100%. An index of 80% sits below that baseline. An index of 130% sits above it. An index of 229% is 2.29 times the baseline. The scale is not capped at 150%.",
            "ForeScore Default quantifies how location affects the probability that loans in a given place will default in the future. The published figure is still an index. An index of 229% is not a 229% probability of default, a loss rate, or a price.",
            "ForeScore Prepayment is the companion index for prepayment. It uses the same baseline.",
          ],
        },
        {
          heading: "Six outputs",
          body: [
            "A licensed record is a ZIP code and an origination month. For that record, ForeScore provides six indices: default and prepayment, each on three perspectives. Life of Loan reflects the remaining life of the mortgage. Historical reflects experience associated with that place and vintage. Prospective is the forward-looking view.",
            "Coverage is U.S. residential mortgages, updated on the quarterly production schedule and delivered as CSV or a related tabular file. The forecast vintage printed on a file is the release that file belongs to.",
          ],
        },
        {
          heading: "What an index is not",
          body: [
            "A ForeScore index is not a credit score, a FICO score, or a substitute for borrower-level underwriting. It is not an appraisal, a house-price forecast, or a valuation of a loan, a pool, or a security. It is not a credit rating. It is not a recommendation to acquire, hold, finance, or sell any mortgage or security.",
          ],
        },
        {
          heading: "Illustrative figures",
          body: [
            "Unless a page identifies a figure as a licensed extract, treat it as illustrative. The state map, the perspective examples, and the integration calculator are illustrations of the scale and of one way an index can be applied. They are not a live reading for a portfolio.",
            <>
              The downloadable file at{" "}
              <Link className="text-foreground underline decoration-line underline-offset-4" href="/forescore#specifications">
                ForeScore specifications
              </Link>{" "}
              is a 12-row extract from the 2026Q4 vintage. It is a sample of the dataset, not the
              full licensed file, and it is provided for evaluation.
            </>,
          ],
        },
        {
          heading: "Use inside a model",
          body: [
            "The intended use is to match each loan on ZIP code and origination month, then apply the relevant index inside the licensee’s own model. A simplified illustration is a baseline assumption multiplied by the index divided by 100. That arithmetic is a starting point. It is not a valuation, and it can double-count risk that the model already captures.",
            "Choosing the perspective, calibrating it, and testing it against the licensee’s book are part of the licensee’s model work. UFA supplies the indices. A custom integration is a separate conversation, not the default license.",
          ],
        },
        {
          heading: "Research cited on this site",
          body: [
            "Studies linked from this site, including the finding that borrowers with similar credit profiles can experience materially different default outcomes by location, describe those studies: their sample, their method, and what was observed. A research result is not a promise that a future book will show the same difference.",
          ],
        },
        {
          heading: "Forward-looking indices",
          body: [
            "Prospective indices are estimates of geographic risk from a stated vintage. Subsequent experience can differ. Historical indices describe the perspective named on the file. They are not a projection, and they are not a guarantee of future performance.",
          ],
        },
        {
          heading: "The license",
          body: [
            "Redistribution, attribution, permitted users, and the vintage you are entitled to receive are set in the license agreement. These disclosures describe the index. They do not replace that agreement.",
            "Questions about a figure, a vintage, or a permitted use: forescore@ufanet.com, or University Financial Associates, 206 South Fifth Ave, Suite 195, Ann Arbor, MI 48104, +1 734 995 7172.",
          ],
        },
      ]}
    />
  );
}
