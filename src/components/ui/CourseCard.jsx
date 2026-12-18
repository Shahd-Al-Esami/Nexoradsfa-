import { Link } from "react-router-dom";
import { ArrowRightIcon, StarIcon } from "../../icons/index";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function CourseCard({ course }) {
  const instructorName =
    typeof course.instructor === "string"
      ? course.instructor
      : course.instructor?.name ?? "Nexora Instructor";

  const instructorRole =
    typeof course.instructor === "object" ? course.instructor?.role : "";

  const targetHref = `/courses/${course.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#102A56]/10 bg-white shadow-[0_12px_32px_-18px_rgba(16,42,86,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0043FE]/35 hover:shadow-[0_22px_45px_-18px_rgba(0,67,254,0.28)]">
      {/* الصورة المصغّرة + شارة التصنيف والسعر */}
      <Link
        to={targetHref}
        className={`relative block aspect-[16/10] w-full overflow-hidden bg-[#060d1f] ${focusRing}`}
      >
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102A56] via-[#0043FE] to-[#060d1f] text-sm font-bold text-white/80">
            Nexora
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d1f]/75 via-transparent to-transparent" />

        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/20 bg-[#0b1326]/85 px-3 py-1 text-xs font-bold text-[#f2d084] backdrop-blur-md">
            {course.category}
          </span>
          {course.level && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#102A56]">
              {course.level}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 start-3.5 flex items-center gap-2 text-xs font-medium text-slate-200">
          {course.duration && <span>{course.duration}</span>}
          {course.duration && course.lessons && <span aria-hidden="true">•</span>}
          {course.lessons && <span>{course.lessons} lessons</span>}
        </div>
      </Link>

      {/* محتوى البطاقة */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#102A56]/70">
          <div className="flex items-center gap-1.5 font-bold text-[#102A56]">
            <span className="text-star">
              <StarIcon filled size={14} />
            </span>
            <span>{Number(course.rating ?? 0).toFixed(1)}</span>
            {typeof course.reviews === "number" && (
              <span className="font-normal text-slate-500">({course.reviews})</span>
            )}
          </div>
          {typeof course.students === "number" && (
            <span>{course.students.toLocaleString()} learners</span>
          )}
        </div>

        <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#102A56] transition-colors group-hover:text-[#0043FE]">
          <Link to={targetHref} className={focusRing}>
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
          {course.shortDescription}
        </p>

        {/* معلومات المدرب */}
        <div className="mt-4 flex items-center gap-2.5 border-t border-slate-100 pt-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E6F0FF] text-xs font-extrabold text-[#0043FE]">
            {instructorName
              .split(" ")
              .slice(0, 2)
              .map((part) => part[0])
              .join("")
              .toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#102A56]">{instructorName}</p>
            {instructorRole && (
              <p className="truncate text-[11px] text-slate-500">{instructorRole}</p>
            )}
          </div>
        </div>

        {/* السعر وزر التفاصيل */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <span className="block text-[11px] font-medium text-slate-400">Price</span>
            <span className="text-xl font-extrabold text-[#102A56]">
              ${course.price}
            </span>
          </div>

          <Link
            to={targetHref}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#0043FE] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(0,67,254,0.75)] transition-all duration-200 hover:bg-[#102A56] active:scale-95 ${focusRing}`}
          >
            <span>Details</span>
            <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </article>
  );
}