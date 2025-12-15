"use client";

import Image from "next/image";

export default function HowItWorks() {
  const steps = [
    {
      title: "Browse & Select",
      description:
        "Explore our extensive catalog of premium gift items. Filter by category, price, or recipient to find the perfect fit.",
      icon: "/Browse-icon.svg",
      sideImage: "/ellipse-frame1.svg",
    },
    {
      title: "Customize & Brand",
      description:
        "Personalize your selected gifts with your logo, message, and brand colors. Our design team ensures flawless execution.",
      icon: "/customize-icon.svg",
      sideImage: "/ellipse-frame2.svg",
    },
    {
      title: "Confirm",
      description:
        "Review your selections and design details before final approval. Every piece is crafted exactly as you envision.",
      icon: "/confirm-icon.svg",
      sideImage: "/ellipse-frame3.svg",
    },
    {
      title: "Delivery",
      description:
        "We handle secure packaging, careful branding, and seamless nationwide delivery to your doorstep.",
      icon: "/delivery-icon.svg",
      sideImage: null, // NO ABSOLUTE IMAGE
    },
  ];

  return (
    <section className="py-20 relative bg-white">
      
      <div className="absolute inset-0 h-32 pointer-events-none w-full">
        <Image
          src="/wavy-line.svg"
          alt="Wavy Line"
          width={1200}
          height={150}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* HEADER */}
      <div className="text-center mb-12">
        <p className="text-sm md:text-lg text-gray-600">
          Your Path to Memorable Gifting:
        </p>
        <h2 className="text-3xl font-semibold text-[#0A1B3D] mt-1">
          How It Works
        </h2>
      </div>

      {/* TIMELINE */}
      <div className="max-w-6xl mx-auto px-0">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative z-10">
          {steps.map((step, i) => (
            <div key={i} className="text-center px-4 relative">

              {/* ⭐ ABSOLUTE IMAGE (ONLY FIRST 3 ITEMS) */}
              {step.sideImage && (
                <Image
                  src={step.sideImage}
                  alt="Decoration"
                  width={100}
                  height={100}
                  className="
                    absolute -right-15 top-1/5 -translate-y-2/2 
                    hidden md:block
                  "
                />
              )}

              {/* ICON CIRCLE */}
              <div className="mx-auto w-16 h-16 rounded-full bg-[#E8EEFA] flex items-center justify-center shadow-md mb-4">
                <div className="relative w-20 h-20">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* TITLE */}
              <h3 className="font-semibold md:text-lg text-[#0A1B3D] mb-2">
                {step.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm md:text-base max-w-[70%] md:max-w-[90%] mx-auto leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
