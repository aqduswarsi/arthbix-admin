import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, BookOpen, Headphones } from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import CourseCard from "../components/CourseCard";
import AppDownloadBanner from "../components/AppDownloadBanner";
import { getPublishedCourses } from "../../shared/services/siteService";

const highlights = [
  {
    icon: BookOpen,
    title: "Practical courses",
    text: "Step-by-step video lessons you can follow at your own pace, in Hindi and English.",
  },
  {
    icon: Award,
    title: "Certificate on completion",
    text: "Finish a course and receive a certificate you can share with clients and employers.",
  },
  {
    icon: Headphones,
    title: "Mentor support",
    text: "Stuck on something? Reach our mentors over chat and call.",
  },
];

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    let cancelled = false;
    getPublishedCourses().then((data) => {
      if (!cancelled) setCourses(data.slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <HeroSlider />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink md:text-3xl">
              Our courses
            </h2>
            <p className="mt-2 text-sm text-body">
              Pick a course and start learning today.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            View all
          </Link>
        </div>

        {courses.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      <AppDownloadBanner />
    </>
  );
}
