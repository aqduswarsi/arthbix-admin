import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import { getPublishedCourses } from "../../shared/services/siteService";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getPublishedCourses().then((data) => {
      if (!cancelled) {
        setCourses(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold text-ink">Our courses</h1>
      <p className="mt-2 text-sm text-body">
        Choose a course and start learning at your own pace.
      </p>

      {loading && <p className="mt-10 text-sm text-body">Loading courses…</p>}

      {!loading && courses.length === 0 && (
        <p className="mt-10 rounded-2xl border border-line bg-white p-8 text-center text-sm text-body">
          New courses are on the way. Check back soon.
        </p>
      )}

      {courses.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}
