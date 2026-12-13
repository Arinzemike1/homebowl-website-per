import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy | HomeBowl",
  description:
    "When you can cancel a HomeBowl order, what we refund, and how to report a problem with your food.",
  alternates: { canonical: "/refund-policy" },
};

const { company } = site;

const sections: LegalSection[] = [
  {
    id: "summary",
    title: "At a glance",
    body: (
      <table>
        <thead>
          <tr>
            <th>What happened</th>
            <th>What you get</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>You cancel before the Chef accepts</td>
            <td>Full refund</td>
          </tr>
          <tr>
            <td>The Chef declines, doesn&rsquo;t respond, or cancels</td>
            <td>Full refund, including the delivery fee</td>
          </tr>
          <tr>
            <td>You cancel after the Chef accepts</td>
            <td>No refund</td>
          </tr>
          <tr>
            <td>
              Wrong or missing items, spoiled or unsafe food, damaged in
              transit, or never delivered (reported within 2 hours)
            </td>
            <td>Full or partial refund after review</td>
          </tr>
          <tr>
            <td>Delivery failed because you couldn&rsquo;t be reached or the address was wrong</td>
            <td>No refund</td>
          </tr>
          <tr>
            <td>You were charged twice or charged for an order that wasn&rsquo;t created</td>
            <td>Full refund to your original payment method</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "cancelling",
    title: "Cancelling an order",
    body: (
      <>
        <p>
          You can cancel an order in the app <strong>at any time before the
          Chef accepts it</strong> and get a full refund.
        </p>
        <p>
          Once the Chef accepts, they start buying ingredients and cooking just
          for you. So after acceptance you can no longer cancel for a refund.
        </p>
        <p>
          If the Chef declines your order, doesn&rsquo;t respond in time, or
          cancels after accepting (for example because they&rsquo;ve run out of
          an ingredient), the order is cancelled automatically and you get a
          full refund, including the delivery fee.
        </p>
      </>
    ),
  },
  {
    id: "eligible",
    title: "Problems we refund",
    body: (
      <>
        <p>You may be entitled to a full or partial refund if:</p>
        <ul>
          <li>you received the wrong order or items were missing;</li>
          <li>
            the food was spoiled, unsafe, or contained a foreign object;
          </li>
          <li>
            the food was clearly different from its description, for example
            a significantly smaller portion or different main ingredients;
          </li>
          <li>the order was damaged or spilled in transit; or</li>
          <li>the order was never delivered.</li>
        </ul>
        <p>
          If the problem affects only part of the order, we usually refund
          that part.
        </p>
      </>
    ),
  },
  {
    id: "not-eligible",
    title: "What we don't refund",
    body: (
      <ul>
        <li>
          Personal taste preferences. For example, you didn&rsquo;t like the
          seasoning, but the meal matched its description and was prepared
          properly.
        </li>
        <li>Orders cancelled by you after the Chef accepted them.</li>
        <li>
          Failed deliveries caused by an incorrect address or because the
          rider couldn&rsquo;t reach you (see our{" "}
          <Link href="/delivery-policy">Shipping &amp; Delivery Policy</Link>
          ).
        </li>
        <li>Problems reported more than 2 hours after delivery.</li>
        <li>
          Food that went bad because it was left out or stored incorrectly
          after delivery.
        </li>
        <li>
          Allergic reactions to ingredients that were listed on the menu, or
          that you did not ask the Chef about before ordering.
        </li>
      </ul>
    ),
  },
  {
    id: "reporting",
    title: "How to report a problem",
    body: (
      <>
        <ol>
          <li>
            Report it <strong>within 2 hours of delivery</strong>. Use the
            order&rsquo;s help option in the app, or email{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a> with your
            order number.
          </li>
          <li>
            Tell us what went wrong and include clear photos of the food and
            packaging. Please keep the food until we&rsquo;ve finished our
            review.
          </li>
          <li>
            We review every report and aim to respond within 2 business days.
            We may contact the Chef or the rider to understand what happened.
          </li>
        </ol>
        <p>
          If you think the food made you ill, contact us as soon as possible
          and get medical advice. We take food safety reports seriously and
          will investigate with the Chef.
        </p>
      </>
    ),
  },
  {
    id: "how-paid",
    title: "How refunds are paid",
    body: (
      <>
        <p>
          Approved refunds are paid as <strong>HomeBowl wallet credit</strong>,
          which appears in your account right away. You can spend it on any
          future order. Wallet credit cannot be withdrawn as cash.
        </p>
        <p>There are two exceptions:</p>
        <ul>
          <li>
            If you were charged twice, or charged for an order that was never
            created, we refund the money to your original payment method
            through Paystack. Depending on your bank this usually takes 5 to
            10 business days.
          </li>
          <li>
            Where Nigerian consumer protection law entitles you to a refund to
            your original payment method, we will refund it that way.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "abuse",
    title: "Fair use",
    body: (
      <p>
        We may refuse refund requests that appear fraudulent or abusive, such
        as repeated claims without evidence. We may also suspend accounts
        involved. This doesn&rsquo;t affect genuine claims or your legal
        rights.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      path="/refund-policy"
      intro={
        <p>
          Every HomeBowl meal is cooked to order by a home Chef. This policy
          explains when you can cancel, what we refund, and how to tell us if
          something goes wrong. It applies to every order placed through the
          HomeBowl app and forms part of our{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      }
      sections={sections}
    />
  );
}
