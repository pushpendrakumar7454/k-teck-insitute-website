
const learningPoints = [
  {
    title: "Learn",
    description: "Understand concepts with clear guidance.",
  },
  {
    title: "Build",
    description: "Turn your knowledge into practical projects.",
  },
  {
    title: "Grow",
    description: "Improve your skills through consistent practice.",
  },
];

const AboutStats = () => {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#090c0c] px-5 py-7 sm:px-8 sm:py-9">
      <div className="mb-7">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          OUR APPROACH
        </span>

        <h3 className="mt-2 text-[23px] font-medium text-white sm:text-[27px]">
          From Learning to Building.
        </h3>
      </div>

      <div className="grid gap-7 sm:grid-cols-3 sm:gap-5">
        {learningPoints.map((item, index) => (
          <div key={item.title} className="flex gap-4">
            <span className="text-[25px] font-medium text-teal-400/70">
              0{index + 1}
            </span>

            <div>
              <h4 className="text-[16px] font-medium text-white">
                {item.title}
              </h4>

              <p className="mt-1 text-[13px] leading-6 text-gray-500">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutStats;
