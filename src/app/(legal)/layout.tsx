import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/sections/Footer";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-espresso-950 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" aria-label="HomeBowl home" className="shrink-0">
            <Logo tone="light" height={46} />
          </Link>
          <Link
            href="/"
            className="rounded-full bg-ivory/10 px-4 py-2 text-[14px] font-medium text-ivory ring-1 ring-ivory/15 transition-colors hover:bg-tangerine hover:text-espresso-950"
          >
            ← Back to home
          </Link>
        </div>
      </header>
      <main className="surface-paper text-brown">{children}</main>
      <Footer base="/" />
    </>
  );
}
