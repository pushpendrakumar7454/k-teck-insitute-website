
function Section1() {
  const skills = [
    "WEB DEVELOPMENT",
    "GRAPHIC DESIGN",
    "VIDEO EDITING",
    "3D ANIMATION",
    "UI / UX DESIGN"
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d0d] text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[15%] top-[-180px] h-[450px] w-[450px] rounded-full bg-teal-300/[0.08] blur-[130px]" />
        <div className="absolute bottom-[-200px] right-0 h-[450px] w-[450px] rounded-full bg-teal-400/[0.08] blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(153,246,228,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(153,246,228,0.12)_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto grid min-h-[75vh] max-w-7xl items-center gap-8 px-5 py-10 sm:min-h-[88vh] sm:gap-12 sm:px-8 sm:py-16 lg:grid-cols-2">

        {/* Left Content */}
        <div className="hero-left relative z-10">

          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-teal-300/20 bg-teal-300/[0.06] px-3 py-2 sm:mb-7">
            <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_12px_#5eead4]" />
            <span className="text-[9px] font-small tracking-[2px] text-teal-200 sm:text-[10px] ">
              K-TEC · CREATIVE INSTITUTE
            </span>
          </div>

          <h1 className="max-w-xl text-[35px] font-semibold leading-[1.12] tracking-[-1.2px] sm:text-[46px] sm:leading-[1.2] sm:tracking-[-1.5px] md:text-[52px]">
            Learn Skills.
            <br />
            <span className="text-teal-300">Design Ideas.</span>
            <br />
            Build Your Future.
          </h1>

          <p className="mt-4 max-w-md text-[13px] leading-[1.7] text-gray-400 sm:mt-6 sm:text-[15px] sm:leading-7">
            Discover a new way to learn technology, multimedia and animation.
            Turn your imagination into practical skills and create work that
            makes you stand out.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8">
            <a
              href="#courses"
              className="group inline-flex items-center gap-3 rounded-lg bg-teal-300 px-5 py-3 text-xs font-bold text-[#071110] transition duration-300 hover:-translate-y-1 hover:bg-teal-200 hover:shadow-[0_10px_35px_rgba(94,234,212,0.2)] sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Start Journey
              <span className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs font-medium text-gray-300 transition hover:text-teal-300 sm:text-sm"
            >
              Discover K-TEC
              <span className="text-teal-300">→</span>
            </a>
          </div>

          {/* Bottom Information */}
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-4 border-t border-white/10 pt-5 sm:mt-12 sm:gap-x-8 sm:pt-6">
            <div>
              <p className="text-base font-semibold text-white sm:text-lg">
                Creative
              </p>
              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                Think differently
              </p>
            </div>

            <div className="border-l border-white/10 pl-4 sm:pl-7">
              <p className="text-base font-semibold text-white sm:text-lg">
                Practical
              </p>
              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                Learn by doing
              </p>
            </div>

            <div className="border-l border-white/10 pl-4 sm:pl-7">
              <p className="text-base font-semibold text-white sm:text-lg">
                Future Ready
              </p>
              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                Build your career
              </p>
            </div>
          </div>
        </div>

        {/* Right Creative Workspace
            Hidden on phones, visible from 640px */}
        <div className="workspace relative mx-auto hidden w-full max-w-[530px] sm:block">

          <div className="absolute inset-10 rounded-full bg-teal-300/10 blur-[90px]" />

          <div className="relative z-20 mb-4 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[1px] text-teal-300">
              THE CREATIVE SPACE
            </span>
            <span className="flex items-center gap-2 text-[10px] text-gray-500">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              IDEAS IN MOTION
            </span>
          </div>

          {/* Main Workspace */}
          <div className="workspace-card relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#101919] shadow-[0_25px_90px_rgba(0,0,0,0.5)]">

            {/* Window Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-300/80" />
                <span className="h-2 w-2 rounded-full bg-teal-300" />
              </div>

              <p className="text-[10px] tracking-[1px] text-gray-500">
                CREATIVE WORKSPACE
              </p>

              <span className="text-xs text-teal-300">✦</span>
            </div>

            {/* Workspace Content */}
            <div className="grid grid-cols-[1fr_105px] gap-3 p-4 sm:grid-cols-[1fr_125px] sm:gap-4 sm:p-5">

              {/* Design Preview */}
              <div className="design-preview relative flex min-h-[285px] flex-col justify-between overflow-hidden rounded-xl border border-teal-300/10 bg-[#071211] p-4 sm:p-5">

                <div className="relative z-10">
                  <p className="text-[9px] tracking-[1px] text-teal-300">
                    EXPLORE YOUR CREATIVITY
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold  sm:text-3xl">
                    Make
                    <br />
                    Something
                    <br />
                    <span className="text-teal-300">Amazing.</span>
                  </h2>
                </div>

                {/* Artwork */}
                <div className="artwork-shape absolute right-[-20px] top-[55px] h-40 w-40 sm:right-[-5px] sm:h-48 sm:w-48">
                  <div className="absolute inset-0 rounded-full border border-teal-300/40" />
                  <div className="absolute inset-4 rounded-full border border-dashed border-teal-200/50" />
                  <div className="absolute inset-9 rotate-45 rounded-[30px] border border-teal-100/50 bg-gradient-to-br from-teal-300/40 to-teal-900/10 shadow-[0_0_50px_rgba(45,212,191,0.2)]" />

                  <div className="absolute inset-0 flex items-center justify-center text-7xl font-black italic text-teal-100 drop-shadow-[0_0_20px_rgba(94,234,212,0.6)]">
                    K
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-[9px] tracking-[1px] text-gray-500">
                    DESIGN / CREATE / INSPIRE
                  </span>
                  <span className="text-sm text-teal-300">✳</span>
                </div>
              </div>

              {/* Side Tools */}
              <div className="flex flex-col gap-3">

                <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#172322] p-3">
                  <span className="text-[9px] tracking-wider text-gray-500">
                    DESIGN
                  </span>
                  <div className="flex h-12 items-center justify-center text-2xl text-teal-300">
                    ◈
                  </div>
                  <p className="text-[10px] font-medium text-gray-300">
                    Graphics
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#172322] p-3">
                  <span className="text-[9px] tracking-wider text-gray-500">
                    DEVELOP
                  </span>
                  <div className="flex h-12 items-center justify-center text-xl font-bold text-teal-300">
                    {"</>"}
                  </div>
                  <p className="text-[10px] font-medium text-gray-300">
                    Coding
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#172322] p-3">
                  <span className="text-[9px] tracking-wider text-gray-500">
                    CREATE
                  </span>
                  <div className="flex h-12 items-center justify-center text-2xl text-teal-300">
                    ✧
                  </div>
                  <p className="text-[10px] font-medium text-gray-300">
                    Animation
                  </p>
                </div>

              </div>
            </div>

            {/* Bottom Strip */}
            <div className="mx-4 mb-4 flex items-center justify-between rounded-lg border border-teal-300/10 bg-teal-300/[0.05] px-4 py-3 sm:mx-5 sm:mb-5">
              <div>
                <p className="text-[9px] tracking-[2px] text-gray-500">
                  YOUR NEXT CHAPTER
                </p>
                <p className="mt-1 text-xs font-semibold text-teal-100">
                  Start with your imagination.
                </p>
              </div>
              <span className="text-xl text-teal-300">↗</span>
            </div>
          </div>

          {/* Floating Labels */}
          <div className="floating-tag absolute -right-2 top-[20%] z-20 rounded-lg border border-teal-300/20 bg-[#14201f] px-3 py-2 shadow-xl sm:-right-5">
            <span className="text-[10px] font-semibold tracking-wider text-teal-200">
              ✦ THINK BIG
            </span>
          </div>

          <div className="floating-tag-two absolute -bottom-5 left-[10%] z-20 rounded-lg border border-white/10 bg-[#14201f] px-4 py-3 shadow-xl">
            <p className="text-[9px] tracking-[2px] text-gray-500">
              MADE FOR CREATORS
            </p>
            <p className="mt-1 text-xs font-semibold text-white">
              Your ideas matter.
            </p>
          </div>

        </div>
      </section>

      {/* Course Marquee */}
      <section className="relative z-10 mt-4 overflow-hidden border-y border-white/10 bg-white/[0.025] py-5">
        <div className="course-marquee flex w-max items-center gap-9">
          {[...skills, ...skills].map((item, index) => (
            <div key={index} className="flex items-center gap-9">
              <span className="whitespace-nowrapc cursor-pointer text-[11px] font-semibold text-gray-400">
                {item}
              </span>
              <span className="text-teal-300">✳</span>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}

export default Section1;
