import React from "react";

const SmallBadge = () => {
  return (
    <section className="relative flex min-h-[400px] w-full items-center justify-center overflow-hidden bg-[#050707] px-5 py-20">

      {/* Main Teal Glow */}
      <div className="absolute left-1/2 top-1/2 h-[350px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/[0.06] blur-[120px]" />

      {/* Top Glow */}
      <div className="absolute left-1/2 top-0 h-[220px] w-[550px] -translate-x-1/2 rounded-full bg-teal-500/[0.05] blur-[100px]" />

      {/* Bottom Glow */}
      <div className="absolute bottom-[-100px] left-1/2 h-[200px] w-[650px] -translate-x-1/2 rounded-full bg-teal-400/[0.04] blur-[100px]" />

      {/* Side Glows */}
      <div className="absolute left-[-100px] top-1/2 h-[220px] w-[220px] -translate-y-1/2 rounded-full bg-teal-500/[0.04] blur-[100px]" />

      <div className="absolute right-[-100px] top-1/2 h-[220px] w-[220px] -translate-y-1/2 rounded-full bg-teal-500/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">

        {/* Small Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/[0.05] px-5 py-2 shadow-[0_0_10px_rgba(45,212,191,0.06)]">

          <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_6px_1px_rgba(45,212,191,0.35)]" />

          <span className="text-[11px] font-medium tracking-[2.5px] text-teal-300">
            OUR EDGE
          </span>

        </div>

        {/* Main Heading */}
        <h2 className="text-3xl font-normal leading-[1.3] tracking-tight text-white sm:text-4xl md:text-[46px]">

          We Think Smarter. We Move{" "}

          <span className="text-teal-400 drop-shadow-[0_0_5px_rgba(45,212,191,0.25)]">
            Faster.
          </span>

          <br className="hidden sm:block" />

          We Deliver Better.

        </h2>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm font-normal leading-7 text-gray-400 sm:text-base">
          We combine innovative thinking, efficient execution, and
          uncompromising quality to create solutions that make a
          meaningful difference.
        </p>

      </div>
    </section>
  );
};

export default SmallBadge;