"use client";

import Image from "next/image";

// ------------------ MOBILE ARRAY ------------------
const mobileItems = [
  {
    title: "Mobile Layout Item 1",
    image: "/mobile-branding.svg",
  },
  {
    title: "Mobile Layout Item 2",
    image: "/mobile-quality.svg",
  },
  {
    title: "Nationwide Delivery",
    image: "/delivery.svg",
  },
  {
    title: "Custom Orders",
    image: "/custom.svg",
  },
  {
    title: "Timely Delivery",
    image: "/timely.svg",
  },
];

// ------------------ DESKTOP ARRAY ------------------
const desktopItems = [
  {
    title: "Strategic Branding, Not Just Printing",
    image: "/branding.svg",
  },
  {
    title: "High Quality Materials",
    image: "/quality.svg",
  },
  {
    title: "Nationwide Delivery",
    image: "/delivery.svg",
  },
  {
    title: "Custom Orders & Corporate Discounts",
    image: "/custom.svg",
  },
  {
    title: "Timely Delivery, Zero Stress",
    image: "/timely.svg",
  },
];

export default function WhyChoose() {
  return (
    <section
      className="text-white py-16 px-0 md:px-5 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('/sectionbg.svg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#00001B] opacity-10"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-center text-[#FFFFFF] text-sm md:text-2xl uppercase mb-10">
          WHY CHOOSE CDS SPACE
        </h2>

        {/* ------------------------------------------------------ */}
        {/*                    MOBILE VERSION                     */}
        {/* ------------------------------------------------------ */}
        <div className="grid grid-cols-1 gap-2 md:hidden">
          {mobileItems.map((item, idx) => (
            <div key={idx} className="w-full">
              <div className="relative mx-auto overflow-hidden">
                <Image
                  src={item.image}
                 width={255}
                 height={198}
                  alt={item.title}
                  className="object-contain w-full object-center"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ------------------------------------------------------ */}
        {/*                    DESKTOP VERSION                    */}
        {/* ------------------------------------------------------ */}
        <div className="hidden md:grid md:grid-cols-3 gap-2 max-w-6xl mx-auto">

          {" "}
            {/* Row 1: First 2 items */}{" "}
            <div className="col-span-1 md:col-span-3 grid md:grid-cols-2 gap-2 -mb-4">
              {" "}
              {desktopItems.slice(0, 2).map((item, idx) => (
                <div key={idx} className="overflow-hidden">
                  {" "}
                  <div className="relative w-full h-56 md:h-70 ">
                    {" "}
                    <Image
                      src={item.image}
                      fill
                      alt={item.title}
                      className="object-contain object-center"
                    />{" "}
                  </div>{" "}
                </div>
              ))}{" "}
              </div>{" "}

              {/* Row 2: Remaining 3 items */}{" "}
            <div className="md:col-span-3 grid md:grid-cols-3 gap-2">
              {" "}
              {desktopItems.slice(2).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center text-center overflow-hidden"
                >
                  {" "}
                  <div className="relative w-full h-56 md:h-70 lg:h-80">
                    {" "}
                    <Image
                      src={item.image}
                      fill
                      alt={item.title}
                      className="object-contain object-center"
                    />{" "}
                  </div>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>

          <p className="mt-10 text-center max-w-[60%] md:max-w-[90%] mx-auto text-[#D9D9D9] text-sm md:text-2xl"> Because gifting isn&apos;t about the price, it&apos;s about the impression that lasts. </p>
          {/* dummy here  */}
           
      </div>
    </section>
  );
}
