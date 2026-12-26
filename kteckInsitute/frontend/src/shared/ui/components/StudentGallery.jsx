
const galleryItems = [
  {
    id: 1,
    image: "/gallery/student-story-1.jpg",
    title: "Student Success Story",
    video: true,
    label: "STUDENT SUCCESS",
    className: "lg:col-span-1 lg:row-span-2",
  },
  {
    id: 2,
    image: "/gallery/student-group-1.jpg",
    title: "Our Learning Community",
    className: "lg:col-span-2 lg:row-span-1",
  },
  {
    id: 3,
    image: "/gallery/student-placement-1.jpg",
    title: "Placement Celebration",
    className: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 4,
    image: "/gallery/student-group-2.jpg",
    title: "Student Achievements",
    className: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 5,
    image: "/gallery/student-mentor.jpg",
    title: "Mentorship Moments",
    className: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: 6,
    image: "/gallery/student-story-2.jpg",
    title: "Student Experience",
    video: true,
    label: "STUDENT EXPERIENCE",
    className: "lg:col-span-1 lg:row-span-2",
  },
  {
    id: 7,
    image: "/gallery/student-batch.jpg",
    title: "Life at K-TEC",
    className: "lg:col-span-3 lg:row-span-1",
  },
];

const GalleryCard = ({ item }) => {
  return (
    <a
      href={item.video ? "#student-videos" : "#student-gallery"}
      aria-label={item.title}
      className={`group relative block min-h-[210px] overflow-hidden rounded-xl border border-white/10 bg-[#101010] transition-all duration-500 hover:border-teal-400/40 hover:shadow-[0_0_20px_rgba(0,181,160,0.12)] sm:min-h-[250px] lg:min-h-0 ${item.className}`}
    >
      {/* IMAGE */}
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* IMAGE OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 transition-all duration-300 group-hover:from-black/70" />

      {/* TOP RIGHT ARROW */}
      <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/80 text-white backdrop-blur-md transition-all duration-300 group-hover:border-teal-400/50 group-hover:bg-teal-500 group-hover:text-black">
        <svg
          className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17 17 7M7 7h10v10"
          />
        </svg>
      </div>

      {/* PLAY BUTTON */}
      {item.video && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-white/80 bg-black/35 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-teal-300 group-hover:bg-teal-500/20">
            <svg
              className="ml-1 h-6 w-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5.5v13l10-6.5-10-6.5Z" />
            </svg>
          </div>
        </div>
      )}

      {/* LABEL */}
      {item.label && (
        <div className="absolute bottom-4 left-4">
          <span className="rounded-md border border-teal-400/30 bg-black/75 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-teal-300 backdrop-blur-md sm:text-xs">
            {item.label}
          </span>
        </div>
      )}

      {/* HOVER TITLE */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-sm font-medium text-white drop-shadow-lg">
          {item.title}
        </p>
      </div>
    </a>
  );
};

const StudentGallery = () => {
  return (
    <section
      id="student-gallery"
      className="relative overflow-hidden bg-[#050505] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-16"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-40 h-[350px] w-[750px] -translate-x-1/2 rounded-full bg-teal-500/[0.06] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1320px]">

        {/* SECTION HEADING */}
        <div className="mb-8 text-center sm:mb-10">
          <span className="inline-flex rounded-full border border-teal-400/25 bg-teal-400/[0.05] px-4 py-1.5 text-[10px] font-medium tracking-[2px] text-teal-300 sm:text-xs">
            LIFE AT K-TEC
          </span>

          <h2 className="mx-auto mt-4 max-w-[800px] text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Moments That{" "}
            <span className="text-teal-400">
              Make Us Proud
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[600px] text-sm leading-relaxed text-gray-400 sm:text-base">
            A glimpse of our students, their achievements,
            learning experiences and the community we build together.
          </p>
        </div>

        {/* SINGLE GALLERY CONTAINER */}
        <div className="relative overflow-hidden rounded-2xl border border-teal-400/20 bg-[#090d0c] p-3 shadow-[0_0_25px_rgba(0,181,160,0.09)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,181,160,0.13)] sm:p-4 md:p-5 lg:p-6">

          {/* INNER SOFT GLOW */}
          <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-teal-400/[0.06] blur-[100px]" />

          {/* ALL GALLERY CARDS */}
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[190px] lg:gap-[18px]">
            {galleryItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default StudentGallery;
