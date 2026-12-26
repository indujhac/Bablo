import { ImageSourcePropType } from "react-native";

export type Location = {
  id: string;
  name: string;
  description: string;
  status: "locked" | "available" | "completed";
  totalLessons: number;
  completedLessons: number;
  image: ImageSourcePropType;
};
