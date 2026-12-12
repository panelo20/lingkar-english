import dynamic from "next/dynamic";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { QuizProvider } from "@/components/quiz/QuizProvider";
import { DayInLife } from "@/components/sections/DayInLife";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Navbar } from "@/components/sections/Navbar";
import { Programs } from "@/components/sections/Programs";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { structuredData } from "@/lib/seo";

/*
  Tiga section interaktif (kuis, kalkulator, FAQ) dipecah ke bundel sendiri.
  Isinya tetap dirender di server, jadi HTML utuh untuk mesin pencari dan
  pembaca layar; hanya JavaScript-nya yang keluar dari jalur kritis. Ini
  membuat Framer Motion dan Base UI tidak ikut diunduh sebelum halaman tampil.
*/
const Quiz = dynamic(() =>
  import("@/components/sections/Quiz").then((mod) => mod.Quiz),
);

const CostCalculator = dynamic(() =>
  import("@/components/sections/CostCalculator").then(
    (mod) => mod.CostCalculator,
  ),
);

const Faq = dynamic(() =>
  import("@/components/sections/Faq").then((mod) => mod.Faq),
);

export default function Home() {
  return (
    <MotionProvider>
      <QuizProvider>
        <script
          type="application/ld+json"
          // Data terstruktur dirangkai dari config (src/lib/seo.ts), bukan
          // ditulis manual, supaya tidak pernah beda dengan isi halaman.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main>
          <Hero />
          <Quiz />
          <Programs />
          <CostCalculator />
          <DayInLife />
          <Testimonials />
          <Location />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppFloat />
      </QuizProvider>
    </MotionProvider>
  );
}
