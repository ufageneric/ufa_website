import type { Metadata } from "next";
import { LegalDocument } from "../components/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How University Financial Associates handles information submitted through ufanet.com.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Privacy"
      title="Privacy Policy"
      lede="This policy describes how University Financial Associates handles information in connection with this website. It covers the public site. A separate agreement covers licensed ForeScore data."
      sections={[
        {
          heading: "Who we are",
          body: [
            "University Financial Associates is located at 206 South Fifth Ave, Suite 195, Ann Arbor, MI 48104. Questions about this policy can be sent to forescore@ufanet.com or +1 734 995 7172.",
          ],
        },
        {
          heading: "Information you give us",
          body: [
            "The contact form on this site opens a message in your own email application, addressed to forescore@ufanet.com. The site does not store that message. If you send it, we receive whatever you chose to include: typically your name, organization, email address, role, and the note you wrote.",
            "If you book a briefing through the scheduler on the Talk to us page, Calendly collects the details you enter to confirm the meeting and shares them with UFA. That booking is governed by Calendly’s privacy policy in addition to this one.",
            "The ZIP code lookup keeps the ZIP code, month, and year in your browser so the page can tell you that a reading is available under license. It does not send that lookup to us.",
            "The sign-in form on this site checks that an email and password were entered. It does not transmit those credentials to UFA.",
          ],
        },
        {
          heading: "Information collected automatically",
          body: [
            "This website does not set advertising cookies, and it does not sell personal information. The service that hosts the site may keep ordinary technical logs, such as an IP address, browser type, and the page requested, for security and operations. Loading the scheduler also loads Calendly’s scripts on that page.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            "We use messages you send to reply, to discuss a sample dataset or a license, and to keep a record of that correspondence. We do not use this website to build advertising profiles.",
          ],
        },
        {
          heading: "How we share information",
          body: [
            "We share personal information with a service provider only where that provider hosts the site or carries the email you send us, and only for that purpose. We also share information when the law requires it. We do not sell personal information.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "We keep correspondence for as long as it is needed to answer you, to administer a license, or to meet a legal obligation. You can ask us to delete a message that is no longer needed by writing to forescore@ufanet.com.",
          ],
        },
        {
          heading: "Children",
          body: [
            "This site is written for institutional users. It is not directed to children, and we do not knowingly collect information from anyone under 16.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "If this policy changes, the updated version will be posted on this page with a new date.",
          ],
        },
      ]}
    />
  );
}
