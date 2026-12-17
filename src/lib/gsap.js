import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// تسجيل ScrollTrigger مرة وحدة للمشروع كله
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };