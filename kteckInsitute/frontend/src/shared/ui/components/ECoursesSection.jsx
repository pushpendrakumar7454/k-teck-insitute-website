
import AllCourse from "../pages/AllCourse";
import CourseHome from "./CourseHome";

const courses = [
  {
    id: 1,
    image: "/courses/course1.jpg",
    live: true,
    tags: [
      "Data Analytics with Gen AI",
      "Data Science",
      "AI Engineering",
    ],
    title: "Complete Data Science + AI Engineering",
    price: "₹28,799",
    oldPrice: "₹39,999",
    discount: "28% OFF",
    link: "#course-1",
  },

  {
    id: 2,
    image: "/courses/course2.jpg",
    live: true,
    tags: [
      "Agentic AI",
      "Expert MAANG Guidance",
      "Product Building",
    ],
    title: "4.0 Software Engineering with Gen & Agentic AI Cohort",
    price: "₹14,999",
    oldPrice: "₹19,999",
    discount: "25% OFF",
    link: "#course-2",
  },

  {
    id: 3,
    image: "/courses/course3.jpg",
    live: true,
    tags: [
      "Product Building",
      "Community Access",
      "Gamified Learning",
    ],
    title: "3.0 Job Ready AI Powered Cohort",
    price: "₹13,999",
    oldPrice: "₹15,999",
    discount: "13% OFF",
    link: "#course-3",
  },

  {
    id: 4,
    image: "/courses/course4.jpg",
    live: true,
    tags: [
      "Full Stack Development",
      "MERN Stack",
      "Project Building",
    ],
    title: "Complete Full Stack Web Development",
    price: "₹12,999",
    oldPrice: "₹17,999",
    discount: "28% OFF",
    link: "#course-4",
  },

  {
    id: 5,
    image: "/courses/course5.jpg",
    live: true,
    tags: [
      "Python Programming",
      "Backend Development",
      "Django",
    ],
    title: "Python & Django Backend Development",
    price: "₹9,999",
    oldPrice: "₹14,999",
    discount: "33% OFF",
    link: "#course-5",
  },

  {
    id: 6,
    image: "/courses/course6.jpg",
    live: true,
    tags: [
      "Frontend Development",
      "React.js",
      "Tailwind CSS",
    ],
    title: "Advanced Frontend Development with React",
    price: "₹8,999",
    oldPrice: "₹12,999",
    discount: "30% OFF",
    link: "#course-6",
  },

  {
    id: 7,
    image: "/courses/course7.jpg",
    live: true,
    tags: [
      "UI/UX Design",
      "Figma",
      "Creative Design",
    ],
    title: "Professional UI/UX Design Masterclass",
    price: "₹7,999",
    oldPrice: "₹10,999",
    discount: "27% OFF",
    link: "#course-7",
  },

  {
    id: 8,
    image: "/courses/course8.jpg",
    live: true,
    tags: [
      "Machine Learning",
      "Deep Learning",
      "Python",
    ],
    title: "Machine Learning & Deep Learning Program",
    price: "₹15,999",
    oldPrice: "₹21,999",
    discount: "27% OFF",
    link: "#course-8",
  },

  {
    id: 9,
    image: "/courses/course9.jpg",
    live: true,
    tags: [
      "Digital Marketing",
      "SEO",
      "Social Media Marketing",
    ],
    title: "Complete Digital Marketing Course",
    price: "₹6,999",
    oldPrice: "₹9,999",
    discount: "30% OFF",
    link: "#course-9",
  },

  {
    id: 10,
    image: "/courses/course10.jpg",
    live: true,
    tags: [
      "Graphic Design",
      "Photoshop",
      "Illustrator",
    ],
    title: "Professional Graphic Design Masterclass",
    price: "₹5,999",
    oldPrice: "₹8,999",
    discount: "33% OFF",
    link: "#course-10",
  },
];

const ECoursesSection = () => {
  return (
    <section
      id="ecourses"
      className="relative overflow-hidden bg-[#050505] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-32 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-teal-500/[0.06] blur-[130px]"></div>

      <div className="relative z-10 mx-auto max-w-[1320px]">

        {/* SECTION HEADING */}
        <div className="mb-9 text-center sm:mb-12">

          <span className="inline-flex rounded-full border border-teal-400/25 bg-teal-400/[0.05] px-4 py-1.5 text-[10px] font-medium tracking-[2px] text-teal-300 sm:text-xs">
            K-TEC E-COURSES
          </span>

          <h2 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Learn. Build.{" "}
            <span className="text-teal-400">
              Grow.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[560px] text-xs leading-relaxed text-gray-400 sm:text-sm">
            Explore industry-focused courses and develop the skills
            you need to build your future.
          </p>
        </div>

        {/* COURSE CARDS */}
        <div className="grid cursor-pointer grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
          {courses.slice(0,3).map((course) => (
            <CourseHome
              key={course.id}
              course={course}
            />
          ))}

        </div>  
      </div>
    </section>
  );
};

export default ECoursesSection;
