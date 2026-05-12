import { Header }       from "@/components/layout/Header";
import { Footer }       from "@/components/layout/Footer";
import { Hero }         from "@/components/sections/Hero";
import { Proof }        from "@/components/sections/Proof";
import { Services }     from "@/components/sections/Services";
import { Process }      from "@/components/sections/Process";
import { Portfolio }    from "@/components/sections/Portfolio";
import { Pricing }      from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact }      from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Services />
        <Process />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
