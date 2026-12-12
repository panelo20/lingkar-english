import { DayInLife } from "@/components/sections/DayInLife";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Programs } from "@/components/sections/Programs";
import { Testimonials } from "@/components/sections/Testimonials";
import { siteConfig } from "@/data/site.config";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <DayInLife />
        <Testimonials />
      </main>
      <footer className="shell pb-10 pt-14">
        <p className="border-t border-line pt-5 text-[0.6875rem] leading-relaxed text-muted-foreground">
          {siteConfig.copy.footer.note}
        </p>
      </footer>
    </>
  );
}
