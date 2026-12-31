
const AboutIntro = () => {
  return (
    <div className="grid min-w-0 items-center gap-7 md:grid-cols-2 md:gap-12">
      <div>
        <div className="mb-4 flex items-center gap-2.5">
          <span className="h-px w-7 bg-teal-400" />
          <span className="text-[10px] font-semibold tracking-[2.5px] text-teal-300">
            ABOUT K-TEC
          </span>
        </div>

        <h2 className="text-[30px] font-medium leading-[1.2] tracking-tight text-white sm:text-[34px] lg:text-[38px]">
          Building Skills.
          <br />
          <span className="text-teal-400">Creating Futures.</span>
        </h2>
      </div>

      <div>
        <p className="border-l border-teal-400/40 pl-5 text-[13px] leading-7 text-gray-400 sm:text-sm">
          K-TEC Institute brings technology, creativity and
          practical learning together. We help students build
          real-world skills, work on practical projects and
          prepare for professional opportunities.
        </p>

        <a
          href="#courses"
          className="group mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-white transition-colors duration-300 hover:text-teal-300"
        >
          Explore Courses
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </div>
  );
};

export default AboutIntro;
