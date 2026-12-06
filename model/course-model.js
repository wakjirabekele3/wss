import mongoose, { Schema } from "mongoose";
const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      default: null,
    },

    modules: [
      {
        type: [Schema.ObjectId],
        ref: "Module",
        required: true,
      },
    ],

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    active: {
      required: true,
      type: Boolean,
      default: true,
    },

    category: { type: Schema.ObjectId, ref: "Category"},

    instructor: {
      type: Schema.ObjectId,
      ref: "User",
      required: true,
    },

    testimonials: [
      {
        type: Schema.ObjectId,
        ref: "Testimonial",
        required: true,
      },
    ],

    quizSet: {
      type: Schema.ObjectId,
      ref: "QuizSet",
      default: null,
      required: false,
    },

    learning: [
      {
        type: String,
        trim: true,
        required: true,
      },
    ],

    createdOn: {
      type: Date,
      required: true,
      default: Date.now,
    },

    modifiedOn: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  },
);

// Automatically update modifiedOn before saving
courseSchema.pre("save", function () {
  this.modifiedOn = new Date();
});

export const Course = mongoose.models.Course ?? mongoose.model("Course", courseSchema);
