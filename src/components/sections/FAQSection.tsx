import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { faqItems } from "../../data/landingPageData"; // Import faqItems

export const FAQSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[8598px] left-[calc(50.00%_-_528px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        <p className="mt-[20px] w-[470px] h-[23px] ml-[292px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Have questions? We've got clear answers.
        </p>
      </section>

      <Accordion
        type="single"
        collapsible
        className="absolute top-[8858px] left-[712px] w-[669px]"
      >
        {faqItems.map((question, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border-b border-[#000]"
          >
            <AccordionTrigger className="h-14 [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[22px] tracking-[0] leading-10 hover:no-underline">
              {question}
            </AccordionTrigger>
            <AccordionContent>
              <p className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-base">
                Answer content goes here.
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Card className="absolute top-[8943px] left-[53px] w-[539px] h-[262px] bg-transparent border-none shadow-none">
        <CardContent className="p-0">
          <h3 className="flex items-center justify-center w-[284px] h-10 [font-family:'Roboto',Helvetica] font-semibold text-black text-3xl tracking-[0] leading-10">
            Still Got Questions ?
          </h3>

          <p className="flex items-center justify-center w-[535px] h-[90px] mt-[29px] [font-family:'Poppins',Helvetica] font-light text-[#313131] text-[22px] tracking-[0] leading-[30px]">
            We're here to help you find the right answers. Reach out —
            we'd love to connect and guide you through your next big idea.
          </p>

          <Button className="w-[338px] h-[62px] mt-[41px] rounded-[30px] bg-[linear-gradient(90deg,rgba(40,40,40,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
            Get in touch
          </Button>
        </CardContent>
      </Card>

      <div className="absolute top-[8663px] left-[1270px] w-[109px] h-[109px] flex bg-[url(/arrow--2--1-3.png)] bg-[100%_100%]">
        <img
          className="mt-[43.8px] w-[19.5px] h-[23.38px] ml-[61.5px]"
          alt="Polygon"
          src="/polygon-1-1.svg"
        />
      </div>
    </>
  );
};
