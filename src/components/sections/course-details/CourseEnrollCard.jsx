import { Link } from "react-router-dom";
import { ArrowRightIcon, StarIcon } from "../../../icons/index";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function CourseEnrollCard({ course, enrolled, onEnroll }) {
  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 rounded-3xl border border-[#102A56]/10 bg-white p-6 shadow-[0_16px_40px_-20px_rgba(16,42,86,0.25)]">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Course Tuition
        </span>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-4xl font-extrabold text-[#102A56]">
            ${course.price}
          </span>
          <span className="text-xs font-medium text-slate-500">
            one-time access
          </span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#102A56]">
          <span className="text-star">
            <StarIcon filled size={14} />
          </span>
          <span>{Number(course.rating ?? 0).toFixed(1)}</span>
          <span className="font-normal text-slate-500">
            ({course.reviews ?? 0} reviews)
          </span>
        </div>

        <button
          type="button"
          onClick={onEnroll}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold text-white transition active:scale-95 ${
            enrolled
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-[#0043FE] hover:bg-[#102A56]"
          } ${focusRing}`}
        >
          <span>{enrolled ? "Enrolled in Course" : "Enroll Now"}</span>
          {!enrolled && <ArrowRightIcon size={16} />}
        </button>

        {enrolled && (
          <p className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            You&apos;re registered for {course.title}. Start with the preview
            lessons.
          </p>
        )}

        <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-slate-500">Duration</dt>
            <dd className="font-bold text-[#102A56]">{course.duration}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-slate-500">Lessons</dt>
            <dd className="font-bold text-[#102A56]">{course.lessons}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-slate-500">Level</dt>
            <dd className="font-bold text-[#102A56]">{course.level}</dd>
          </div>
        </dl>

        <Link
          to="/courses"
          className={`mt-6 block text-center text-xs font-bold text-[#0043FE] hover:underline ${focusRing}`}
        >
          Back to all courses
        </Link>
      </div>
    </aside>
  );
}