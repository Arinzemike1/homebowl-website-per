import Link from "next/link";
import { site } from "@/lib/site";

export type LegalSection = {
  id: string;
  title: string;
  body: React.ReactNode;
};

/** Shared shell for the policy pages: title, contents list, numbered sections, contact block. */
export default function LegalPage({
  title,
  path,
  intro,
  sections,
}: {
  title: string;
  /** This page's own path, so it's left out of "Related policies". */
  path: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  const { company } = site;
  const related = site.legal.filter((l) => l.href !== path);

  return (
    <article className="px-5 pb-24 pt-16 sm:px-8 lg:pb-32 lg:pt-24">
      <div className="mx-auto max-w-7xl">
        <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.25em] text-burnt-orange">
          <span className="h-px w-10 bg-burnt-orange" /> Legal
        </p>
        <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.2rem)] uppercase">
          {title}
        </h1>
        <p className="mt-4 text-[15px] text-brown-mid">
          Last updated: {site.legalUpdated}
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-8 lg:self-start">
            <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-brown-mid/70">
              On this page
            </p>
            <ol className="mt-4 space-y-2 border-l border-brown/15 pl-4 text-[14px]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-brown-mid transition-colors hover:text-burnt-orange"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal-prose max-w-3xl">
            <div className="text-lg">{intro}</div>

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2>
                  {i + 1}. {s.title}
                </h2>
                {s.body}
              </section>
            ))}

            <div className="mt-14 rounded-3xl bg-espresso-900 p-7 text-ivory sm:p-9">
              <p className="display text-2xl uppercase">Questions?</p>
              <p className="mt-3 text-ivory/75">
                Contact {company.legalName} (RC {company.rcNumber}),{" "}
                {company.address}. Email{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-tangerine underline underline-offset-4"
                >
                  {company.email}
                </a>
                .
              </p>
            </div>

            <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.25em] text-brown-mid/70">
              Related policies
            </p>
            <ul className="mt-3 flex flex-wrap gap-2 pl-0">
              {related.map((l) => (
                <li key={l.href} className="list-none">
                  <Link
                    href={l.href}
                    className="inline-block rounded-full border border-brown/20 px-4 py-2 text-[14px] font-medium text-brown no-underline transition-colors hover:border-burnt-orange hover:text-burnt-orange"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
