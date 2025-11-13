import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { clientLogos } from "../../data/landingPageData"; // Import clientLogos

export const ClientsPartnersSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[3404px] left-[calc(50.00%_-_391px)]">
        <h2 className="h-[164px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal]">
          TOGETHER, WE CREATE <br />
          WHAT'S NEXT
        </h2>

        <p className="mt-[5px] w-[529px] h-[46px] ml-[126px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Our clients aren't just brands — they're partners in
          building technology that moves people and businesses forward.
        </p>
      </section>

      <div className="absolute top-[3492px] left-[calc(50.00%_+_467px)] w-[162px] h-[162px] rounded-[81px] border border-solid border-[#292929]" />

      <div className="absolute top-[3522px] left-[calc(50.00%_+_498px)] w-[102px] h-[102px] rounded-[51px] border border-solid border-[#292929]" />

      <img
        className="absolute top-[3502px] left-[calc(50.00%_+_478px)] w-[141px] h-[142px]"
        alt="Trusted by"
        src="/trusted-by-trusted-by-trusted-by-trusted-by.svg"
      />

      <img
        className="top-[3557px] left-[1253px] absolute w-8 h-8 object-cover"
        alt="Shield"
        src="/shield--2--1.png"
      />

      <div className="absolute top-[3751px] left-[62px] w-[1316px] h-[196px] flex gap-[4.4px]">
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className="w-[259.6px] h-[196.25px] bg-[#ffffff33] rounded-[15px] shadow-[2px_2px_4px_#99999940,inset_2px_2px_4px_#77777733] backdrop-blur-[3px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(3px)_brightness(100%)]"
            />
          ))}
      </div>

      <div className="absolute top-[3951px] left-[62px] w-[1316px] h-[196px] flex gap-[4.4px]">
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className="w-[259.6px] h-[196.25px] bg-[#ffffff33] rounded-[15px] shadow-[2px_2px_4px_#99999940,inset_2px_2px_4px_#77777733] backdrop-blur-[3px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(3px)_brightness(100%)]"
            />
          ))}
      </div>

      <div className="absolute top-[4152px] left-[62px] w-[1316px] h-[196px] flex gap-[4.4px]">
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className="w-[259.6px] h-[196.25px] bg-[#ffffff33] rounded-[15px] shadow-[2px_2px_4px_#99999940,inset_2px_2px_4px_#77777733] backdrop-blur-[3px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(3px)_brightness(100%)]"
            />
          ))}
      </div>

      <img
        className="top-[3386px] left-14 absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      {[153, 417, 683, 947, 1209].map((leftPos, colIndex) => (
        <div
          key={colIndex}
          className="absolute top-[3831px] w-[84px] h-[435px] flex flex-col gap-[165px]"
          style={{ left: `${leftPos}px` }}
        >
          {clientLogos
            .slice(colIndex * 3, colIndex * 3 + 3)
            .map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-[78px] h-[35px] [font-family:'Roboto',Helvetica] font-medium text-black text-3xl tracking-[0] leading-[normal] whitespace-nowrap"
              >
                {logo}
              </div>
            ))}
        </div>
      ))}
    </>
  );
};
