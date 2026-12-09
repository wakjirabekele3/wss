import {User} from "@/model/user-model";
import { Category } from "@/model/category-model";
import { Course } from "@/model/course-model";
import { Testimonial } from "@/model/testimonial-model";
import { Module } from "@/model/module-model";
import { dbConnect } from "@/service/mongo";
import { replaceMongoIdInArray} from "@/lib/convertData"
export async function getAllCategories() {
  try {
    await dbConnect();

    const categories = await Category.find({})
      .select([
        "title",
        "thumbnail",
      ])
      .lean();

    return replaceMongoIdInArray(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}
     
