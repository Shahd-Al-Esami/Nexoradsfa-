import { useEffect, useMemo, useState } from "react";
import { COURSES, COURSE_CATEGORIES } from "../data/courses";
import { getVisibleCourses } from "../components/sections/courses/filterCourses";
import MetaPage from "../components/SEO/MetaPage";
import CoursesToolbar from "../components/sections/courses/CoursesToolbar";
import CoursesGrid from "../components/sections/courses/CoursesGrid";
import CoursesEmptyState from "../components/sections/courses/CoursesEmptyState";

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Side effect فقط: رفع الصفحة للأعلى عند الدخول
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // حساب القائمة المشتقة فقط عند تغيّر المدخلات
  const visibleCourses = useMemo(
    () =>
      getVisibleCourses(COURSES, {
        searchQuery,
        selectedCategory,
        sortBy,
      }),
    [searchQuery, selectedCategory, sortBy]
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("default");
  };

  return (
    <main className="min-h-screen bg-[#F4F6FA] pb-20">
      <MetaPage
        title="Courses | Nexora"
        description="Explore programming, design, and marketing courses with instant search, category filters, and rating or price sorting."
        canonical="https://nexora.example/courses"
        lang="en"
        dir="ltr"
        locale="en_US"
      />

      {/* Hero Header */}
      <section className="bg-[#060d1f] pt-28 pb-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#f2d084]">
            Course Catalog
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Learn Beyond Limits
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Filter by track, search instantly by course name, and sort by tuition or
            learner ratings to find your next cohort.
          </p>
        </div>
      </section>

      {/* Toolbar + Grid / Empty State */}
      <div className="mx-auto -mt-8 max-w-6xl px-6">
        <CoursesToolbar
          categories={COURSE_CATEGORIES}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={COURSES.length}
          filteredCount={visibleCourses.length}
          onReset={handleResetFilters}
        />

        {visibleCourses.length > 0 ? (
          <CoursesGrid courses={visibleCourses} />
        ) : (
          <CoursesEmptyState
            searchQuery={searchQuery}
            onReset={handleResetFilters}
          />
        )}
      </div>
    </main>
  );
}