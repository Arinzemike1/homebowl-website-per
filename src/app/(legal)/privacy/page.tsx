import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | HomeBowl",
  description:
    "What personal data HomeBowl collects, why we use it, who we share it with, and the rights you have under Nigerian data protection law.",
  alternates: { canonical: "/privacy" },
};

const { company } = site;
const email = <a href={`mailto:${company.email}`}>{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {company.legalName} (RC {company.rcNumber}), {company.address}, runs
        the HomeBowl website and app. For the purposes of the Nigeria Data
        Protection Act 2023 (&ldquo;NDPA&rdquo;), we are the data controller
        of the personal data described in this policy. You can reach us about
        anything privacy-related at {email}.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <h3>Everyone</h3>
        <ul>
          <li>
            <strong>Account details:</strong> your name, email address, phone
            number, password (stored encrypted), profile photo and whether you
            joined as a Customer or a Chef.
          </li>
          <li>
            <strong>Messages:</strong> what you send to our support team, and
            messages exchanged with Chefs or Customers through the app.
          </li>
          <li>
            <strong>Content you post:</strong> photos, posts, comments,
            reviews and ratings.
          </li>
          <li>
            <strong>Device and usage data:</strong> device type, operating
            system, app version, IP address, crash reports and how you use the
            app. We collect this through our hosting and app infrastructure.
          </li>
        </ul>

        <h3>Customers</h3>
        <ul>
          <li>
            <strong>Delivery details:</strong> your delivery addresses,
            landmarks and delivery instructions.
          </li>
          <li>
            <strong>Location:</strong> your device location, if you allow it,
            to suggest your address, show Chefs near you and calculate
            delivery fees.
          </li>
          <li>
            <strong>Orders:</strong> what you ordered, from whom, notes to the
            Chef, amounts paid, refunds and wallet credit.
          </li>
          <li>
            <strong>Payments:</strong> Paystack processes your payments. We
            receive a transaction reference, the payment status and limited
            card details (such as the card type and last four digits). We
            never receive or store your full card number or PIN.
          </li>
        </ul>

        <h3>Chefs</h3>
        <ul>
          <li>
            <strong>Identity verification:</strong> a government-issued ID
            and/or your National Identification Number (NIN).
          </li>
          <li>
            <strong>Kitchen information:</strong> your kitchen address, and
            photos, video or inspection notes about your kitchen.
          </li>
          <li>
            <strong>Payout details:</strong> your bank name, account number
            and account name.
          </li>
          <li>
            <strong>Business information:</strong> your kitchen name, story,
            menu, prices, sales and earnings.
          </li>
        </ul>

        <h3>Waitlist sign-ups</h3>
        <p>
          If you joined the HomeBowl waitlist on our website, we hold your
          email address, phone number and whether you signed up as a foodie or
          a home chef.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it, and our lawful basis",
    body: (
      <table>
        <thead>
          <tr>
            <th>Purpose</th>
            <th>Lawful basis (NDPA s.25)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Creating your account, taking payment, sending orders to Chefs,
              arranging delivery, processing refunds and paying Chefs
            </td>
            <td>Performance of our contract with you</td>
          </tr>
          <tr>
            <td>Verifying Chefs&rsquo; identity and kitchens before they can sell</td>
            <td>
              Legitimate interests (keeping Customers safe and preventing
              fraud) and contract
            </td>
          </tr>
          <tr>
            <td>Customer support, and investigating complaints and food safety reports</td>
            <td>Contract and legitimate interests</td>
          </tr>
          <tr>
            <td>Using your device location</td>
            <td>Consent (you can turn it off in your device settings)</td>
          </tr>
          <tr>
            <td>
              Detecting and preventing fraud and abuse, and keeping the
              Platform secure
            </td>
            <td>Legitimate interests and legal obligation</td>
          </tr>
          <tr>
            <td>Improving the app and fixing bugs</td>
            <td>Legitimate interests</td>
          </tr>
          <tr>
            <td>
              Waitlist updates, launch news and marketing emails or messages
            </td>
            <td>Consent (you can opt out at any time)</td>
          </tr>
          <tr>
            <td>Keeping tax, accounting and transaction records</td>
            <td>Legal obligation</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We do not sell your personal data. We share it only as follows:</p>
        <ul>
          <li>
            <strong>Between Customers and Chefs:</strong>{" "}when you order, the
            Chef sees your first name, order details and notes. Chefs&rsquo;
            kitchen names, profiles, posts and reviews are public on the
            Platform. Chefs&rsquo; ID documents and bank details are never
            shared with Customers.
          </li>
          <li>
            <strong>Riders:</strong>{" "}the rider delivering your order receives
            your name, phone number and delivery address, and sees the
            Chef&rsquo;s pickup address.
          </li>
          <li>
            <strong>Service providers</strong> who process data on our behalf,
            under contract:
            <ul>
              <li>Paystack, for payments, refunds and Chef payouts;</li>
              <li>
                Google Cloud and Firebase, for hosting, databases, sign-in and
                push notifications;
              </li>
              <li>Google Maps, for addresses, distances and delivery tracking;</li>
              <li>Brevo, for emails and waitlist messages; and</li>
              <li>our logistics partners, for deliveries.</li>
            </ul>
          </li>
          <li>
            <strong>Authorities:</strong>{" "}when the law requires it, or to
            protect someone&rsquo;s safety, prevent fraud, or establish or
            defend legal claims.
          </li>
          <li>
            <strong>A buyer or investor:</strong> if HomeBowl is involved in a
            merger, acquisition or sale of assets. Your data would remain
            protected by this policy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Some of our service providers, such as Google and Brevo, may store or
        process data on servers outside Nigeria. When this happens we rely on
        the safeguards allowed under Part VIII of the NDPA. These include
        contractual protections with the provider, and transfers to countries
        with adequate data protection. They make sure your data is protected
        to the standard Nigerian law requires.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          <strong>Account and profile data:</strong> while your account is
          open. We delete or anonymise it within a reasonable time after you
          close your account.
        </li>
        <li>
          <strong>Order, payment and payout records:</strong> for as long as
          tax and financial laws require, generally six years.
        </li>
        <li>
          <strong>Chef verification documents:</strong> while the Chef account
          is active, and for a limited period afterwards to prevent fraud and
          handle disputes.
        </li>
        <li>
          <strong>Support messages and complaints:</strong> as long as needed
          to resolve them and handle any related claims.
        </li>
        <li>
          <strong>Waitlist data:</strong> until you unsubscribe or ask us to
          delete it.
        </li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We protect your data with encryption in transit, access controls that
        limit who at HomeBowl can see personal data, and secure, reputable
        infrastructure providers. No system is perfectly secure, but if a
        breach puts your rights at risk, we will notify the Nigeria Data
        Protection Commission and, where required, you, as the NDPA requires.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the NDPA, you have the right to:</p>
        <ul>
          <li>be told how your data is used (this policy);</li>
          <li>get a copy of the personal data we hold about you;</li>
          <li>have inaccurate data corrected;</li>
          <li>have your data deleted, where we have no lawful reason to keep it;</li>
          <li>restrict or object to certain processing, including direct marketing;</li>
          <li>receive your data in a portable format;</li>
          <li>
            withdraw your consent at any time, where we rely on consent (this
            doesn&rsquo;t affect processing done before you withdrew); and
          </li>
          <li>
            not be subject to decisions based solely on automated processing
            that significantly affect you.
          </li>
        </ul>
        <p>
          To exercise any of these rights, email {email} from the address on
          your account. We may need to verify your identity. We will respond
          within the time the law requires.
        </p>
        <p>
          If you&rsquo;re unhappy with how we&rsquo;ve handled your data, you
          can complain to the Nigeria Data Protection Commission (NDPC) at
          ndpc.gov.ng. We&rsquo;d appreciate the chance to put things right
          first.
        </p>
      </>
    ),
  },
  {
    id: "marketing",
    title: "Marketing messages",
    body: (
      <p>
        We send marketing emails and messages only if you&rsquo;ve agreed to
        receive them. You can opt out at any time with the unsubscribe link in
        any email, in your app settings, or by emailing {email}. You&rsquo;ll
        still receive messages about your orders and account.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <p>
        Our website uses only essential browser storage. For example, it
        remembers whether you&rsquo;ve already seen the opening animation
        during your visit. We do not use advertising cookies on our website.
        Our app uses similar technologies from the providers listed above to
        keep you signed in, send notifications and report crashes. If we
        introduce analytics or advertising cookies, we will update this policy
        and ask for your consent where required.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        HomeBowl is for people aged 18 and over. We do not knowingly collect
        data from anyone under 18. If you believe a child has given us their
        data, contact us at {email} and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as HomeBowl grows. The &ldquo;Last
        updated&rdquo; date at the top shows when it last changed. If we make
        material changes, we will notify you in the app or by email.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      intro={
        <p>
          Your privacy matters to us. This policy explains what personal data
          HomeBowl collects when you use our website or app, why we collect
          it, who we share it with, and the rights you have under the Nigeria
          Data Protection Act 2023.
        </p>
      }
      sections={sections}
    />
  );
}
