import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { formatCurrency } from "../../shared/utils/formatCurrency";

export default function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-brand-50">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-600">
            <BookOpen size={40} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-ink">{course.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-body">
          {course.shortDescription}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-lg font-semibold text-ink">
            {formatCurrency(course.price)}
          </span>
          <span className="text-sm font-medium text-brand-600">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}
