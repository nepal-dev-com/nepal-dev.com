import { Places, SiteFooter, Summit } from "./_components/closing";
import { Hero } from "./_components/hero";
import { Trail } from "./_components/trail";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <main id="main">
        <Hero />
        <Trail />
        <Places />
        <Summit />
      </main>
      <SiteFooter />
    </div>
  );
}
