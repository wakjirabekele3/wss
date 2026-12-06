import { Suspense } from "react";
import Text from "@/components/Text";
import { getAllCourses } from "@/queries/courses";
import { connection } from "next/server";

async function CoursesData() {
  // Wait for an actual incoming request
  await connection();

  const courses = await getAllCourses();

  //console.log(courses);
  // console.log(courses[0]?.instructor?.socialMedia);
  // console.log(courses[0]?.testimonials);
  // console.log(courses[0]?.modules);

  return <Text />;
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<p>Loading courses...</p>}>
        <CoursesData />
      </Suspense>
    </main>
  );
}
