import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { siteConfig } from "@/data/site.config";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
      <footer className="shell pb-10 pt-14">
        <p className="border-t border-line pt-5 text-[0.6875rem] leading-relaxed text-muted-foreground">
          {siteConfig.copy.footer.note}
        </p>
      </footer>
    </>
  );
}
