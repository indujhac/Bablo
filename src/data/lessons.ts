import { Lesson } from "@/types/Lesson";

const lessons: Lesson[] = [
  {
    id: "welcome-1",
    locationId: "welcome",
    title: "Greetings",
    description: "Learn common Spanish greetings.",
    order: 1,
    estimatedMinutes: 5,
  },
  {
    id: "welcome-2",
    locationId: "welcome",
    title: "Introducing yourself",
    description: "Learn to introduce yourself in Spanish.",
    order: 2,
    estimatedMinutes: 5,
  },
  {
    id: "welcome-3",
    locationId: "welcome",
    title: "First conversation",
    description: "Put your greetings and introductions into practice.",
    order: 3,
    estimatedMinutes: 7,
  },
];

export default lessons;
