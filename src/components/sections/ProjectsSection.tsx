import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { categories, projectImages } from "../../data/landingPageData";

export const ProjectsSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[1947px] left-[calc(50.00%_-_431px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          OUR CLIENTS & PROJECTS
        </h2>
      </section>

      <div className="absolute top-[2135px] left-[calc(50.00%_-_658px)] w-[1314px] h-[99px] bg-[#ffffff33] rounded-[30px] overflow-visible shadow-[0px_4px_4px_#53535333,inset_0px_4px_4px_#8f8f8f33,inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)]">
        <div className="absolute top-[29px] left-11 flex items-center gap-[80px]">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`h-[41px] flex items-center px-4 whitespace-nowrap ${
                index === 0
                  ? "rounded-[30px] border border-solid border-black"
                  : ""
              }`}
            >
              <span className="[font-family:'Poppins',Helvetica] font-light text-black text-[15px] tracking-[0] leading-[normal]">
                {category}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute top-[30px] left-[950px] w-[165px] h-[41px]">
          <div className="absolute top-0 left-0 w-[163px] h-[41px] rounded-[5px] border border-solid border-black" />
          <div className="absolute top-[9px] left-[26px] h-[23px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-[15px] text-center tracking-[0] leading-[normal]">
            Sort By: Newest
          </div>
          <img
            className="top-[15px] left-[141px] w-3 h-3 absolute object-cover"
            alt="Image"
            src="/image-11-1.png"
          />
        </div>

        <Button className="absolute top-[30px] left-[1119px] w-[165px] h-[41px] rounded-[5px] bg-[linear-gradient(90deg,rgba(41,41,41,1)_0%,rgba(49,49,49,1)_100%)] text-white font-light text-[15px] h-auto">
          View All Works
        </Button>
      </div>

      <div className="absolute top-[1906px] left-[1267px] w-[109px] h-[109px] flex bg-[url(/arrow--2--1-1.png)] bg-[100%_100%]">
        <img
          className="mt-[43.8px] w-[19.5px] h-[23.38px] ml-[61.5px]"
          alt="Polygon"
          src="/polygon-1-1.svg"
        />
      </div>

      {projectImages.map((project, index) => (
        <img
          key={index}
          className={`absolute ${project.className} rounded-[30px] object-cover`}
          alt={project.alt}
          src={project.src}
        />
      ))}

      <img
        className="absolute top-[2846px] left-0 w-[451px] h-[691px]"
        alt="Group"
        src="/group-12-2.png"
      />

      <Card className="absolute top-[2580px] left-[calc(50.00%_-_230px)] w-[459px] h-[268px] bg-[#ffffff33] rounded-[15px] overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] z-40">
        <CardContent className="p-7">
          <h3 className="h-[30px] [font-family:'Poppins',Helvetica] font-medium text-black text-xl tracking-[0] leading-[normal]">
            Project Name
          </h3>

          <p className="mt-[13px] w-full h-[69px] [font-family:'Poppins',Helvetica] font-light text-black text-[15px] tracking-[0] leading-[normal]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore
          </p>

          <p className="mt-[13px] h-[23px] [font-family:'Poppins',Helvetica] font-medium text-black text-[15px] tracking-[0] leading-[normal]">
            Result: +50k Followers
          </p>

          <div className="mt-[13px] flex justify-end">
            <Button className="w-[180px] h-[39px] bg-white rounded-[30px] shadow-[0px_4px_4px_#6f6f6f33] text-black font-medium text-[15px] h-auto">
              View the work
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="absolute top-[3101px] left-[calc(50.00%_-_230px)] w-[459px] h-[114px] bg-[#ffffff33] rounded-[15px] overflow-hidden shadow-[0px_4px_4px_#64646433,inset_0px_4px_4px_#b2b2b240,inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)]">
        <CardContent className="p-0">
          <img
            className="top-[37px] left-[395px] w-10 h-10 absolute object-cover"
            alt="Image"
            src="/image-13.png"
          />

          <img
            className="top-[37px] left-6 w-10 h-10 absolute object-cover"
            alt="Image"
            src="/image-13.png"
          />

          <div className="absolute top-[31px] left-[calc(50.00%_-_84px)] h-[52px] flex flex-col items-center justify-center [font-family:'Poppins',Helvetica] font-normal text-black text-center tracking-[0] leading-[normal]">
            <span className="font-medium text-xl">
              Company Name
            </span>
            <span className="font-light text-[15px]">Marketing Agency</span>
          </div>
        </CardContent>
      </Card>
    </>
  );
};
