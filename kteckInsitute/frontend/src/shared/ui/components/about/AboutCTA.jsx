
const AboutCTA = () => {
  return (
    <div className="relative overflow-hidden rounded-xl border border-teal-400/15 bg-[#090c0c] px-5 py-9 text-center sm:px-8 sm:py-11">
      <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-teal-400/[0.06] blur-[65px]" />

      <div className="relative z-10">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          START YOUR JOURNEY
        </span>

        <h3 className="mx-auto mt-3 max-w-xl text-[23px] font-medium leading-snug text-white sm:text-[28px]">
          Ready to Build Your Future in Technology?
        </h3>

        <p className="mx-auto mt-3 max-w-lg text-[13px] leading-6 text-gray-500">
          Explore our courses and take your next step towards
          learning new skills and building your future.
        </p>

        <a
          href="#courses"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-teal-400/30 bg-teal-400/10 px-5 py-2.5 text-[12px] font-medium text-teal-300 transition-all duration-300 hover:border-teal-400/60 hover:bg-teal-400/15 hover:shadow-[0_0_16px_rgba(20,184,166,0.10)]"
        >
          Explore Courses
          <span>→</span>
        </a>
      </div>
    </div>
  );
};

export default AboutCTA;
