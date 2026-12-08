import { Document } from "mongoose";

export interface IAchivements extends Document {
  title: string;
  slug: string;
  thumbnail: string;
  images: string[];
  details: string;
  order: number;
}
