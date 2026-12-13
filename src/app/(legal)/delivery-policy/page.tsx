import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | HomeBowl",
  description:
    "Where HomeBowl delivers, how delivery fees and times work, and what happens if a delivery can't be completed.",
  alternates: { canonical: "/delivery-policy" },
};

const { company } = site;

const sections: LegalSection[] = [
  {
    id: "what-we-deliver",
    title: "What we deliver",
    body: (
      <p>
        HomeBowl delivers freshly prepared, home-cooked meals from Chefs to
        Customers. We do not ship packaged goods, and we do not offer
        nationwide or international shipping. Every order is delivered locally
        by a rider on the same day it is cooked.
      </p>
    ),
  },
  {
    id: "area",
    title: "Where we deliver",
    body: (
      <>
        <p>
          At the moment HomeBowl delivers <strong>within Lagos State only</strong>.
        </p>
        <p>
          Each Chef can deliver only within a certain distance of their
          kitchen, so food arrives fresh. The app shows you Chefs who can
          deliver to your address. If your address is outside a Chef&rsquo;s
          range, you won&rsquo;t be able to order from them.
        </p>
      </>
    ),
  },
  {
    id: "who",
    title: "Who delivers your order",
    body: (
      <p>
        HomeBowl arranges every delivery, using our own riders or trusted
        logistics partners. The rider collects your order from the
        Chef&rsquo;s kitchen and brings it to the address you chose at
        checkout. Chefs do not arrange their own delivery for HomeBowl orders.
      </p>
    ),
  },
  {
    id: "fees",
    title: "Delivery fees",
    body: (
      <p>
        The delivery fee depends on the distance between the Chef&rsquo;s
        kitchen and your delivery address. It is shown at checkout before you
        pay and is charged together with your order. The fee you see at
        checkout is the fee you pay. We won&rsquo;t add delivery charges after
        you&rsquo;ve paid.
      </p>
    ),
  },
  {
    id: "times",
    title: "Delivery times",
    body: (
      <>
        <p>
          The app shows an estimated delivery time before you order. It is
          made up of:
        </p>
        <ul>
          <li>
            <strong>Preparation time:</strong> how long the Chef needs to cook
            your order. This is set by the Chef and shown on their menu.
          </li>
          <li>
            <strong>Delivery time:</strong>{" "}how long the rider takes to get
            from the Chef&rsquo;s kitchen to you.
          </li>
        </ul>
        <p>
          You can follow your order in the app, from the moment the Chef
          accepts it to the moment it arrives.
        </p>
        <p>
          Delivery times are estimates, not guarantees. Traffic, weather, road
          closures, security conditions and other things outside our control
          can cause delays. If your order is running much later than the
          estimate, we&rsquo;ll keep you updated in the app.
        </p>
      </>
    ),
  },
  {
    id: "your-part",
    title: "Your part",
    body: (
      <>
        <p>To help your order reach you:</p>
        <ul>
          <li>
            give a complete, accurate address, with a nearby landmark if your
            street is hard to find;
          </li>
          <li>
            keep your phone on and be ready to take the rider&rsquo;s call
            while your order is on its way; and
          </li>
          <li>
            make sure someone is at the address to receive the order, or tell
            us who will collect it for you.
          </li>
        </ul>
        <p>
          Please check your order when you receive it. If anything is wrong,
          missing or damaged, report it within 2 hours (see below).
        </p>
      </>
    ),
  },
  {
    id: "failed",
    title: "If we can't complete the delivery",
    body: (
      <>
        <p>
          If the rider can&rsquo;t find you, the rider and HomeBowl support
          will try to call you and will wait a reasonable time at the address.
          If we still can&rsquo;t reach you, or the address you gave is wrong
          or can&rsquo;t be reached, the delivery counts as failed and the
          order is treated as completed.
        </p>
        <p>
          Because the food was cooked to order and is perishable,{" "}
          <strong>failed deliveries caused by these issues are not refunded</strong>
          , and the food cannot be redelivered later.
        </p>
        <p>
          If a delivery fails because of HomeBowl, the rider or the Chef, you
          will get a refund under our{" "}
          <Link href="/refund-policy">Refund Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "issues",
    title: "Late, damaged or missing orders",
    body: (
      <p>
        If your order arrives damaged or spilled, is missing items, or
        doesn&rsquo;t arrive at all, contact us{" "}
        <strong>within 2 hours of the expected delivery time</strong> through
        the app or at{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a>, with photos if
        you can. We&rsquo;ll review it and, where appropriate, refund you as
        set out in our <Link href="/refund-policy">Refund Policy</Link>.
      </p>
    ),
  },
];

export default function DeliveryPolicyPage() {
  return (
    <LegalPage
      title="Shipping & Delivery Policy"
      path="/delivery-policy"
      intro={
        <p>
          This policy explains how HomeBowl gets freshly cooked food from a
          Chef&rsquo;s kitchen to your door: where we deliver, how fees and
          times work, and what happens if something goes wrong. It forms part
          of our <Link href="/terms">Terms of Use</Link>.
        </p>
      }
      sections={sections}
    />
  );
}
