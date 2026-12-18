import { Link } from "react-router-dom";
import { StarIcon } from "../../../icons/index";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

function isEmbedUrl(url = "") {
  return url.includes("youtube.com/embed/") || url.includes("player.vimeo.com/");
}

export default function CourseHero({ course, activeVideo }) {
  return (
    <section className="bg-[#060d1f] pt-28 pb-14 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-slate-300"
        >
          <Link to="/" className={`hover:text-white ${focusRing}`}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/courses" className={`hover:text-white ${focusRing}`}>
            Courses
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#f2d084]">{course.category}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="rounded-full bg-[#0043FE] px-3 py-1 text-white">
                {course.category}
              </span>
              {course.level && (
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-slate-100">
                  {course.level}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              {course.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
              <div className="flex items-center gap-1.5 font-bold text-[#f2d084]">
                <StarIcon filled size={16} />
                <span>{Number(course.rating ?? 0).toFixed(1)}</span>
                <span className="font-normal text-slate-300">
                  ({course.reviews ?? 0} reviews)
                </span>
              </div>
              {typeof course.students === "number" && (
                <span>{course.students.toLocaleString()} students</span>
              )}
              {course.duration && <span>{course.duration}</span>}
              {course.lessons && <span>{course.lessons} lessons</span>}
            </div>
          </div>

          {/* الصورة المميزة أو معاينة الفيديو */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0b1326] shadow-2xl">
              <div className="relative aspect-video w-full bg-black">
                {activeVideo?.url ? (
                  isEmbedUrl(activeVideo.url) ? (
                    <iframe
                      src={activeVideo.url}
                      title={activeVideo.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={activeVideo.url}
                      src={activeVideo.url}
                      poster={course.thumbnail}
                      controls
                      className="h-full w-full object-cover"
                    />
                  )
                ) : course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102A56] to-[#0043FE] text-lg font-extrabold text-white/90">
                    Nexora
                  </div>
                )}
              </div>
              {activeVideo?.title && (
                <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-slate-300">
                  <span className="truncate font-semibold text-white">
                    {activeVideo.title}
                  </span>
                  {activeVideo.duration && (
                    <span className="shrink-0 text-slate-400">
                      {activeVideo.duration}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}