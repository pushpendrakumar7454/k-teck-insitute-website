
const AboutMission = () => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

      <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0d0d] p-6 transition-all duration-500 hover:border-teal-400/30 hover:shadow-[0_0_25px_rgba(20,184,166,0.07)] sm:p-7">
        <span className="text-xs font-semibold tracking-[2px] text-teal-400">
          OUR MISSION
        </span>

        <h3 className="mt-4 text-2xl font-medium text-white">
          Making Learning
          <span className="text-teal-400"> Meaningful.</span>
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          Our mission is to make quality education accessible
          through practical training, creative exploration and
          skills that help students grow professionally.
        </p>

        <div className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-teal-400/[0.04] blur-[55px] transition-all duration-700 group-hover:bg-teal-400/[0.09]" />
      </div>

      <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0d0d] p-6 transition-all duration-500 hover:border-teal-400/30 hover:shadow-[0_0_25px_rgba(20,184,166,0.07)] sm:p-7">
        <span className="text-xs font-semibold tracking-[2px] text-teal-400">
          OUR VISION
        </span>

        <h3 className="mt-4 text-2xl font-medium text-white">
          Creating Future
          <span className="text-teal-400"> Innovators.</span>
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          Our vision is to inspire the next generation of
          creators, developers and professionals who can
          make a positive impact through technology.
        </p>

        <div className="pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-teal-400/[0.04] blur-[55px] transition-all duration-700 group-hover:bg-teal-400/[0.09]" />
      </div>

    </div>
  );
};

export default AboutMission;
