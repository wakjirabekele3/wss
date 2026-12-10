"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/formatPrice";

import FilterCourseMobile from "./_components/FilterCourseMobile";
import FilterPanel from "./_components/FilterPanel";
import SearchCourse from "./_components/SearchCourse";
import SortCourse from "./_components/SortCourse";
import {
  CATEGORY_OPTIONS,
  PRICE_OPTIONS,
  getOptionLabel,
} from "./_components/filter-options";

// TODO: replace with data from your API / database.
// The old `courses` array held category cards (and every card rendered
// the same hardcoded title), so there was nothing real to filter.
const COURSES = [
  { id: 1, title: "Reactive Accelerator", category: "development", price: 49, chapters: 4 },
  { id: 2, title: "UI Design Foundations", category: "design", price: 0, chapters: 6 },
  { id: 3, title: "Digital Marketing 101", category: "marketing", price: 29, chapters: 5 },
  { id: 4, title: "Linux for Beginners", category: "it-software", price: 0, chapters: 8 },
  { id: 5, title: "Habits & Productivity", category: "personal-development", price: 19, chapters: 3 },
  { id: 6, title: "Business Strategy", category: "business", price: 59, chapters: 7 },
  { id: 7, title: "Portrait Photography", category: "photography", price: 0, chapters: 4 },
  { id: 8, title: "Music Theory Basics", category: "music", price: 25, chapters: 6 },
];

const INITIAL_FILTER = { categories: [], price: [] };

const CoursesPage = () => {
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  // Single toggle handler shared by desktop panel, mobile sheet and chips
  const applyArrayFilter = useCallback(({ type, value }) => {
    setFilter((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  }, []);

  const clearFilters = useCallback(() => setFilter(INITIAL_FILTER), []);

  const activeCount = filter.categories.length + filter.price.length;
  const hasAnyCriteria = activeCount > 0 || query.trim() !== "";

  const visibleCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = COURSES.filter((course) => {
      const matchesQuery = !q || course.title.toLowerCase().includes(q);
      const matchesCategory =
        filter.categories.length === 0 ||
        filter.categories.includes(course.category);
      const priceType = course.price === 0 ? "free" : "paid";
      const matchesPrice =
        filter.price.length === 0 || filter.price.includes(priceType);

      return matchesQuery && matchesCategory && matchesPrice;
    });

    switch (sort) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "title":
        return [...result].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return result;
    }
  }, [filter, query, sort]);

  const activeChips = [
    ...filter.categories.map((value) => ({
      type: "categories",
      value,
      label: getOptionLabel(CATEGORY_OPTIONS, value),
    })),
    ...filter.price.map((value) => ({
      type: "price",
      value,
      label: getOptionLabel(PRICE_OPTIONS, value),
    })),
  ];

  return (
    <section id="courses" className="container space-y-6 py-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
        <SearchCourse value={query} onChange={setQuery} />

        <div className="flex items-center justify-between gap-2 lg:justify-end">
          <FilterCourseMobile
            filter={filter}
            onToggle={applyArrayFilter}
            onClear={clearFilters}
            activeCount={activeCount}
            resultCount={visibleCourses.length}
          />
          <SortCourse value={sort} onChange={setSort} />
        </div>
      </div>

      {/* Active filters */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <Button
              key={`${chip.type}-${chip.value}`}
              type="button"
              variant="ghost"
              className="h-7 gap-1 rounded-full bg-muted text-xs text-sky-700"
              aria-label={`Remove filter ${chip.label}`}
              onClick={() =>
                applyArrayFilter({ type: chip.type, value: chip.value })
              }
            >
              {chip.label}
              <X className="w-3" />
            </Button>
          ))}
          <Button
            type="button"
            variant="link"
            className="h-7 px-2 text-xs"
            onClick={clearFilters}
          >
            Clear all
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-8 gap-y-10 pb-24 pt-2 lg:grid-cols-4">
        {/* Desktop filters */}
        <aside className="hidden lg:block" aria-label="Course filters">
          <FilterPanel
            filter={filter}
            onToggle={applyArrayFilter}
            idPrefix="desktop"
          />
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          <p
            className="mb-4 text-sm text-muted-foreground"
            aria-live="polite"
          >
            {visibleCourses.length}{" "}
            {visibleCourses.length === 1 ? "course" : "courses"}
          </p>

          {visibleCourses.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed py-16 text-center">
              <p className="font-medium">No courses match your search</p>
              <p className="text-sm text-muted-foreground">
                Try different keywords or remove some filters.
              </p>
              {hasAnyCriteria && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    clearFilters();
                    setQuery("");
                  }}
                >
                  Reset search and filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="group block h-full rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <div className="h-full overflow-hidden rounded-lg border p-3 transition hover:shadow-sm">
                    <div className="relative aspect-video w-full overflow-hidden rounded-md">
                      <Image
                        src="/assets/images/courses/course_1.png"
                        alt={course.title}
                        className="object-cover"
                        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 100vw"
                        fill
                      />
                    </div>

                    <div className="flex flex-col pt-2">
                      <div className="line-clamp-2 text-lg font-medium group-hover:text-sky-700 md:text-base">
                        {course.title}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {getOptionLabel(CATEGORY_OPTIONS, course.category)}
                      </p>

                      <div className="my-3 flex items-center gap-x-1 text-sm text-slate-500 md:text-xs">
                        <BookOpen className="w-4" />
                        <span>{course.chapters} Chapters</span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-md font-medium text-foreground md:text-sm">
                          {course.price === 0 ? "Free" : formatPrice(course.price)}
                        </p>

                        {/* A <button> inside a <Link> is invalid HTML, so this
                            is styled text. The whole card is the link. */}
                        <span className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-sky-700 group-hover:bg-muted">
                          Enroll
                          <ArrowRight className="w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CoursesPage;