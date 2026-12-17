
import React from "react";

const FounderSection = () => {
  return (
    <section className="relative w-full min-h-[650px] md:min-h-[720px] overflow-hidden bg-[#050909] text-white">

      {/* Founder Image */}
      <img
        src="/founder.png"
        alt="Founder and Director of K-TEC"
        className="absolute inset-0 w-full h-full object-cover object-[center_20%] md:object-[center_15%]"
      />

      {/* Dark + Teal Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-[#006b68]/45 to-[#005c59]/95" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[650px] md:min-h-[720px] items-end">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pb-10 pt-48 md:pb-16 md:pt-56">

          <div className="max-w-3xl">

            {/* Small Heading */}
            <p className="text-[#d5e8df] text-xs sm:text-sm md:text-base font-normal tracking-[0.5px] mb-2">
              MESSAGE FROM
            </p>

            {/* Main Heading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-white mb-4">
              THE FOUNDER & DIRECTOR
            </h2>

            {/* Founder Message */}
            <p className="text-white/90 text-[13px] sm:text-sm md:text-base  font-normal">
              “Our vision is to bridge the gap between education and
              industry by providing practical,<br/> creative and career-focused
              training. At K-TEC, we believe every student has the potential
              to learn,<br/>create and build a successful future.”
            </p>

            {/* Founder Name */}
            <div className="mt-6">
              <p className="text-white/85 text-xs sm:text-sm italic mb-1">
                With best wishes,
              </p>

              <h3 className="text-lg sm:text-xl font-medium tracking-wide text-white">
                NITIN KHANTWAL
              </h3>

              <div className="w-12 h-[2px] bg-white/80  rounded-full" />

              <p className="text-white/75 text-[10px] sm:text-xs mt-2 tracking-wider">
                FOUNDER & DIRECTOR, K-TEC
              </p>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default FounderSection;
