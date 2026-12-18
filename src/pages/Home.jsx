import { useEffect } from "react";
import CategoriesSection from "../components/sections/home/CategoriesSection";
import CtaSection from "../components/sections/home/CtaSection";
import FeaturedCourses from "../components/sections/home/FeaturedCourses";
import HeroSection from "../components/sections/home/HeroSection";
import MarqueeStrip from "../components/sections/home/MarqueeStrip";
import WhyNexora from "../components/sections/home/WhyNexora";
import MetaPage from "../components/SEO/MetaPage"

/**
 * الصفحة الرئيسية، أقسامها حسب متطلبات المشروع:
 *   1) Hero            2) شريط المهارات (Marquee)   3) الدورات المميزة
 *   4) التصنيفات       5) تعريف بالمنصة ومميزاتها    6) دعوة للعمل (CTA)
 */
export default function Home() {
  
  useEffect(() => {
    document.title = "Nexora | Learn Beyond Limits";
  }, []);

  return (
    <>
    <MetaPage
        title="Nexora | منصة التعلم الرقمي"
        description="اكتشف مسارات ودورات Nexora التعليمية بأسلوب عملي ومنظم."
        canonical="https://nexora.example/"
      />
      <HeroSection />
      <MarqueeStrip />
      <FeaturedCourses />
      <CategoriesSection />
      <WhyNexora />
      <CtaSection /> 
    </>
  );
}