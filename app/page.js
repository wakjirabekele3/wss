
import { Suspense } from "react";
import Text from "@/components/Text";
import { getAllCourses } from "@/queries/courses";
import { connection } from "next/server";

async function CoursesData() {
  // Wait for an actual incoming request
  await connection();

  const courses = await getAllCourses();

  console.log("Courses:", courses);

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
