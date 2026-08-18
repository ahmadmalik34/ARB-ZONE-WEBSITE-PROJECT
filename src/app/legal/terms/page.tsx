import type { Metadata } from "next";
import { LegalPage } from "../legal-page";
import { addressLines, contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms covering use of the ARB-ZONE website, how estimates should be read, acceptable use, and how to report a security vulnerability responsibly.",
  alternates: { canonical: "/legal/terms" },
};

const UPDATED = "27 July 2026";

const sections = [
  { id: "scope", label: "What these terms cover" },
  { id: "engagements", label: "Client engagements" },
  { id: "estimates", label: "How to read our estimates" },
  { id: "submissions", label: "What you send us" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "disclosure", label: "Responsible disclosure" },
  { id: "ip", label: "Intellectual property" },
  { id: "warranty", label: "No warranty on site content" },
  { id: "liability", label: "Limitation of liability" },
  { id: "law", label: "Governing law" },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of service"
      lead="These terms cover your use of this website. The work we do for clients is governed by a separate signed agreement, and nothing here overrides it."
      updated={UPDATED}
      sections={sections}
    >
      <h2 id="scope">What these terms cover</h2>
      <p>
        These terms apply to your use of arb-zone.com and the forms on it. By browsing the site or
        submitting an enquiry, you accept them. If you do not, please do not use the site — email or
        call us instead.
      </p>
      <p>
        They are between you and {site.legalName}, {addressLines.join(", ")},{" "}
        {contact.address.country}.
      </p>

      <h2 id="engagements">Client engagements</h2>
      <p>
        Nothing on this website is an offer to enter into a contract. Paid work is always governed by a
        separate written agreement — typically a statement of work or, for security testing, a rules-of-engagement
        document — which sets out scope, price, schedule, confidentiality, intellectual property,
        warranties and liability for that specific engagement.
      </p>
      <p>
        Where anything on this site conflicts with a signed agreement, <strong>the signed agreement
        governs</strong>.
      </p>

      <h2 id="estimates">How to read our estimates</h2>
      <p>
        Estimates we publish or send are <strong>indicative, not fixed offers</strong>, until they are
        incorporated into a signed agreement. Specifically:
      </p>
      <ul>
        <li>
          A <strong>ballpark range</strong> is a first approximation with an accuracy band of roughly
          ±50%. It exists to establish whether a conversation is worth having.
        </li>
        <li>
          A <strong>detailed estimate</strong> produced from a paid discovery engagement targets ±15%,
          and is valid for 60 days from issue unless stated otherwise.
        </li>
        <li>
          Every estimate lists the assumptions it depends on. If an assumption turns out to be wrong,
          the estimate changes — and we will tell you before doing the work, not after.
        </li>
        <li>
          Risk contingency is shown as a separate line. It is not a discount to be negotiated away; it
          is the cost of the uncertainty that remains.
        </li>
      </ul>
      <p>
        Where a discovery fee is described as credited against a subsequent build, that credit applies
        only if the build proceeds with us and is confirmed in the resulting agreement.
      </p>

      <h2 id="submissions">What you send us</h2>
      <p>By submitting a form or attaching a file, you confirm that:</p>
      <ul>
        <li>The information you provide is accurate to the best of your knowledge</li>
        <li>You are authorised to share any documents you attach</li>
        <li>
          You are not uploading production credentials, secrets, or personal data belonging to third
          parties without a lawful basis
        </li>
        <li>You are not uploading anything malicious</li>
      </ul>
      <p>
        We treat unsolicited submissions as confidential in practice, but a submission alone does not
        create a confidentiality obligation in law. If you need one before sharing specifics, tick the
        NDA box on the brief form or ask — we will sign one first.
      </p>
      <p>
        We do not accept unsolicited product or feature ideas on the basis that we owe compensation for
        them. If you want an idea treated in confidence, get an NDA in place before you send it.
      </p>

      <h2 id="acceptable-use">Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Submit false, misleading or impersonating information</li>
        <li>Use the forms to send spam, advertising or bulk enquiries</li>
        <li>Attempt to interfere with, overload or disrupt the site or its endpoints</li>
        <li>
          Perform security testing of this site — scanning, fuzzing, brute forcing, denial of service
          — without our prior written authorisation
        </li>
        <li>Scrape the site for the purpose of building a competing directory or dataset</li>
        <li>Circumvent rate limits or other technical controls</li>
      </ul>
      <p>
        We may block access from any address that does these things, and we log enough to identify
        repeat abuse.
      </p>

      <h2 id="disclosure">Responsible disclosure</h2>
      <p>
        We test other people&rsquo;s systems for a living, so we take reports about our own seriously.
        If you believe you have found a vulnerability in this website:
      </p>
      <ol>
        <li>
          Email <a href={`mailto:${contact.email}`}>{contact.email}</a> with
          &ldquo;security&rdquo; in the subject line, describing the issue and how to reproduce it.
        </li>
        <li>Give us a reasonable period to investigate and fix it before publishing anything.</li>
        <li>
          Do not access, modify or delete data belonging to anyone else, and do not run denial-of-service
          or social-engineering tests against us or our staff.
        </li>
      </ol>
      <p>
        Stay within those bounds and we will not pursue action over the research, we will keep you
        updated on the fix, and we will credit you if you would like us to. We do not currently operate
        a paid bug bounty.
      </p>

      <h2 id="ip">Intellectual property</h2>
      <p>
        The design, text, code, logo and other content of this website belong to {site.legalName} or
        our licensors. The ARB-ZONE name and mark are ours. You may not reproduce substantial parts of
        the site, or use our branding, without written permission — quoting a short passage with
        attribution and a link is fine.
      </p>
      <p>
        Ownership of work produced for clients is set out in the relevant agreement. Our standard
        position is straightforward: <strong>on payment, the client owns the deliverables</strong>,
        including source code, and holds the accounts they run in. Where we reuse pre-existing internal
        libraries, they are licensed to the client perpetually and without fee.
      </p>

      <h2 id="warranty">No warranty on site content</h2>
      <p>
        The site is provided as-is. We keep it accurate and available, but we do not warrant that it
        will be uninterrupted, error-free, or that the general information on it fits your particular
        circumstances. Nothing on it is legal, financial or security advice for your specific
        situation. Warranties for paid work live in the engagement agreement.
      </p>

      <h2 id="liability">Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for indirect, incidental,
        consequential or special losses, or for lost profits, revenue, data or goodwill, arising from
        your use of this website. Our total liability arising from the website is limited to
        US$100.
      </p>
      <p>
        Nothing in these terms excludes liability that cannot lawfully be excluded, including for
        fraud, fraudulent misrepresentation, death or personal injury caused by negligence. Liability
        for paid engagements is governed by the relevant agreement, not by this section.
      </p>

      <h2 id="law">Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Florida, United States, and the courts of
        Pinellas County, Florida have exclusive jurisdiction over disputes arising from them. If you
        are a consumer resident elsewhere, this does not remove protections you have under your local
        law.
      </p>
      <p>
        If any provision is found unenforceable, the rest continues to apply. We may update these terms
        and will change the date below when we do; continued use of the site after a change means you
        accept the updated version.
      </p>

      <hr />

      <p>
        <strong>Last updated:</strong> {UPDATED}. Questions about anything here go to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>. These terms were written in plain
        language rather than by a law firm — have your own counsel review them before relying on them
        commercially.
      </p>
    </LegalPage>
  );
}
