import type { Metadata } from "next";
import { LegalDocument } from "../components/legal-document";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the University Financial Associates website. Licensed ForeScore data is governed by its own agreement.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Terms"
      title="Terms of Use"
      lede="These terms govern your use of this website. Delivery and use of ForeScore data are governed by the license agreement between you and University Financial Associates, which controls if the two differ."
      sections={[
        {
          heading: "The website",
          body: [
            "University Financial Associates publishes this site to describe ForeScore and to let institutions request a conversation or a sample. Accessing the site means you accept these terms.",
          ],
        },
        {
          heading: "What you may do",
          body: [
            "You may view the site and share links to it. You may download the published sample extract to evaluate whether a license is relevant to your work. You may not copy the site, scrape it, or present it as your own.",
            "You may not redistribute ForeScore indices, the sample extract, or any other UFA dataset, and you may not use them to build or train a competing product, except as a written license expressly allows.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "ForeScore, the site, the research presentations, and the datasets are owned by University Financial Associates or its licensors. A license to use a dataset is a right to use that dataset under the agreement. It does not transfer ownership.",
          ],
        },
        {
          heading: "No advice and no offer",
          body: [
            "Nothing on this site is investment advice, credit advice, a valuation, a credit rating, or an offer to sell a security. ForeScore is a data product. How an index is used inside a model is the licensee’s responsibility. Read the model disclosures before relying on any figure shown here.",
          ],
        },
        {
          heading: "Accounts",
          body: [
            "Client access is issued by UFA. The sign-in page on this site does not create an account and does not verify a password.",
          ],
        },
        {
          heading: "The site is provided as published",
          body: [
            "We work to keep the site accurate. We do not warrant that it will be uninterrupted or free of error. Illustrative figures can be revised. Licensed files are identified by forecast vintage, and that vintage is the version that governs a delivery.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "To the extent the law allows, University Financial Associates is not liable for decisions made from the public website, from illustrative figures, or from the sample extract. Liability for a licensed dataset is set in the license agreement.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of the State of Michigan, without regard to conflict-of-law rules. The federal and state courts located in Washtenaw County, Michigan, are the venue for a dispute about the website.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "We may update these terms by posting a new version on this page. The date at the top of the page is the version in effect.",
          ],
        },
      ]}
    />
  );
}
