import { Link } from "react-router-dom";
import {
  BookOpenIcon,
  ClockIcon,
  CodeIcon,
  MegaphoneIcon,
  PaletteIcon,
  StarIcon,
} from "../../icons/index";

/** شكل غلاف البطاقة حسب التصنيف (ألوان الهوية فقط) */
const CATEGORY_STYLE = {
  Programming: { Icon: CodeIcon, gradient: "from-primary to-navy" },
  Design: { Icon: PaletteIcon, gradient: "from-primary-light to-primary" },
  Marketing: { Icon: MegaphoneIcon, gradient: "from-navy to-primary" },
};

/**
 * بطاقة دورة: غلاف + تصنيف + عنوان + مدرب + مدة + تقييم + سعر.
 * البطاقة كلها رابط لصفحة التفاصيل: /courses/:id
 *
 * الاستخدام:
 *   <CourseCard course={course} />
 */
export default function CourseCard({ course }) {
  const { id, title, category, level, duration, lessons, price, rating, reviews, instructor, shortDescription, image } = course;
  const { Icon, gradient } = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.Programming;
  const initials = instructor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <Link
      to={`/courses/${id}`}
      className="card card-hover group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {/* الغلاف */}
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${gradient}`}>
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <>
            <span aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
            <Icon aria-hidden="true" className="absolute -bottom-6 -end-4 size-36 rotate-12 text-white/15 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur transition-transform duration-300 group-hover:scale-110">
                <Icon size={30} />
              </span>
            </span>
          </>
        )}

        <span className="absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary">
          {category}
        </span>
        <span className="absolute end-4 top-4 rounded-full bg-navy/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {level}
        </span>
      </div>

      {/* المحتوى */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg leading-snug transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">{shortDescription}</p>

        <div className="mt-4 flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-sky text-xs font-bold text-primary">
            {initials}
          </span>
          <span className="text-sm font-medium text-navy">{instructor.name}</span>
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon size={14} /> {duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpenIcon size={14} /> {lessons} lessons
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm">
            <StarIcon filled size={16} className="text-star" />
            <strong className="text-navy">{rating}</strong>
            <span className="text-muted">({reviews.toLocaleString("en-US")})</span>
          </span>
          <span className="text-xl font-extrabold text-primary">${price}</span>
        </div>
      </div>
    </Link>
  );
}