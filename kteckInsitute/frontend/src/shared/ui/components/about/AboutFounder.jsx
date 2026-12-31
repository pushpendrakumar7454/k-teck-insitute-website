
const AboutFounder = () => {
  return (
    <div className="grid items-center gap-7 md:grid-cols-2 md:gap-12">
      <div className="relative mx-auto w-full max-w-[430px] overflow-hidden rounded-xl border border-white/[0.08]">
        <img
          src="/founder.png"
          alt="Founder and Director of K-TEC"
          className="aspect-[5/4] w-full object-cover object-[center_18%]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <div className="absolute bottom-5 left-5">
          <p className="text-[15px] font-medium text-white">
            Founder & Director
          </p>
          <p className="mt-1 text-[11px] text-gray-300">
            K-TEC Institute
          </p>
        </div>
      </div>

      <div>
        <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
          LEADERSHIP
        </span>

        <h3 className="mt-3 text-[25px] font-medium leading-snug text-white sm:text-[30px]">
          Guiding Students
          <br />
          Towards Success.
        </h3>

        <p className="mt-4 text-[13px] leading-7 text-gray-400">
          At K-TEC Institute, our focus is on helping students
          understand technology, develop practical abilities
          and move forward with confidence.
        </p>

        <p className="mt-3 text-[13px] leading-7 text-gray-400">
          We believe that the right guidance and consistent
          learning can help every student take the next step
          towards their goals.
        </p>

        <div className="mt-6 h-px w-12 bg-teal-400/60" />
      </div>
    </div>
  );
};

export default AboutFounder;
