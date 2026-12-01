import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Check } from "lucide-react";
import { getCourseById } from "../../shared/services/siteService";
import { formatCurrency } from "../../shared/utils/formatCurrency";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getCourseById(id).then((data) => {
      if (!cancelled) {
        setCourse(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="mx-auto max-w-6xl px-4 py-14 text-sm text-body sm:px-6">
        Loading…
      </p>
    );
  }

  if (!course) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-ink">Course not found</h1>
        <p className="mt-2 text-sm text-body">
          This course isn't available right now.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          Back to all courses
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-body hover:text-ink"
      >
        <ArrowLeft size={16} />
        All courses
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-brand-50">
            {course.thumbnail ? (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-brand-600">
                <BookOpen size={56} />
              </div>
            )}
          </div>

          <h1 className="mt-8 text-3xl font-semibold text-ink">
            {course.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-body">
            {course.shortDescription}
          </p>

          <h2 className="mt-10 text-lg font-semibold text-ink">
            What's included
          </h2>
          <ul className="mt-4 space-y-3">
            {course.includes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-body"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Check size={14} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <p className="text-3xl font-semibold text-ink">
            {formatCurrency(course.price)}
          </p>
          <Link
            to="/#download"
            className="mt-5 block rounded-lg bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Enrol in the app
          </Link>
          <p className="mt-3 text-center text-xs text-body">
            Purchases and course access happen in the Arthbix app.
          </p>
        </aside>
      </div>
    </section>
  );
}
