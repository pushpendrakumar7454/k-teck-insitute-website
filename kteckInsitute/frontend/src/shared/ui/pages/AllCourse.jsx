
import { course } from "../components/course";
import CourseHome from "../components/CourseHome";
import KtecBrand from "../components/KtecBrand";

const AllCourse = () => {
  return (
    <section className="min-h-screen bg-[#050505] px-4 py-14 sm:px-6 lg:px-8">

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">

        {course.map((course) => (
          <CourseHome
            key={course.id}
            course={course}
          />
        ))}

      </div>
      <KtecBrand/>

    </section>
  );
};

export default AllCourse;
