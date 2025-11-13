import React from "react";
import { Header } from "../../components/sections/Header";
import { HeroSection } from "../../components/sections/HeroSection";
import { ServicesSection } from "../../components/sections/ServicesSection";
import { ProjectsSection } from "../../components/sections/ProjectsSection";
import { ClientsPartnersSection } from "../../components/sections/ClientsPartnersSection";
import { TestimonialsSection } from "../../components/sections/TestimonialsSection";
import { AboutUsSection } from "../../components/sections/AboutUsSection";
import { CareersSection } from "../../components/sections/CareersSection";
import { ContactUsSection } from "../../components/sections/ContactUsSection";
import { FAQSection } from "../../components/sections/FAQSection";
import { Footer } from "../../components/sections/Footer";

export const LandingPageLight = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-w-[1440px] min-h-[10048px] relative">
      <div className="absolute top-[1713px] left-40 w-[125px] h-[123px] bg-black rounded-[62.5px/61.5px]" />

      <img
        className="absolute top-[9442px] left-0 w-[1440px] h-[606px]"
        alt="Grid"
        src="/grid.png"
      />

      <img
        className="absolute top-[6994px] left-[1020px] w-[420px] h-[627px]"
        alt="Group"
        src="/group-12.png"
      />

      <img
        className="top-[7383px] left-[1252px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      <img
        className="absolute top-[5245px] left-0 w-[484px] h-[629px]"
        alt="Group"
        src="/group-25.png"
      />

      <img
        className="absolute top-[4012px] left-[984px] w-[456px] h-[665px]"
        alt="Group"
        src="/group-12-1.png"
      />

      <img
        className="top-[4388px] left-[1237px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      <img
        className="absolute top-[257px] left-[479px] w-[482px] h-[524px]"
        alt="Frame"
        src="/frame-11.svg"
      />

      <Header />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <ClientsPartnersSection />
      <TestimonialsSection />
      <AboutUsSection />
      <CareersSection />
      <ContactUsSection />
      <FAQSection />
      <Footer />
    </div>
  );
};
