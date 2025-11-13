import React from "react";
import { Separator } from "../../components/ui/separator";
import { footerCompany, footerHelp, footerServices, socialIcons } from "../../data/landingPageData"; // Import footer data and socialIcons

export const Footer = (): JSX.Element => {
  return (
    <footer className="absolute top-[9442px] left-0 w-[1440px] h-[606px]">
      <div className="absolute top-[73px] left-3.5 w-[340px] h-[139px]">
        <img
          className="top-px left-[66px] w-px h-[100px] absolute object-cover"
          alt="Line"
          src="/line-99.svg"
        />
        <img
          className="top-[53px] left-4 w-[100px] h-px absolute object-cover"
          alt="Line"
          src="/line-100.svg"
        />
        <div className="absolute top-2.5 left-[23px] w-[87px] h-[87px] rounded-[43.5px] border-2 border-dashed border-[#31313199]" />
        <img
          className="absolute top-3.5 left-[15px] w-px h-[79px]"
          alt="Vector"
          src="/vector-16.svg"
        />
        <img
          className="absolute top-[102px] left-[107px] w-[225px] h-px"
          alt="Vector"
          src="/vector-19.svg"
        />
        <img
          className="absolute top-[11px] left-[11px] w-[7px] h-1"
          alt="Vector"
          src="/vector-17.svg"
        />
        <img
          className="absolute top-[91px] left-3 w-1.5 h-[5px]"
          alt="Vector"
          src="/vector-18.svg"
        />
        <img
          className="absolute top-[66px] left-[3px] w-2.5 h-1.5"
          alt="Group"
          src="/group-322.png"
        />
        <div className="absolute top-11 -left-1 h-3.5 flex items-center justify-center -rotate-90 [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
          Tech
        </div>
        <div className="absolute top-[105px] left-[165px] h-3.5 flex items-center justify-center [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
          Future Integration
        </div>
        <div className="absolute top-[22px] left-[212px] h-3.5 flex items-center justify-center [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
          Cutting-edge
        </div>
        <img
          className="absolute top-[99px] left-[106px] w-1 h-1.5"
          alt="Vector"
          src="/vector-21.svg"
        />
        <img
          className="absolute top-[100px] left-[329px] w-[5px] h-1.5"
          alt="Vector"
          src="/vector-22.svg"
        />
        <img
          className="absolute top-0 left-[65px] w-1 h-0.5"
          alt="Vector"
          src="/vector-23.svg"
        />
        <img
          className="absolute top-[52px] left-4 w-0.5 h-px"
          alt="Vector"
          src="/vector-24.svg"
        />
        <img
          className="absolute top-[53px] left-4 w-px h-0.5"
          alt="Vector"
          src="/vector-25.svg"
        />
        <img
          className="absolute top-[99px] left-[65px] w-0.5 h-[3px]"
          alt="Vector"
          src="/vector-26.svg"
        />
        <img
          className="absolute top-[99px] left-[67px] w-0.5 h-0.5"
          alt="Vector"
          src="/vector-27.svg"
        />
        <img
          className="absolute top-[52px] left-[110px] w-0.5 h-[3px]"
          alt="Vector"
          src="/vector-28.svg"
        />
        <img
          className="absolute top-[119px] left-[223px] w-[47px] h-5"
          alt="Vector"
          src="/vector-29.svg"
        />
        <img
          className="absolute top-[122px] left-[267px] w-[7px] h-1"
          alt="Vector"
          src="/vector-30.svg"
        />
        <img
          className="absolute top-[117px] left-[276px] w-2.5 h-[7px]"
          alt="Vector"
          src="/vector-31.svg"
        />
        <img
          className="absolute top-[118px] left-[280px] w-px h-1"
          alt="Vector"
          src="/vector-32.svg"
        />
        <img
          className="absolute top-[120px] left-[279px] w-1 h-px"
          alt="Vector"
          src="/vector-33.svg"
        />
        <img
          className="absolute top-8 left-[279px] w-[42px] h-px"
          alt="Vector"
          src="/vector-34.svg"
        />
        <img
          className="absolute top-[30px] left-[319px] w-[5px] h-[5px]"
          alt="Vector"
          src="/vector-35.svg"
        />
        <img
          className="absolute top-8 left-[181px] w-7 h-px"
          alt="Vector"
          src="/vector-36.svg"
        />
        <img
          className="absolute top-[30px] left-[179px] w-1.5 h-2"
          alt="Vector"
          src="/vector-37.svg"
        />
      </div>

      <img
        className="top-[93px] left-[47px] w-[248px] h-[65px] absolute object-cover"
        alt="Frame"
        src="/frame-60-2.png"
      />

      <div className="absolute top-[301px] left-[47px] flex gap-[25px]">
        {socialIcons.map((icon, index) => (
          <img
            key={index}
            className="w-[30px] h-[30px] object-cover"
            alt={icon.alt}
            src={icon.src}
          />
        ))}
      </div>

      <div className="absolute top-[93px] left-[496px] flex flex-col [font-family:'Poppins',Helvetica] font-normal text-[#323232] text-[15px] tracking-[0] leading-10">
        <span className="font-semibold">
          Top 5 Services
        </span>
        {footerServices.map((service, index) => (
          <span key={index}>
            {service}
          </span>
        ))}
      </div>

      <div className="absolute top-[93px] left-[887px] flex flex-col [font-family:'Poppins',Helvetica] font-normal text-[#323232] text-[15px] tracking-[0] leading-10">
        <span className="font-semibold">
          Company
        </span>
        {footerCompany.map((item, index) => (
          <span key={index}>
            {item}
          </span>
        ))}
      </div>

      <div className="absolute top-[93px] left-[1206px] flex flex-col [font-family:'Poppins',Helvetica] font-normal text-[#323232] text-[15px] tracking-[0] leading-10">
        <span className="font-semibold">
          Get Help
        </span>
        {footerHelp.map((item, index) => (
          <span key={index}>
            {item}
          </span>
        ))}
      </div>

      <Separator className="absolute top-[504px] left-0 w-[1440px]" />

      <div className="absolute top-[517px] left-9 h-10 flex items-center justify-center [font-family:'Poppins',Helvetica] font-normal text-[#313131] text-[10px] tracking-[0] leading-10 whitespace-nowrap">
        © 2025 Inteloite Technologies Private Limited. All rights reserved.
      </div>

      <div className="absolute top-[517px] left-[1232px] h-10 flex items-center justify-center [font-family:'Poppins',Helvetica] font-normal text-[#313131] text-[10px] tracking-[0] leading-10 whitespace-nowrap">
        Privacy Policy&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Terms
        of Use
      </div>
    </footer>
  );
};
