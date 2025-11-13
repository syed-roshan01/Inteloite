import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { contactMethods, socialIcons } from "../../data/landingPageData"; // Import contactMethods and socialIcons

export const ContactUsSection = (): JSX.Element => {
  return (
    <>
      <section className="absolute top-[7464px] left-[calc(50.00%_-_382px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          LET'S BUILD TOGETHER
        </h2>

        <p className="mt-[8px] w-[470px] h-[46px] ml-[146px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          Have an idea, project, or collaboration in mind?
          <br /> We'd love to hear from you.
        </p>
      </section>

      <Card className="absolute top-[7648px] left-[calc(50.00%_-_28px)] w-[687px] h-[795px] bg-white rounded-[15px] shadow-[2px_2px_4px_#48484833,inset_2px_2px_4px_#61616133]">
        <CardContent className="p-0">
          <form className="absolute top-[53px] left-[42px] right-[42px] flex flex-col gap-[20px]">
            <div className="flex flex-col gap-1.5">
              <Label className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px]">
                Fullname
              </Label>
              <Input className="h-[50px] bg-white rounded-[10px] border border-solid border-[#b7b7b7]" />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px]">
                Email
              </Label>
              <Input className="h-[50px] bg-white rounded-[10px] border border-solid border-[#b7b7b7]" />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px]">
                Phone
              </Label>
              <Input className="h-[50px] bg-white rounded-[10px] border border-solid border-[#b7b7b7]" />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px]">
                Industry Type
              </Label>
              <Select>
                <SelectTrigger className="h-[50px] bg-white rounded-[10px] border border-solid border-[#b7b7b7]">
                  <SelectValue placeholder="Select the Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="[font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px]">
                Message
              </Label>
              <Textarea className="h-[187px] bg-white rounded-[10px] border border-solid border-[#b7b7b7]" />
            </div>

            <Button className="ml-[291px] w-[338px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(40,40,40,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="absolute top-[7648px] left-[53px] flex flex-col gap-[100px]">
        {contactMethods.map((method, index) => (
          <div key={index} className="flex items-start gap-[21px]">
            <div className="w-[100px] h-[92px] flex items-center justify-center rounded-[15px] shadow-[2px_2px_4px_#5d5c5c33] bg-[linear-gradient(90deg,rgba(41,41,41,1)_0%,rgba(50,50,50,1)_100%)]">
              <img
                className="w-[50px] h-[50px] object-cover"
                alt={method.title}
                src={method.icon}
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#303030] text-[22px] tracking-[0] leading-10">
                {method.title}
              </h3>
              <p className="[font-family:'Poppins',Helvetica] font-light text-[#303030] text-lg tracking-[0] leading-[25px] whitespace-pre-line">
                {method.value}
              </p>
              <p className="[font-family:'Poppins',Helvetica] font-light text-black text-xs tracking-[0] leading-5">
                {method.note}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute top-[8164px] left-[52px] w-[500px] h-[1610px]">
        <h3 className="absolute top-0 left-[calc(50.00%_-_249px)] w-[497px] h-10 flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-[#303030] text-[22px] tracking-[0] leading-10">
          Follow Us
        </h3>

        <div className="absolute top-[62px] left-px flex gap-[25px]">
          {socialIcons.map((icon, index) => (
            <img
              key={index}
              className="w-[30px] h-[30px] object-cover"
              alt={icon.alt}
              src={icon.src}
            />
          ))}
        </div>
      </div>
    </>
  );
};
