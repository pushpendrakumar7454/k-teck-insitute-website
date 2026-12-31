
const highlights = [
  {
    number: "01",
    title: "Practical Learning",
    description:
      "Learn through hands-on projects, assignments and real-world practice.",
  },
  {
    number: "02",
    title: "Industry Skills",
    description:
      "Develop technical knowledge and skills relevant to today's industry.",
  },
  {
    number: "03",
    title: "Expert Guidance",
    description:
      "Get the right guidance and support throughout your learning journey.",
  },
];

const AboutHighlights = () => {
  return (
    <div>
      <div className="mb-7">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          WHY K-TEC
        </span>

        <h3 className="mt-2 text-[23px] font-medium text-white sm:text-[27px]">
          Learning That Moves You Forward.
        </h3>

        <p className="mt-2 max-w-xl text-[13px] leading-6 text-gray-500">
          A learning environment focused on building knowledge,
          confidence and practical skills.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.number}
            className="group rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 transition-all duration-300 hover:border-teal-400/25 hover:shadow-[0_0_20px_rgba(20,184,166,0.06)] sm:p-6"
          >
            <span className="text-[11px] font-medium text-teal-400">
              {item.number}
            </span>

            <h4 className="mt-4 text-[16px] font-medium text-white">
              {item.title}
            </h4>

            <p className="mt-2 text-[13px] leading-6 text-gray-500">
              {item.description}
            </p>

            <div className="mt-5 h-px w-8 bg-teal-400/50 transition-all duration-300 group-hover:w-14" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutHighlights;
