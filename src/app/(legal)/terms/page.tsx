import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use | HomeBowl",
  description:
    "The terms that apply when you use the HomeBowl website and app as a food lover or a home chef.",
  alternates: { canonical: "/terms" },
};

const { company } = site;

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About HomeBowl",
    body: (
      <>
        <p>
          HomeBowl is a marketplace that connects people who want home-cooked
          food (<strong>&ldquo;Customers&rdquo;</strong>) with independent home
          cooks who prepare and sell it (<strong>&ldquo;Chefs&rdquo;</strong>).
          The HomeBowl website at gethomebowl.com and the HomeBowl mobile app
          (together, the <strong>&ldquo;Platform&rdquo;</strong>) are operated
          by {company.legalName}, a company registered in Nigeria with RC
          number {company.rcNumber}, whose registered address is{" "}
          {company.address} (<strong>&ldquo;HomeBowl&rdquo;</strong>,{" "}
          <strong>&ldquo;we&rdquo;</strong> or <strong>&ldquo;us&rdquo;</strong>
          ).
        </p>
        <p>
          Chefs are independent businesses. They are not HomeBowl employees or
          agents. Each Chef prepares the food sold on their profile and is
          responsible for it. HomeBowl provides the Platform, takes payment for
          orders, arranges delivery and handles customer support.
        </p>
      </>
    ),
  },
  {
    id: "accepting",
    title: "Accepting these terms",
    body: (
      <>
        <p>
          By creating an account, placing an order, selling on HomeBowl or
          otherwise using the Platform, you agree to these Terms of Use and to
          our{" "}
          <Link href="/privacy">Privacy Policy</Link>,{" "}
          <Link href="/refund-policy">Refund Policy</Link> and{" "}
          <Link href="/delivery-policy">Shipping &amp; Delivery Policy</Link>,
          which form part of these terms. If you do not agree, please do not
          use the Platform.
        </p>
        <p>
          We may update these terms from time to time. When we make a material
          change, we will tell you through the app or by email before it takes
          effect. If you keep using the Platform after the change takes effect,
          you accept the updated terms.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Eligibility and accounts",
    body: (
      <ul>
        <li>You must be at least 18 years old to create an account or place an order.</li>
        <li>
          You must give accurate information, including your name, phone
          number and delivery address, and keep it up to date.
        </li>
        <li>
          You are responsible for keeping your login details safe and for all
          activity on your account. Tell us at once at{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a> if you think
          someone else has accessed it.
        </li>
        <li>One person may hold only one Customer account and one Chef account.</li>
      </ul>
    ),
  },
  {
    id: "ordering",
    title: "Ordering and payment",
    body: (
      <>
        <ul>
          <li>
            Menus, prices and availability are set by each Chef. All prices are
            in Nigerian Naira (₦).
          </li>
          <li>
            Before you pay, checkout shows the full price of your order: the
            food, the delivery fee (calculated by distance) and any service fee.
          </li>
          <li>
            Payments are processed securely by our payment partner, Paystack.
            HomeBowl does not store your full card details. You pay HomeBowl,
            and HomeBowl pays the Chef after deducting its fees.
          </li>
          <li>
            Your order is a request to the Chef. It is confirmed only when the
            Chef accepts it in the app. If the Chef declines or does not
            respond, the order is cancelled and you get a full refund as
            described in our <Link href="/refund-policy">Refund Policy</Link>.
          </li>
          <li>
            Notes to the Chef (for example &ldquo;extra spicy&rdquo;) are
            requests. Chefs will try to follow them but cannot always
            guarantee to.
          </li>
        </ul>
        <p>
          Cancellations, refunds and problems with an order are covered in our{" "}
          <Link href="/refund-policy">Refund Policy</Link>. Delivery areas,
          fees and times are covered in our{" "}
          <Link href="/delivery-policy">Shipping &amp; Delivery Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "food-safety",
    title: "Food safety and allergies",
    body: (
      <>
        <p>
          Every Chef goes through HomeBowl&rsquo;s vetting before they can
          sell. This includes an identity check and a review of their kitchen.
          Vetting lowers risk but cannot guarantee how any particular meal is
          prepared, and the Chef stays responsible for the food they make.
        </p>
        <p>
          <strong>If you have a food allergy or intolerance</strong>, read the
          ingredient and allergen information on the menu and message the Chef
          before you order. Meals are prepared in home kitchens where common
          allergens (such as peanuts, crayfish and other shellfish, fish, egg,
          milk, wheat and soy) may be present. Unless the law requires
          otherwise, HomeBowl cannot guarantee that any meal is free from a
          particular allergen.
        </p>
        <p>
          Home-cooked food is perishable. Eat it promptly or refrigerate it
          once it arrives.
        </p>
      </>
    ),
  },
  {
    id: "chefs",
    title: "Additional terms for Chefs",
    body: (
      <>
        <p>If you sell on HomeBowl, you also agree that:</p>
        <ul>
          <li>
            You will complete HomeBowl&rsquo;s vetting. You will give us true
            identity information, kitchen photos or access for inspection when
            asked, and the bank account details we use to pay you.
          </li>
          <li>
            You will prepare, store and package food safely and hygienically.
            You will follow all food safety, health and business laws and
            regulations that apply to you.
          </li>
          <li>
            Your menu, photos, prices, portion sizes, ingredients and allergen
            information will be accurate. You will update your availability
            so that you accept only orders you can fulfil.
          </li>
          <li>
            Once you accept an order, you will prepare it on time and have it
            ready for collection by the HomeBowl rider.
          </li>
          <li>
            HomeBowl will charge the commission and fees shown in the app or
            in your Chef agreement. We pay your earnings, less those fees, to
            your registered bank account on the payout schedule shown in the
            app.
          </li>
          <li>
            Where a refund is caused by the Chef (for example a wrong or
            missing item, or a valid quality complaint), HomeBowl may deduct
            the amount from your future payouts.
          </li>
          <li>
            You are responsible for your own taxes and any business
            registration or permits your activity requires.
          </li>
        </ul>
        <p>
          We may suspend a Chef account that fails vetting, gets repeated
          valid complaints, or puts Customers&rsquo; health or safety at risk.
          We may also remove a verified badge.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Your content and reviews",
    body: (
      <>
        <p>
          You keep ownership of the photos, posts, reviews and other content
          you share on HomeBowl. You give HomeBowl a non-exclusive,
          royalty-free, worldwide licence to host, display, reproduce and share
          that content in order to run and promote the Platform. This includes
          featuring dishes and Chefs on our social media, for example as Bowl
          of the Week. The licence ends when you delete the content or your
          account, except for copies already shared publicly or kept for legal
          reasons.
        </p>
        <p>Reviews must be honest and based on a real order. You must not post content that:</p>
        <ul>
          <li>is false, misleading or defamatory, or is a fake review;</li>
          <li>is hateful, harassing, sexually explicit or violent;</li>
          <li>infringes someone else&rsquo;s copyright, trademark or privacy; or</li>
          <li>advertises other services or contains spam.</li>
        </ul>
        <p>We may remove content that breaks these rules.</p>
      </>
    ),
  },
  {
    id: "conduct",
    title: "Acceptable use",
    body: (
      <>
        <p>When using HomeBowl, you must not:</p>
        <ul>
          <li>break any law or encourage anyone else to;</li>
          <li>
            abuse, threaten or harass Chefs, riders, Customers or HomeBowl
            staff;
          </li>
          <li>
            arrange to complete a HomeBowl order outside the Platform in order
            to avoid fees;
          </li>
          <li>
            make fraudulent orders, payments, chargebacks or refund claims;
          </li>
          <li>
            sell or order alcohol, illegal substances or anything other than
            food and drink allowed on the Platform; or
          </li>
          <li>
            copy, scrape, reverse-engineer or interfere with the Platform or
            its security.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ip",
    title: "HomeBowl's intellectual property",
    body: (
      <p>
        The HomeBowl name, logo, designs, software and Platform content (apart
        from content posted by users) belong to {company.legalName} or its
        licensors. You may not use them without our written permission.
      </p>
    ),
  },
  {
    id: "suspension",
    title: "Suspension and closing your account",
    body: (
      <p>
        You can close your account at any time from the app or by emailing{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a>. We may suspend
        or close an account that breaks these terms, puts others at risk, or
        that we reasonably suspect is involved in fraud. Where appropriate we
        will tell you why. Orders already in progress, money owed and refund
        or payout obligations survive the account closing.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and limits of liability",
    body: (
      <>
        <p>
          We work to keep HomeBowl available, accurate and safe, but we provide
          the Platform &ldquo;as is&rdquo;. We cannot promise it will always be
          available or error-free.
        </p>
        <p>
          To the extent the law allows, HomeBowl is not liable for indirect or
          consequential losses. For any claim about an order, our total
          liability is limited to the amount you paid for that order.
        </p>
        <p>
          Nothing in these terms limits any liability that cannot legally be
          limited, including liability for death or personal injury caused by
          negligence, or your rights under the Federal Competition and
          Consumer Protection Act 2018 and other consumer protection laws.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <>
        <p>
          These terms are governed by the laws of the Federal Republic of
          Nigeria.
        </p>
        <p>
          If you have a complaint, contact us first at{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a> and we will
          try to resolve it fairly and quickly. If we cannot resolve it within
          30 days, either of us may take the dispute to the courts of Lagos
          State. This does not affect your right to complain to the Federal
          Competition and Consumer Protection Commission or another
          regulator.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      intro={
        <p>
          These terms explain how HomeBowl works and what you and HomeBowl
          each agree to when you use the website or app, whether you&rsquo;re
          ordering food or cooking it. Please read them carefully.
        </p>
      }
      sections={sections}
    />
  );
}
