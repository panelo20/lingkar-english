import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { QuizProvider } from "@/components/quiz/QuizProvider";
import { CostCalculator } from "@/components/sections/CostCalculator";
import { DayInLife } from "@/components/sections/DayInLife";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Navbar } from "@/components/sections/Navbar";
import { Programs } from "@/components/sections/Programs";
import { Quiz } from "@/components/sections/Quiz";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <MotionProvider>
      <QuizProvider>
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
