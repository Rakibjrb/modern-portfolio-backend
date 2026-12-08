import { model, Schema } from "mongoose";
import { IAchivements } from "./achivements.interface";

const achievementSchema = new Schema<IAchivements>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    thumbnail: { type: String, required: true },
    images: [{ type: String }],
    details: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const Achievement = model<IAchivements>(
  "Achievement",
  achievementSchema,
);
