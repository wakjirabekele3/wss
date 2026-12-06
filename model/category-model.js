
import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: false,
      trim: true,
    },

    thumbnail: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: false,
  }
);

export const Category =
  mongoose.models.Category ??
  mongoose.model("Category", categorySchema);
