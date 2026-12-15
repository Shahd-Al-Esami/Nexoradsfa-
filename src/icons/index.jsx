/**
 * الأيقونات من مكتبة lucide-react (npm install lucide-react)
 * نعيد تسميتها بنفس الأسماء السابقة، فباقي المشروع ما بيتغيّر:
 *   import { SearchIcon, StarIcon } from "../components/icons";
 *   <SearchIcon size={20} className="text-primary" />
 *   <StarIcon filled className="text-star" />
 *
 * (النسخة اليدوية القديمة محفوظة بملف custom-icons.jsx)
 */
import {
  Search,
  Menu,
  X,
  Filter,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Star,
  Clock,
  User,
  Users,
  ChartColumn,
  Briefcase,
  BookOpen,
  CirclePlay,
  Check,
  CircleCheck,
  Code,
  Palette,
  Megaphone,
  GraduationCap,
  Award,
  Layers,
  Mail,
} from "lucide-react";

/* ---------- واجهة وتنقل ---------- */
export const SearchIcon = Search;
export const MenuIcon = Menu;
export const CloseIcon = X;
export const FilterIcon = Filter;
export const ChevronDownIcon = ChevronDown;
/* في صفحة RTL: ArrowRight = "رجوع" ، ArrowLeft = "التالي" */
export const ArrowRightIcon = ArrowRight;
export const ArrowLeftIcon = ArrowLeft;

/* ---------- الدورات والتقييم ---------- */
export const StarIcon = ({ filled = false, ...props }) => (
  <Star {...props} fill={filled ? "currentColor" : "none"} />
);
export const ClockIcon = Clock;
export const UserIcon = User;
export const UsersIcon = Users;
export const BarChartIcon = ChartColumn;
export const BriefcaseIcon = Briefcase;
export const BookOpenIcon = BookOpen;
export const PlayCircleIcon = CirclePlay;
export const CheckIcon = Check;
export const CheckCircleIcon = CircleCheck;

/* ---------- التصنيفات ---------- */
export const CodeIcon = Code;
export const PaletteIcon = Palette;
export const MegaphoneIcon = Megaphone;

/* ---------- مميزات المنصة ---------- */
export const GraduationCapIcon = GraduationCap;
export const AwardIcon = Award;
export const LayersIcon = Layers;

/* ---------- تواصل (Footer) ---------- */
export const MailIcon = Mail;