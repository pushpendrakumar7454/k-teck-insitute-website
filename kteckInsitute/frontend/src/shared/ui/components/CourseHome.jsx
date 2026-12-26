
const CourseHome = ({ course }) => {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-teal-400/20 bg-[#0b0b0b] p-3.5 shadow-[0_0_18px_rgba(0,181,160,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-[0_0_30px_rgba(0,181,160,0.18)] sm:p-4">

      {/* COURSE IMAGE */}
      <div className="relative overflow-hidden rounded-lg bg-[#151515]">
        <img
          src={course.image}
          alt={course.title}
          className="aspect-[1.55/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />

        {/* LIVE BADGE */}
        {course.live && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold text-red-500 shadow-lg">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500"></span>
            LIVE
          </span>
        )}

        {/* PLAY ICON */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/60 shadow-[0_0_20px_rgba(20,184,166,0.15)] backdrop-blur-sm">
            <svg
              className="ml-1 h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5.5v13l10-6.5-10-6.5Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* COURSE TAGS */}
      <div className="mt-4 flex flex-wrap gap-2 cursor-pointer">
        {course.tags.map((tag, index) => (
          <span
            key={index}
            className="rounded-full  border border-white/20 bg-white/[0.02] px-2.5 py-1 text-[10px] text-gray-300 transition-all duration-300 group-hover:border-teal-400/30 sm:text-[11px]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* COURSE TITLE */}
      <h3 className="mt-4 min-h-[68px] text-[19px] font-medium leading-[1.4] text-white transition-colors duration-300 group-hover:text-teal-50 sm:text-xl">
        {course.title}
      </h3>

      {/* PRICE SECTION */}
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[17px] text-white">
              Price
            </span>

            {/* GREEN PRICE */}
            <span className="text-[21px] font-medium text-teal-400 drop-shadow-[0_0_8px_rgba(45,212,191,0.20)]">
              {course.price}
            </span>

            <span className="text-[11px] text-gray-500 line-through">
              {course.oldPrice}
            </span>
          </div>

          {/* DISCOUNT */}
          <span className="rounded-sm bg-teal-400/[0.12] px-2 py-1 text-[9px] font-semibold text-teal-300">
            {course.discount}
          </span>
        </div>

        {/* CHECK COURSE BUTTON */}
        <a
          href={course.link}
          className="mt-5 inline-flex items-center gap-3 rounded-lg border border-teal-400/30 bg-teal-400/[0.03] px-4 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:border-teal-400/60 hover:bg-teal-400/[0.09] hover:text-teal-300 hover:shadow-[0_0_15px_rgba(20,184,166,0.12)]"
        >
          Check Course

          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14m-6-6 6 6-6 6"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default CourseHome;
