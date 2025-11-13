import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { navigationLinks, serviceCategories } from "../../data/landingPageData";

export const Header = (): JSX.Element => {
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  return (
    <header className="absolute top-[31px] left-[calc(50.00%_-_680px)] w-[1360px] h-[86px] bg-white rounded-[100px] shadow-[0px_4px_4px_#4d4d4d40,inset_0px_4px_4px_#a4a4a440] z-50">
      <img
        className="top-[19px] left-[38px] w-[183px] h-12 absolute object-cover"
        alt="Frame"
        src="/frame-60-2.png"
      />

      <nav className="absolute top-[34px] left-[260px] flex items-center gap-[80px]">
        {navigationLinks.map((link, index) => (
          <div
            key={index}
            className="relative flex items-center gap-1 cursor-pointer"
            onMouseEnter={() => link.hasDropdown && setIsServicesDropdownOpen(true)}
            onClick={() => {
              if (link.label === "Services") {
                if (link.hasDropdown && !isServicesDropdownOpen) {
                  // If it's the "Services" link and it has a dropdown,
                  // and the dropdown is not open, navigate to the href.
                  window.location.href = link.href;
                } else if (!link.hasDropdown) {
                  // If it doesn't have a dropdown, navigate directly.
                  window.location.href = link.href;
                }
              } else if (!link.hasDropdown) {
                // For other links without dropdowns, navigate directly.
                window.location.href = link.href;
              }
            }}
          >
            <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-[normal]">
              {link.label}
            </span>
            {link.hasDropdown && (
              <img
                className={`w-5 h-5 transition-transform duration-200 ${
                  isServicesDropdownOpen ? "rotate-90" : ""
                }`}
                alt="Dropdown"
                src="/mingcute-right-line.svg"
              />
            )}

            {link.hasDropdown && isServicesDropdownOpen && (
              <div
                className="absolute top-[calc(100%+20px)] left-1/2 -translate-x-1/2 w-[1100px] bg-white rounded-[15px] shadow-[0px_4px_4px_#4d4d4d40] p-8 flex gap-8"
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                onMouseLeave={() => setIsServicesDropdownOpen(false)}
              >
                {serviceCategories.map((category, catIndex) => (
                  <div
                    key={catIndex}
                    className="flex flex-col gap-4"
                  >
                    <h3 className="[font-family:'Roboto',Helvetica] font-semibold text-black text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                      {category.title}
                    </h3>
    {category.items.map((item, itemIndex) => (
      <a
        key={itemIndex}
        href={item.href}
        className="flex items-center gap-2 cursor-pointer"
        onClick={(e) => {
          if (item.href && item.href !== '#') {
            window.location.href = item.href;
          } else {
            e.preventDefault(); // Prevent default if href is '#' or missing
          }
        }}
      >
        {item.icon && (
          <item.icon className="w-5 h-5" />
        )}
        <span className="[font-family:'Poppins',Helvetica] font-light text-black text-[15px] tracking-[0] leading-[normal] whitespace-nowrap">
          {item.label}
        </span>
      </a>
    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="absolute top-1/2 -translate-y-1/2 right-[12px] flex items-center gap-4">
        <div className="w-[117px] h-[43px] flex gap-1 bg-white rounded-[20px] overflow-hidden border border-solid border-black">
          <div className="flex items-center justify-center mt-[13px] w-[63px] h-[18px] ml-3 [font-family:'Roboto',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
            Dark Mode
          </div>
          <img
            className="mt-[9px] w-[25px] h-[25px]"
            alt="Solar moon line"
            src="/solar-moon-line-duotone.svg"
          />
        </div>
        <Button className="w-[183px] h-[43px] rounded-[30px] bg-[linear-gradient(90deg,rgba(38,38,38,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
          Book a Meeting
        </Button>
      </div>
    </header>
  );
};
