import { useLayoutEffect, useRef } from "react";
import Button from "../../common/Button";
import SectionTitle from "../../common/SectionTitle";
import { ArrowRightIcon } from "../../../icons";
import { gsap } from "../../../lib/gsap";

/** قسم الدعوة للعمل: بارالاكس للدوائر أثناء التمرير + ظهور المحتوى */
export default function CtaSection() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-cta-content]", {
        y: 50,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: scope, start: "top 80%", once: true },
      });
      gsap.utils.toArray("[data-parallax]", scope).forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax),
          ease: "none",
          scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="section pt-0">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-navy px-6 py-16 text-center shadow-glow md:px-16 md:py-24">
          <span aria-hidden="true" data-parallax="-40" className="absolute -end-20 -top-20 -z-10 size-80 rounded-full bg-white/10 blur-2xl" />
          <span aria-hidden="true" data-parallax="30" className="absolute -bottom-24 -start-16 -z-10 size-80 rounded-full bg-white/10 blur-2xl" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(white_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

          <div data-cta-content>
            <SectionTitle
              light
              eyebrow="Get Started"
              title="Ready to start learning with Nexora?"
              highlight="start learning"
              subtitle="Join thousands of learners building in-demand skills. Your first course is just a click away."
            />
            <Button to="/courses" variant="light" size="lg" className="mt-9" icon={<ArrowRightIcon size={16} />}>
              Browse Courses
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}