import { useRef } from "react";
import Button from "../../common/Button";
import CountUp from "../../ui/CountUp";
import FeatureCard from "../../ui/FeatureCard";
import SectionTitle from "../../common/SectionTitle";
import { ArrowRightIcon, CheckCircleIcon } from "../../../icons/index";
import { STATS, VALUES } from "../../../data/about";
import useScrollReveal from "../../../hooks/useScrollReveal";

const HIGHLIGHTS = [
  "Practical lessons built on real projects",
  "Instructors who work in the field every day",
  "Learn at your own pace, on any device",
];

/** قسم تعريفي بالمنصة ومميزاتها التنافسية (يعيد استخدام FeatureCard وCountUp وبيانات about.js) */
export default function WhyNexora() {
  const root = useRef(null);
  useScrollReveal(root);

  return (
    <section ref={root} className="section">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal>
            <SectionTitle
              align="start"
              eyebrow="Why Nexora"
              title="A smarter way to learn, built around you"
              highlight="built around you"
              subtitle="Nexora combines high-quality content, expert instructors, and a flexible experience, so you can learn faster and apply what you learn."
            />
            <ul className="mt-8 space-y-3">
              {HIGHLIGHTS.map((text) => (
                <li key={text} className="flex items-center gap-3 font-medium">
                  <CheckCircleIcon size={22} className="shrink-0 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
            <Button to="/about" variant="soft" size="lg" className="mt-9" icon={<ArrowRightIcon size={16} />}>
              Learn About Us
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.slice(0, 4).map(({ Icon, title, text }, i) => (
              <div key={title} data-reveal className={i % 2 ? "sm:mt-8" : ""}>
                <FeatureCard Icon={Icon} title={title} description={text} className="h-full" />
              </div>
            ))}
          </div>
        </div>

        {/* الأرقام */}
        <dl
          data-reveal
          className="mt-20 grid grid-cols-2 gap-y-8 rounded-[2rem] bg-gradient-to-br from-primary to-navy p-8 text-white shadow-glow md:p-12 lg:mt-24 lg:grid-cols-4"
        >
          {STATS.map(({ end, decimals, suffix, label }, i) => (
            <div key={label} className={`flex flex-col-reverse text-center ${i > 0 ? "lg:border-s lg:border-white/20" : ""}`}>
              <dt className="mt-1 text-sm font-medium text-white/75 md:text-base">{label}</dt>
              <dd className="text-3xl font-extrabold md:text-5xl">
                <CountUp end={end} decimals={decimals} suffix={suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}