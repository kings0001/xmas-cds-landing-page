"use client";

import Image from "next/image";

export default function Quotesection() {
  return (
    <section className="relative w-full min-h-[500px] flex justify-center items-center overflow-hidden bg-[#F4F6FB]">

      {/* Gradient overlay shape */}
<div className="absolute bottom-0 left-0 w-[120%] h-full
  bg-[linear-gradient(301deg,#1C4ED1_34.86%,#040B37_65.14%)] origin-bottom rotate-[-30.40deg]
  rounded-3xl">
</div>

      

      {/* WHITE CARD */}
      <div className="relative z-10 bg-white max-w-3xl w-[90%] rounded-bl-3xl shadow-xl p-10 text-center">

        {/* Quote icon */}
        <div className="text-7xl -mt-7 text-left font-bold">“</div>

        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-semibold text-[#0A1B3D] leading-tight">
          Rice feeds for a week. <br />
          <span className="text-blue-600">Your Brand</span> can speak for a year.
        </h1>

        {/* Paragraph */}
        <p className="mt-4 text-black md:text-base text-sm leading-relaxed">
          Invest in gifts that elevate your brand and forge stronger relationships.
          Let CDS Space help you craft an unforgettable corporate gifting experience this festive season.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row justify-center gap-4 flex-wrap">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">
            Start Your Order
          </button>

          <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition">
            Talk to Our Brand Experience Team
          </button>
        </div>

        {/* Spiral icon */}
        <Image
          src="/spiral-tree.svg"
          width={100}
          height={100}
          alt="decorative"
          className="absolute right-[-30px] bottom-[-30px] w-40 h-40  pointer-events-none hidden md:block"
        />
      </div>
    </section>
  );
}
