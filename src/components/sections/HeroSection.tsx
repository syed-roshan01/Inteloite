import React from "react";
import { Button } from "../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[317px] left-[calc(50.00%_-_422px)] w-[843px] h-[234px]">
        <h1 className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-[#292929] text-[100px] text-center tracking-[0] leading-[normal]">
          WE ARE INNOVATORS
        </h1>
      </section>

      <div className="absolute top-[547px] left-[calc(50.00%_-_437px)] w-[891px] h-[92px] flex justify-center">
        <div className="w-[895px] ml-1 flex gap-7">
          <h2 className="flex items-center justify-center mt-1 w-[583px] h-[59px] [font-family:'Roboto',Helvetica] font-light text-[#292929] text-[50px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
            OF DIGITAL EXPERIENCES
          </h2>

          <p className="flex items-center justify-center w-[280px] h-[92px] [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] tracking-[0] leading-[normal]">
            At Inteloite Technologies, we craft seamless web, mobile, and
            AI-driven solutions that transform ideas into meaningful
            experiences.
          </p>
        </div>
      </div>

      <div className="absolute top-[806px] left-[calc(50.00%_-_81px)] w-[162px] h-[162px] rounded-[81px] border border-solid border-[#292929]" />

      <div className="absolute top-[836px] left-[calc(50.00%_-_50px)] w-[102px] h-[102px] rounded-[51px] border border-solid border-[#292929]" />

      <img
        className="absolute top-[816px] left-[calc(50.00%_-_70px)] w-[143px] h-[142px]"
        alt="Scroll to explore"
        src="/srcoll-to-explore-srcoll-to-explore-scroll-to-explore.svg"
      />

      <div className="absolute top-[267px] left-[1296px] w-[109px] h-[109px] flex bg-[url(/arrow--2--1.png)] bg-[100%_100%]">
        <img
          className="mt-[43.8px] w-[19.5px] h-[23.38px] ml-[61.5px]"
          alt="Polygon"
          src="/polygon-1-1.svg"
        />
      </div>

      <img
        className="absolute top-[593px] left-0 w-[506px] h-[663px]"
        alt="Group"
        src="/group-8.png"
      />

      <img
        className="top-[868px] left-[78px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      <img
        className="top-[1715px] left-[431px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      <img
        className="absolute top-[872px] left-[704px] w-[31px] h-[29px]"
        alt="Layer"
        src="/layer-1.svg"
      />

      <Button className="absolute top-[705px] left-[374px] w-[338px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(40,40,40,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
        Let's Build Together
      </Button>

      <Button
        variant="outline"
        className="absolute top-[705px] left-[726px] w-[338px] h-[62px] rounded-[30px] border-[none] before:content-[''] before:absolute before:inset-0 before:p-0.5 before:rounded-[30px] before:[background:linear-gradient(90deg,rgba(41,41,41,1)_0%,rgba(49,49,49,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none bg-white h-auto"
      >
        <span className="bg-[linear-gradient(90deg,rgba(41,41,41,1)_0%,rgba(49,49,49,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Roboto',Helvetica] font-semibold text-base">
          View Our Work
        </span>
      </Button>
    </>
  );
};
