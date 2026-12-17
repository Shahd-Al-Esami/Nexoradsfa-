import { useRef } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../common/SectionTitle";
import { ArrowRightIcon } from "../../../icons/index";
import { CATEGORIES } from "../../../data/categories";
import { COURSES } from "../../../data/courses";
import useScrollReveal from "../../../hooks/useScrollReveal";

/** بطاقات التصنيفات: عدد الدورات بيُحسب من courses.js، والضغط بيفتح صفحة الدورات */
export default function CategoriesSection() {
  const root = useRef(null);
  useScrollReveal(root, { y: 60, stagger: 0.15 });

  return (
    <section ref={root} className="section border-y border-line bg-white">
      <div className="container-page">
        <div data-reveal>
          <SectionTitle
            eyebrow="Categories"
            title="Explore courses by category"
            highlight="by category"
            subtitle="Pick the path that fits your goals and start building skills that matter."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CATEGORIES.map(({ name, Icon, description }) => {
            const count = COURSES.filter((course) => course.category === name).length;
            return (
              <div key={name} data-reveal>
              <Link
                to={`/courses?category=${encodeURIComponent(name)}`}
                className="group relative isolate flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[2rem] border border-line bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {/* دائرة تتمدد عند الـ hover وتغطي البطاقة */}
                <span
                  aria-hidden="true"
                  className="absolute -end-12 -top-12 -z-10 size-40 rounded-full bg-gradient-to-br from-primary to-navy opacity-10 transition-all duration-700 ease-out group-hover:scale-[7] group-hover:opacity-100"
                />

                <span className="grid size-14 place-items-center rounded-2xl bg-white text-primary shadow-card transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                  <Icon size={28} />
                </span>

                <h3 className="mt-6 text-2xl transition-colors duration-500 group-hover:text-white">{name}</h3>
                <p className="mt-3 leading-8 text-muted transition-colors duration-500 group-hover:text-white/85">{description}</p>

                <div className="mt-auto flex items-center justify-between pt-8">
                  <span className="badge font-bold transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                    {count} courses
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-primary text-white transition-all duration-500 group-hover:translate-x-1 group-hover:bg-white group-hover:text-primary">
                    <ArrowRightIcon size={20} />
                  </span>
                </div>
              </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}