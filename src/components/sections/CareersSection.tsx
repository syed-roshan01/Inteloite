import React from "react";
import { Button } from "../../components/ui/button";

export const CareersSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[6795px] left-[calc(50.00%_-_380px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          CAREERS AT INTELOITE
        </h2>

        <p className="mt-[1px] w-[470px] h-[23px] ml-[144px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Where ideas grow, and people shine.
        </p>
      </section>

      <p className="absolute top-[6988px] left-[calc(50.00%_-_407px)] w-[812px] h-40 flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-base text-center tracking-[0] leading-10">
        At Inteloite Technologies, we believe great technology starts with great
        people. Our culture is built on curiosity, creativity, and collaboration
        — a space where every idea matters and every challenge sparks growth.
        We're not just building digital solutions; we're shaping
        futures — one project, one person, one idea at a time.
      </p>

      <Button className="absolute top-[7220px] left-[550px] w-[338px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(40,40,40,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
        Join Us
      </Button>

      <div className="absolute top-[6751px] left-[53px] w-[109px] h-[109px] rotate-180">
        <img
          className="absolute top-0 left-0 w-[109px] h-[109px] -rotate-180"
          alt="Arrow"
          src="/arrow--2--1-2.png"
        />
        <img
          className="absolute top-[42px] left-[62px] w-5 h-[23px] -rotate-180"
          alt="Polygon"
          src="/polygon-1.svg"
        />
      </div>
    </>
  );
};
