import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/formatPrice";
import { ArrowRightIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

const CourseCard = ({ course }) => {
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
            src={`/assets/images/courses/${course?.thumbnail}`}
            alt={course?.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        </div>

        {/* Course Details */}
        <div className="flex h-[calc(100%-auto)] flex-col pt-3">
          <div className="line-clamp-2 text-base font-semibold transition-colors group-hover:text-primary">
            {course?.title}
          </div>

          <p className="mt-1 text-xs text-muted-foreground">{course?.category?.title}</p>

          {/* Chapters */}
          <div className="my-3 flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{course?.modules?.length} Chapters</span>
          </div>

          {/* Price and Enroll */}
          <div className="mt-auto flex items-center justify-between border-t pt-3">
            <p className="text-sm font-semibold text-foreground">
              {formatPrice(course?.price)}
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
};

export default CourseCard;
