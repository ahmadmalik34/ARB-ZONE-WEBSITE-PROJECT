import type { Metadata } from "next";
import { LegalPage } from "../legal-page";
import { addressLines, contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What ARB-ZONE collects when you use this site or send us an enquiry, why we hold it, how long we keep it, and how to have it deleted.",
  alternates: { canonical: "/legal/privacy" },
  robots: { index: true, follow: true },
};

const UPDATED = "27 July 2026";

const sections = [
  { id: "who-we-are", label: "Who we are" },
  { id: "what-we-collect", label: "What we collect" },
  { id: "files", label: "Files you upload" },
  { id: "why", label: "Why we hold it" },
  { id: "sharing", label: "Who else sees it" },
  { id: "retention", label: "How long we keep it" },
  { id: "cookies", label: "Cookies and analytics" },
  { id: "security", label: "How we protect it" },
  { id: "rights", label: "Your rights" },
  { id: "changes", label: "Changes" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      lead="We collect the minimum needed to answer your enquiry, we do not sell it, and we delete it when you ask us to. The detail is below."
      updated={UPDATED}
      sections={sections}
    >
      <h2 id="who-we-are">Who we are</h2>
      <p>
        {site.legalName} (&ldquo;ARB-ZONE&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a product
        engineering and cybersecurity studio. We are the data controller for information submitted
        through this website.
      </p>
      <p>
        <strong>Post:</strong> {addressLines.join(", ")}, {contact.address.country}
        <br />
        <strong>Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <br />
        <strong>Phone:</strong> <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
      </p>

      <h2 id="what-we-collect">What we collect</h2>
      <h3>Information you give us</h3>
      <p>
        When you submit the contact form or a project brief, we receive whatever you enter into it.
        Depending on the form, that can include:
      </p>
      <ul>
        <li>Your name, work email address, phone number and job role</li>
        <li>Your company name, website, size and location</li>
        <li>The services you are interested in, and details of the project or problem</li>
        <li>Budget band, timeline, deadlines and compliance requirements</li>
        <li>Your message, and any files you choose to attach</li>
        <li>Your preferred contact method and best time to be reached</li>
      </ul>
      <p>
        Only a handful of fields are required. Anything marked optional can be left blank without
        affecting our reply.
      </p>

      <h3>Information collected automatically</h3>
      <p>
        Our servers record the IP address and browser user-agent string attached to a form submission.
        We use this for two narrow purposes: rate-limiting the endpoints so they cannot be abused, and
        investigating abuse if it happens. We do not build behavioural profiles from it.
      </p>

      <h2 id="files">Files you upload</h2>
      <p>
        Attachments go to the engineer reviewing your enquiry and nowhere else. We accept documents,
        text, images and archives only, capped at 10 MB per file and 25 MB per submission.
      </p>
      <p>
        Please do not upload production credentials, personal data belonging to your customers, or
        material you are not authorised to share. If you need to send something sensitive, say so in
        your message and we will arrange an encrypted channel instead.
      </p>

      <h2 id="why">Why we hold it</h2>
      <p>We process this information in order to:</p>
      <ul>
        <li>Reply to your enquiry and answer your questions</li>
        <li>Prepare an estimate, proposal or rules-of-engagement document</li>
        <li>Keep a record of what was discussed and agreed</li>
        <li>Protect the site and our systems from abuse</li>
      </ul>
      <p>
        Where the GDPR or UK GDPR applies, our lawful bases are your <strong>consent</strong> (given
        when you tick the confirmation box on a form) and our <strong>legitimate interests</strong> in
        responding to business enquiries and securing our own infrastructure. Where US state privacy
        laws apply, we act as a business processing information you provided directly for the purpose
        you provided it.
      </p>

      <h2 id="sharing">Who else sees it</h2>
      <p>
        We do not sell your information, rent it, or share it with advertisers. We never trade personal
        data for money or for anything else of value.
      </p>
      <p>A small number of service providers process it on our behalf, under contract:</p>
      <ul>
        <li>
          <strong>Hosting and content delivery</strong> — serves this website and runs the form
          endpoints
        </li>
        <li>
          <strong>Transactional email</strong> — delivers your submission to our inbox
        </li>
        <li>
          <strong>Business email and document storage</strong> — where our correspondence with you
          lives
        </li>
      </ul>
      <p>
        We may also disclose information where we are legally required to, or where it is necessary to
        establish or defend a legal claim.
      </p>

      <h2 id="retention">How long we keep it</h2>
      <ul>
        <li>
          <strong>Enquiries that do not become projects:</strong> up to 24 months, then deleted
        </li>
        <li>
          <strong>Attachments:</strong> deleted once the estimate or proposal is complete, unless the
          project proceeds
        </li>
        <li>
          <strong>Project correspondence:</strong> retained for the life of the engagement plus the
          period required for tax and contractual records
        </li>
        <li>
          <strong>Request logs:</strong> retained briefly for abuse prevention, then rotated out
        </li>
      </ul>
      <p>
        You can ask us to delete your enquiry sooner at any point, and we will, unless we are required
        to keep a record of it.
      </p>

      <h2 id="cookies">Cookies and analytics</h2>
      <p>
        This site sets <strong>no tracking cookies</strong> and runs no third-party advertising or
        analytics scripts. There is no cookie banner because there is nothing to consent to. Fonts are
        self-hosted, so loading a page does not call out to a font provider.
      </p>
      <p>
        If we add privacy-respecting analytics in future, this section will be updated before it goes
        live, and anything requiring consent will ask for it first.
      </p>

      <h2 id="security">How we protect it</h2>
      <ul>
        <li>All traffic to this site is encrypted in transit over TLS</li>
        <li>Form endpoints are rate-limited and validate every field on the server</li>
        <li>Uploads are restricted to an allow-list of document, text, image and archive types</li>
        <li>Access to submissions is limited to the people who need it to reply to you</li>
        <li>Multi-factor authentication is required on the accounts that hold this data</li>
      </ul>
      <p>
        No system is perfect. If you believe you have found a vulnerability in this site, please
        contact us — see the responsible disclosure section of our{" "}
        <a href="/legal/terms#disclosure">terms of service</a>.
      </p>

      <h2 id="rights">Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>Ask what personal information we hold about you, and get a copy</li>
        <li>Have inaccurate information corrected</li>
        <li>Have your information deleted</li>
        <li>Object to or restrict how we process it</li>
        <li>Withdraw consent at any time</li>
        <li>Not be discriminated against for exercising any of these rights</li>
      </ul>
      <p>
        Email <a href={`mailto:${contact.email}`}>{contact.email}</a> with the word
        &ldquo;privacy&rdquo; in the subject line. We will respond within 30 days, and we will not ask
        you to justify the request. If you are in the EU or UK and are unhappy with our response, you
        may complain to your national data protection authority.
      </p>

      <h2 id="changes">Changes</h2>
      <p>
        If this policy changes, the date at the top of the page changes with it. Material changes
        affecting how we handle information already submitted will be communicated to the people
        concerned rather than only posted here.
      </p>

      <hr />

      <p>
        <strong>Last updated:</strong> {UPDATED}. This policy describes our actual practice. It has
        been written in plain language rather than by a law firm, so have your own counsel review it
        against your obligations before relying on it commercially.
      </p>
    </LegalPage>
  );
}
