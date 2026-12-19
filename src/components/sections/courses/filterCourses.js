// src/utils/filterCourses.js
export function filterCourses(courses, { searchQuery = "", selectedCategory = "All", sortBy = "default" }) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;

    const instructorName =
      typeof course.instructor === "string"
        ? course.instructor
        : course.instructor?.name ?? "";

    const matchesQuery =
      !query ||
      course.title?.toLowerCase().includes(query) ||
      instructorName.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  if (sortBy === "default") return filtered;

  const sorted = [...filtered];
  const sorters = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "rating-desc": (a, b) => b.rating - a.rating,
    "rating-asc": (a, b) => a.rating - b.rating,
  };

  return sorters[sortBy] ? sorted.sort(sorters[sortBy]) : sorted;
}