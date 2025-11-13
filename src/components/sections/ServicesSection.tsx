import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { serviceCategories } from "../../data/landingPageData"; // Import serviceCategories

// Flatten the service categories to get a list of all services
const allServices = serviceCategories.flatMap(category =>
  category.items.map(item => ({ label: item.label, icon: item.icon }))
);

export const ServicesSection = (): JSX.Element => {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  // Handle navigation to the next service
  const handleNextService = () => {
    const nextIndex = (currentServiceIndex + 1) % allServices.length;
    setCurrentServiceIndex(nextIndex);
    // Image change logic will be handled by updating currentImageSrc based on the new index.
  };

  // Handle navigation to the previous service
  const handlePrevService = () => {
    const prevIndex = (currentServiceIndex - 1 + allServices.length) % allServices.length;
    setCurrentServiceIndex(prevIndex);
    // Image change logic will be handled by updating currentImageSrc based on the new index.
  };

  const currentService = allServices[currentServiceIndex];

  // Reverting to a single, known image source as a placeholder.
  // The user can replace this image later.
  const currentImageSrc = "/adobe-express---file--17--1.png";

  return (
    <>
      <section id="services" className="absolute top-[1118px] left-[calc(50.00%_-_288px)]">
        <h2 className="h-[82px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[70px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
          WHERE WE EXCEL
        </h2>

        <p className="mt-[10px] w-[505px] h-[46px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
          From concept to code — we deliver tailored digital solutions built to
          perform, scale, and inspire.
        </p>
      </section>

      {/* Image Container */}
      {/* Adjusted positioning and dimensions to better contain the image */}
      <div className="absolute top-[1399px] left-[110px] w-[370px] h-[375px] bg-white rounded-[185px/187.5px] border-[26px] border-solid border-black flex items-center justify-center overflow-hidden">
        {/* Service Image - This will now fit within the container */}
        <img
          className="object-cover w-full h-full" // Make image fit container
          alt={`${currentService.label} image`} // Reverted alt text to be dynamic again
          src={currentImageSrc} // Use the original image as a placeholder
        />
      </div>

      <div className="absolute top-[1442px] left-[423px] w-[51px] h-[51px] bg-black rounded-[25.5px]" />

      {/* Service Name Display */}
      <div
        className="inline-flex items-center gap-7 absolute top-[1322px] left-[724px] cursor-pointer"
      >
        <div className="relative w-[60px] h-[55px] bg-[#141414] rounded-[10px]">
          <div className="absolute top-[7px] left-[7px] w-[46px] h-[41px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-white text-[40px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
            {/* Displaying index + 1 for service number */}
            {currentServiceIndex + 1}
          </div>
        </div>

        <h3 className="[font-family:'Roboto',Helvetica] text-[#292929] text-[40px] whitespace-nowrap flex items-center justify-center font-light text-center tracking-[0] leading-[normal]">
          {currentService.label} {/* Display dynamic service name */}
        </h3>
      </div>

      {/* Pagination Dots - These should also be dynamic */}
      <div className="inline-flex items-center gap-[18px] absolute top-[1768px] left-[881px]">
        {allServices.map((_, index) => ( // Map over allServices for dots
          <div
            key={index}
            className={`w-3 h-3 rounded-md ${
              index === currentServiceIndex // Highlight active dot
                ? "bg-[#323232]"
                : "bg-white border border-solid border-black"
            }`}
          />
        ))}
      </div>

      {/* Right Arrow */}
      <img
        className="absolute top-[1534px] left-[1284px] w-20 h-20 cursor-pointer" // Added cursor-pointer
        alt="Next Service"
        src="/nrk-media-next-1.svg"
        onClick={handleNextService} // Add onClick handler
      />

      {/* Left Arrow */}
      <img
        className="absolute top-[1534px] left-[580px] w-20 h-20 cursor-pointer" // Added cursor-pointer
        alt="Previous Service"
        src="/nrk-media-next.svg"
        onClick={handlePrevService} // Add onClick handler
      />

      {/* Other elements remain the same for now */}
      <div className="absolute top-[1713px] left-40 w-[125px] h-[123px] bg-black rounded-[62.5px/61.5px]" />
      <img
        className="absolute top-[1415px] left-[660px] w-[624px] h-[317px] object-cover"
        alt="Subtract"
        src="/subtract.png"
      />
      <Button className="absolute top-[1666px] left-[1149px] w-[163px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(38,38,38,1)_0%,rgba(50,50,50,1)_100%)] text-white font-semibold text-base h-auto">
        LEARN MORE
      </Button>
      <img
        className="top-[281px] left-[931px] absolute w-[83px] h-[83px] object-cover"
        alt="Grid"
        src="/grid-1.png"
      />
    </>
  );
};
