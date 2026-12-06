import {User} from "@/model/user-model";
import { Category } from "@/model/category-model";
import { Course } from "@/model/course-model";
import { Testimonial } from "@/model/testimonial-model";
import { Module } from "@/model/module-model";
import { dbConnect } from "@/service/mongo";

export async function getAllCourses() {
  try {
  
    await dbConnect();
    const courses = await Course.find({}).lean().populate({ 
        path: "category",
        model: Category,
     }).populate({ 
        path: "instructor",
        model: "User",
     }).populate({ 
        path: "testimonials",
        model: "Testimonial",
     }).populate({ 
        path: "modules",
        model: "Module",
     });

    return courses;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
}