import { BrandStatement } from "@/components/BrandStatement";
import { Contact } from "@/components/Contact";
import { CtaBand } from "@/components/CtaBand";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { SystemDiagram } from "@/components/SystemDiagram";
import { VisionValues } from "@/components/VisionValues";
import { WhySamarth } from "@/components/WhySamarth";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <Expertise />
      <ProductCatalogue />
      <Projects />
      <SystemDiagram />
      <Services />
      <VisionValues />
      <WhySamarth />
      <CtaBand />
      <Contact />
    </>
  );
}
