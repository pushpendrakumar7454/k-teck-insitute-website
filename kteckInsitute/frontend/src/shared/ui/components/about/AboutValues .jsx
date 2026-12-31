
const AboutValues = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 sm:p-7">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          OUR MISSION
        </span>

        <h4 className="mt-3 text-[20px] font-medium text-white">
          Making Learning Meaningful.
        </h4>

        <p className="mt-3 text-[13px] leading-7 text-gray-500">
          Our mission is to make technical education practical
          and accessible, helping students gain knowledge,
          confidence and professional skills.
        </p>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 sm:p-7">
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          OUR VISION
        </span>

        <h4 className="mt-3 text-[20px] font-medium text-white">
          Inspiring Future Creators.
        </h4>

        <p className="mt-3 text-[13px] leading-7 text-gray-500">
          Our vision is to encourage creative thinkers and
          skilled professionals who can use technology to
          create meaningful solutions.
        </p>
      </div>
    </div>
  );
};

export default AboutValues;
