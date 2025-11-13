import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { testimonials } from "../../data/landingPageData"; // Import testimonials

export const TestimonialsSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[4505px] left-[calc(50.00%_-_291px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          VOICES OF TRUST
        </h2>

        <p className="mt-[4px] w-[529px] h-[46px] ml-[25px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Every partnership we build begins with understanding and ends with
          impact.
        </p>
      </section>

      <Card className="absolute top-[4765px] left-[calc(50.00%_-_658px)] w-[554px] h-[357px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133] z-10">
        <CardContent className="p-0">
          <img
            className="top-[23px] left-[238px] absolute w-[89px] h-[89px] object-cover"
            alt="Quotation"
            src="/quotation-1.png"
          />
          <p className="top-[180px] left-[57px] text-[#292929] absolute w-[441px] h-[69px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[0].quote}
          </p>
          <img
            className="absolute top-[295px] left-[217px] w-32 h-32 object-cover"
            alt="Ellipse"
            src={testimonials[0].image}
          />
          <div className="top-[432px] left-[calc(50.00%_-_62px)] absolute h-[27px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-black text-lg text-center tracking-[0] leading-[normal]">
            {testimonials[0].name}
          </div>
          <div className="top-[461px] left-[calc(50.00%_-_43px)] absolute h-[23px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[0].destination}
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[4820px] left-[calc(50.00%_-_278px)] w-[554px] h-[357px] rounded-[15px] shadow-[2px_2px_4px_#54545433] bg-[linear-gradient(90deg,rgba(41,41,41,1)_0%,rgba(50,50,50,1)_100%)] z-20">
        <CardContent className="p-0">
          <img
            className="top-[40px] left-[237px] absolute w-[89px] h-[89px] object-cover"
            alt="Quotation"
            src="/quotation-1.png"
          />
          <p className="top-[172px] left-[62px] text-white absolute w-[441px] h-[69px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[1].quote}
          </p>
          <img
            className="absolute top-[295px] left-[219px] w-32 h-32 object-cover"
            alt="Ellipse"
            src={testimonials[1].image}
          />
          <div className="absolute top-[434px] left-[calc(50.00%_-_62px)] h-[27px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-black text-lg text-center tracking-[0] leading-[normal]">
            {testimonials[1].name}
          </div>
          <div className="absolute top-[463px] left-[calc(50.00%_-_43px)] h-[23px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[1].destination}
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[4765px] left-[calc(50.00%_+_104px)] w-[554px] h-[357px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133] z-10">
        <CardContent className="p-0">
          <img
            className="top-[19px] left-[243px] absolute w-[89px] h-[89px] object-cover"
            alt="Quotation"
            src="/quotation-1.png"
          />
          <p className="top-[179px] left-[61px] text-[#292929] absolute w-[441px] h-[69px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[2].quote}
          </p>
          <img
            className="absolute top-[295px] left-[220px] w-32 h-32 object-cover"
            alt="Ellipse"
            src={testimonials[2].image}
          />
          <div className="top-[433px] left-[calc(50.00%_+_4px)] absolute h-[27px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-black text-lg text-center tracking-[0] leading-[normal]">
            {testimonials[2].name}
          </div>
          <div className="top-[462px] left-[calc(50.00%_+_23px)] absolute h-[23px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-[15px] text-center tracking-[0] leading-[normal]">
            {testimonials[2].destination}
          </div>
        </CardContent>
      </Card>

      <div className="absolute top-[5352px] left-[calc(50.00%_-_63px)] w-[125px] h-5 flex gap-[15px]">
        {Array(4)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className={`w-5 h-5 rounded-[10px] ${
                index === 0
                  ? "bg-[#2a2a2a]"
                  : "border border-solid border-[#2a2a2a]"
              }`}
            />
          ))}
      </div>
    </>
  );
};
