
const journey = [
  {
    step: "01",
    title: "The Beginning",
    description:
      "Start with strong fundamentals and build a clear understanding of technology.",
  },
  {
    step: "02",
    title: "Building Skills",
    description:
      "Practice concepts, explore new tools and work on practical projects.",
  },
  {
    step: "03",
    title: "Moving Forward",
    description:
      "Develop confidence and prepare to take on professional challenges.",
  },
];

const AboutJourney = () => {
  return (
    <div>
      <div className="mb-7">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          THE LEARNING JOURNEY
        </span>

        <h3 className="mt-2 text-[23px] font-medium text-white sm:text-[27px]">
          Every Step Builds Something.
        </h3>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {journey.map((item) => (
          <div
            key={item.step}
            className="relative rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 sm:p-6"
          >
            <span className="text-[12px] font-medium tracking-wider text-teal-400">
              STEP {item.step}
            </span>

            <h4 className="mt-4 text-[16px] font-medium text-white">
              {item.title}
            </h4>

            <p className="mt-2 text-[13px] leading-6 text-gray-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutJourney;
