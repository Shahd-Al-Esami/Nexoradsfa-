const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function CoursesToolbar({
  categories = [],
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  totalCount,
  filteredCount,
  onReset,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedCategory !== "All" || sortBy !== "default";

  return (
    <section
      aria-label="Course search and filters"
      className="rounded-3xl border border-[#102A56]/10 bg-white p-5 shadow-[0_14px_34px_-22px_rgba(16,42,86,0.3)] sm:p-6"
    >
      <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
        {/* البحث الفوري */}
        <div className="lg:col-span-5">
          <label htmlFor="courses-search" className="sr-only">
            Search courses by title or instructor
          </label>
          <input
            id="courses-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses by title or instructor..."
            className={`w-full rounded-2xl border border-slate-200 bg-[#F4F6FA] px-4 py-3 text-sm font-medium text-[#102A56] placeholder:text-slate-400 transition focus:border-[#0043FE] focus:bg-white focus:outline-none ${focusRing}`}
          />
        </div>

        {/* الفلترة حسب المجال */}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2 lg:col-span-4"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                  isActive
                    ? "bg-[#0043FE] text-white shadow-[0_8px_20px_-8px_rgba(0,67,254,0.8)]"
                    : "bg-[#F4F6FA] text-[#102A56] hover:bg-[#E6F0FF] hover:text-[#0043FE]"
                } ${focusRing}`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* الترتيب */}
        <div className="lg:col-span-3">
          <label htmlFor="courses-sort" className="sr-only">
            Sort courses
          </label>
          <select
            id="courses-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={`w-full rounded-2xl border border-slate-200 bg-[#F4F6FA] px-3.5 py-3 text-xs font-bold text-[#102A56] transition focus:border-[#0043FE] focus:bg-white focus:outline-none ${focusRing}`}
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="rating-asc">Rating: Low to High</option>
          </select>
        </div>
      </div>

      {/* عدّاد النتائج + زر المسح */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <p>
          Showing{" "}
          <span className="font-extrabold text-[#102A56]">{filteredCount}</span> of{" "}
          <span className="font-extrabold text-[#102A56]">{totalCount}</span> courses
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className={`font-bold text-[#0043FE] hover:underline ${focusRing}`}
          >
            Reset filters
          </button>
        )}
      </div>
    </section>
  );
}