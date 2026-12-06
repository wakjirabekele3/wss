import { Category } from "@/model/category-model";
import { Course } from "@/model/course-model";
import { dbConnect } from "@/service/mongo";

export async function getAllCourses() {
  try {
  
    await dbConnect();
    const courses = await Course.find({}).lean().populate({ 
        path: "category",
        model: Category
     });

    return courses;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
}