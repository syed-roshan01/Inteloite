import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { coreValues } from "../../data/landingPageData"; // Import coreValues

export const AboutUsSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[5609px] left-[calc(50.00%_-_300px)]">
        <h2 className="h-[164px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal]">
          ABOUT INTELOITE <br />
          TECHNOLOGIES
        </h2>

        <p className="mt-[14px] w-[470px] h-[46px] ml-[64px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Where creativity meets technology — and ideas turn into impact.
        </p>
      </section>

      <Card className="absolute top-[5974px] left-[calc(50.00%_-_667px)] w-[554px] h-[601px] rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133] bg-[linear-gradient(180deg,rgba(41,41,41,1)_0%,rgba(50,50,50,1)_100%)]">
        <CardContent className="p-0">
          <p className="absolute top-[81px] left-[93px] w-[449px] h-[440px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-white text-base tracking-[0] leading-10">
            Inteloite Technologies is a digital technology studio driven by
            curiosity and a passion for innovation.
            <br />
            <br />
            We help businesses grow smarter by combining design, development,
            and data to create meaningful digital experiences.
            <br />
            <br />
            Founded on the belief that technology should be simple, human, and
            purposeful, we partner with brands to build products that inspire
            trust, transform workflows, and shape the future.
          </p>
        </CardContent>
      </Card>

      <Card className="absolute top-[5974px] left-[calc(50.00%_-_105px)] w-[378px] h-[296px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133]">
        <CardContent className="p-0">
          <div className="absolute top-[38px] left-[55px] w-[369px] h-[222px] flex flex-col gap-[22px]">
            <h3 className="flex items-center justify-center ml-[3px] w-[104px] h-10 [font-family:'Roboto',Helvetica] font-medium text-black text-[22px] tracking-[0] leading-10 whitespace-nowrap">
              {coreValues[0].title}
            </h3>
            <p className="flex items-center justify-center w-[365px] h-40 [font-family:'Poppins',Helvetica] font-light text-black text-base tracking-[0] leading-10 whitespace-pre-line">
              {coreValues[0].description}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[5974px] left-[calc(50.00%_+_281px)] w-[378px] h-[296px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133]">
        <CardContent className="p-0">
          <div className="absolute top-[38px] left-[55px] w-[319px] h-[222px] flex flex-col gap-[62px]">
            <h3 className="flex items-center justify-center ml-[3px] w-[118px] h-10 [font-family:'Roboto',Helvetica] font-medium text-black text-[22px] tracking-[0] leading-10 whitespace-nowrap">
              {coreValues[1].title}
            </h3>
            <p className="flex items-center justify-center w-[315px] h-[120px] [font-family:'Poppins',Helvetica] font-light text-black text-base tracking-[0] leading-10 whitespace-pre-line">
              {coreValues[1].description}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[6279px] left-[calc(50.00%_-_105px)] w-[378px] h-[296px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133]">
        <CardContent className="p-0">
          <div className="absolute top-[42px] left-[55px] w-[337px] h-[222px] flex flex-col gap-[62px]">
            <h3 className="flex items-center justify-center ml-[3px] w-[106px] h-10 [font-family:'Roboto',Helvetica] font-medium text-black text-[22px] tracking-[0] leading-10 whitespace-nowrap">
              {coreValues[2].title}
            </h3>
            <p className="flex items-center justify-center w-[333px] h-[120px] [font-family:'Poppins',Helvetica] font-light text-black text-base tracking-[0] leading-10 whitespace-pre-line">
              {coreValues[2].description}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[6279px] left-[calc(50.00%_+_281px)] w-[378px] h-[296px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133]">
        <CardContent className="p-0">
          <img
            className="absolute top-[5px] left-[7px] w-[371px] h-[290px] rounded-[15px] object-cover"
            alt="Rectangle"
            src="/rectangle-54.png"
          />
        </CardContent>
      </Card>

      <img
        className="top-[5526px] left-[138px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />

      <div className="absolute top-[5706px] left-[calc(50.00%_+_448px)] w-[162px] h-[162px] rounded-[81px] border border-solid border-[#292929]" />

      <div className="absolute top-[5736px] left-[calc(50.00%_+_479px)] w-[102px] h-[102px] rounded-[51px] border border-solid border-[#292929]" />

      <img
        className="absolute top-[5716px] left-[calc(50.00%_+_459px)] w-[141px] h-[142px]"
        alt="Clarity creativity"
        src="/clarity-creativity-collabration-empathy.svg"
      />

      <img
        className="top-[5771px] left-[1234px] absolute w-8 h-8 object-cover"
        alt="Shield"
        src="/shield--2--2.png"
      />
    </>
  );
};
