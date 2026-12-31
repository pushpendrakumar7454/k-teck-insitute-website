
const AboutFeatures = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

      {/* FEATURE 1 */}
      <div className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:shadow-[0_0_22px_rgba(20,184,166,0.07)]">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/20 bg-teal-400/[0.06] text-teal-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 3 3 8l9 5 9-5-9-5Z" />
            <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
          </svg>
        </div>

        <h3 className="text-lg font-medium text-white">
          Practical Learning
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Learn by building projects and applying your knowledge
          to real-world challenges.
        </p>
      </div>

      {/* FEATURE 2 */}
      <div className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:shadow-[0_0_22px_rgba(20,184,166,0.07)]">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/20 bg-teal-400/[0.06] text-teal-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 3v18M3 12h18" />
            <circle cx="12" cy="12" r="9" />
          </svg>
        </div>

        <h3 className="text-lg font-medium text-white">
          Industry Skills
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Develop relevant technical skills that prepare you
          for professional opportunities.
        </p>
      </div>

      {/* FEATURE 3 */}
      <div className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:shadow-[0_0_22px_rgba(20,184,166,0.07)]">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/20 bg-teal-400/[0.06] text-teal-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="10" cy="7" r="4" />
            <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>

        <h3 className="text-lg font-medium text-white">
          Expert Guidance
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Get guidance and support throughout your learning
          and development journey.
        </p>
      </div>

      {/* FEATURE 4 */}
      <div className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:shadow-[0_0_22px_rgba(20,184,166,0.07)]">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-teal-400/20 bg-teal-400/[0.06] text-teal-300">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
            <circle cx="12" cy="12" r="5" />
          </svg>
        </div>

        <h3 className="text-lg font-medium text-white">
          Creative Thinking
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          Build confidence, explore ideas and turn creativity
          into meaningful work.
        </p>
      </div>

    </div>
  );
};

export default AboutFeatures;
