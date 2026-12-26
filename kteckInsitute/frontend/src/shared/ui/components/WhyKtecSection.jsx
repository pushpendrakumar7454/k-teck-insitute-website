
const ktecPoints = [
  "Learn by Building Real Projects",
  "Practical Skills for Real Careers",
  "Modern Tools & Industry Technologies",
  "Learn at Your Own Pace",
  "Guidance for Your Career Growth",
];

const otherPoints = [
  "Mostly Focused on Theory",
  "Limited Real-World Practice",
  "Traditional Learning Methods",
  "Less Focus on Individual Progress",
  "Learning Without Clear Career Direction",
];

const WhyKtecSection = () => {
  return (
    <section
      id="why-ktec"
      className="relative overflow-hidden bg-[#050505] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-40 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-teal-500/[0.05] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1150px]">

        {/* SECTION HEADING */}
        <div className="mb-9 text-center sm:mb-12">

          <span className="inline-flex rounded-full border border-teal-400/25 bg-teal-400/[0.05] px-4 py-1.5 text-[11px] font-medium tracking-[2px] text-teal-300 sm:text-sm">
            THE K-TEC DIFFERENCE
          </span>

          <h2 className="mx-auto mt-4 max-w-[800px] text-[32px] font-medium leading-tight tracking-tight text-white sm:text-[40px] lg:text-[46px]">
            A Better Way to{" "}
            <span className="text-teal-400">
              Learn, Build & Grow
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[620px] text-sm leading-relaxed text-gray-400 sm:text-base">
            Discover a learning experience that goes beyond
            textbooks and helps you develop skills for the real world.
          </p>
        </div>

        {/* COMPARISON BOX */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#090909] p-3 shadow-[0_0_25px_rgba(0,181,160,0.05)] sm:gap-5 sm:p-5 md:grid-cols-2 lg:gap-6 lg:p-6">

          {/* K-TEC CARD */}
          <div className="relative overflow-hidden rounded-xl border border-teal-400/30 bg-[#0b1210] p-5 shadow-[0_0_22px_rgba(0,181,160,0.10)] transition-all duration-300 hover:border-teal-400/50 hover:shadow-[0_0_30px_rgba(0,181,160,0.16)] sm:p-6">

            {/* CARD GLOW */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-teal-400/[0.08] blur-[80px]" />

            {/* CARD HEADER */}
            <div className="relative mb-7 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-400/[0.08]">
                <svg
                  className="h-7 w-7 text-teal-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m12 3 2.4 5.1 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8L12 3Z"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  K-TEC Institute
                </h3>
                <p className="text-xs text-teal-300 sm:text-sm">
                  Learn Beyond Limits
                </p>
              </div>

              <span className="ml-auto rounded-full border border-teal-400/25 bg-teal-400/[0.08] px-2.5 py-1 text-[9px] font-semibold tracking-wide text-teal-300 sm:text-[10px]">
                OUR APPROACH
              </span>
            </div>

            {/* K-TEC POINTS */}
            <div className="relative space-y-6">
              {ktecPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-teal-400/40 bg-teal-400/[0.10]">
                    <svg
                      className="h-3.5 w-3.5 text-teal-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                    </svg>
                  </div>

                  <p className="text-[15px] leading-relaxed text-gray-200 sm:text-base">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TRADITIONAL LEARNING CARD */}
          <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-5 transition-all duration-300 hover:border-white/20 sm:p-6">

            {/* CARD HEADER */}
            <div className="mb-7 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <svg
                  className="h-7 w-7 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3 3 8l9 5 9-5-9-5Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m3 12 9 5 9-5M3 16l9 5 9-5"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Traditional Learning
                </h3>
                <p className="text-xs text-gray-500 sm:text-sm">
                  A Conventional Approach
                </p>
              </div>
            </div>

            {/* OTHER POINTS */}
            <div className="space-y-6">
              {otherPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-red-500/35 bg-red-500/[0.07]">
                    <svg
                      className="h-3.5 w-3.5 text-red-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m7 7 10 10M17 7 7 17"
                      />
                    </svg>
                  </div>

                  <p className="text-[15px] leading-relaxed text-gray-300 sm:text-base">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM MESSAGE */}
        <p className="mt-8 text-center text-sm text-gray-400 sm:text-base">
          Your future deserves more than just theory.
          <span className="ml-1 font-medium text-teal-400">
            Start building it with K-TEC.
          </span>
        </p>

      </div>
    </section>
  );
};

export default WhyKtecSection;
