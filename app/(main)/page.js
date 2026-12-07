import { Suspense } from "react";
import { connection } from "next/server";

import Element from "@/components/element";
import { SectionTitle } from "@/components/section-title";
import Support from "@/components/support";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/formatPrice";
import { cn } from "@/lib/utils";
import { BookOpen } from "lucide-react";
import { ArrowRightIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { getAllCourses } from "@/queries/courses";
import Image from "next/image";
import Link from "next/link";
const categories = [
  {
    id: 1,
    title: "Design",
    thumbnail: "/assets/images/categories/design.jpg",
  },

  {
    id: 3,
    title: "Development",
    thumbnail: "/assets/images/categories/development.jpg",
  },
  {
    id: 4,
    title: "Marketing",
    thumbnail: "/assets/images/categories/marketing.jpg",
  },
  {
    id: 5,
    title: "IT & Software",
    thumbnail: "/assets/images/categories/it_software.jpg",
  },
  {
    id: 6,
    title: "Personal Development",
    thumbnail: "/assets/images/categories/personal_development.jpg",
  },
  {
    id: 7,
    title: "Business",
    thumbnail: "/assets/images/categories/programming.jpg",
  },
  {
    id: 8,
    title: "Photography",
    thumbnail: "/assets/images/categories/photography.jpg",
  },
  {
    id: 9,
    title: "Music",
    thumbnail: "/assets/images/categories/music.jpg",
  },
];

const courses = [
  {
    id: 1,
    title: "Design",
    thumbnail: "/assets/images/categories/design.jpg",
  },

  {
    id: 3,
    title: "Development",
    thumbnail: "/assets/images/categories/development.jpg",
  },
  {
    id: 4,
    title: "Marketing",
    thumbnail: "/assets/images/categories/marketing.jpg",
  },
  {
    id: 5,
    title: "IT & Software",
    thumbnail: "/assets/images/categories/it_software.jpg",
  },
  {
    id: 6,
    title: "Personal Development",
    thumbnail: "/assets/images/categories/personal_development.jpg",
  },
  {
    id: 7,
    title: "Business",
    thumbnail: "/assets/images/categories/business.jpg",
  },
  {
    id: 8,
    title: "Photography",
    thumbnail: "/assets/images/categories/photography.jpg",
  },
  {
    id: 9,
    title: "Music",
    thumbnail: "/assets/images/categories/music.jpg",
  },
];
const HomePageContent = async () => {
  await connection();

  const courseslist = await getAllCourses();

  console.log("Fetched courses:", courseslist);
  return (
    <>
      <section className="relative isolate overflow-hidden space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32 grainy">
        <div className="container mx-auto relative isolate flex max-w-[64rem] flex-col items-center gap-6 text-center">
          {/* Background gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 overflow-hidden blur-3xl sm:-top-80"
          >
            <div
              style={{
                clipPath:
                  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
              }}
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            />
          </div>

          <span className="rounded-2xl border bg-muted px-4 py-1.5 text-sm font-medium shadow-sm">
            Hey, Welcome
          </span>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Learn By Doing with
            <br className="hidden sm:block" />
            Easy Learning
          </h1>

          <p className="max-w-[42rem] text-muted-foreground leading-relaxed sm:text-xl">
            You don’t understand anything until you learn it more than one way.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-blue-600 text-white hover:bg-blue-700",
              )}
            >
              Explore Now <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="/instructor"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Become an Instructor
            </Link>
          </div>
        </div>
      </section>
      <Element />
      {/* Categories Section */}
      <section
        id="categories"
        className="container mx-auto space-y-8 px-4 py-8 md:py-12 lg:py-20"
      >
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <SectionTitle>Categories</SectionTitle>

          <Link
            href="/categories"
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            Browse All
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
          {categories.map((category) => (
            <Link
              href={`/categories/${category.id}`}
              key={category.id}
              className="group w-full max-w-[220px] overflow-hidden rounded-xl border bg-background p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex flex-col items-center justify-center gap-4 rounded-lg p-5">
                <Image
                  src={category.thumbnail}
                  alt={category.title}
                  width={100}
                  height={100}
                  className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="text-center text-sm font-semibold transition-colors group-hover:text-primary md:text-base">
                  {category.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section
        id="courses"
        className="container mx-auto space-y-8 px-4 py-8 md:py-12 lg:py-20"
      >
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <SectionTitle>Courses</SectionTitle>

          <Link
            href="/courses"
            className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary"
          >
            Browse All
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courseslist.map((course) => {
            return (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="group h-full"
              >
                <div className="h-full overflow-hidden rounded-xl border bg-background p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  {/* Course Image */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src="/assets/images/courses/course_1.png"
                      alt="Reactive Accelerator"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  </div>

                  {/* Course Details */}
                  <div className="flex h-[calc(100%-auto)] flex-col pt-3">
                    <div className="line-clamp-2 text-base font-semibold transition-colors group-hover:text-primary">
                      Reactive Accelerator
                    </div>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Development
                    </p>

                    {/* Chapters */}
                    <div className="my-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span>4 Chapters</span>
                    </div>

                    {/* Price and Enroll */}
                    <div className="mt-auto flex items-center justify-between border-t pt-3">
                      <p className="text-sm font-semibold text-foreground">
                        {formatPrice(49)}
                      </p>

                      <span className="flex h-8 items-center gap-1 rounded-md px-3 text-xs font-medium text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        Enroll
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
};
const HomePage = () => {
  return (
    <Suspense fallback={<div>Loading homepage...</div>}>
      <HomePageContent />
    </Suspense>
  );
};

export default HomePage;
