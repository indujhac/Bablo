import { Location } from "@/types/Location";

const locations: Location[] = [
  {
    id: "welcome",
    name: "Welcome",
    description: "Greetings & introductions",
    image: require("../../assets/images/locations/welcome.png"),
    status: "available",
    totalLessons: 3,
    completedLessons: 0,
  },
  {
    id: "home",
    name: "Home",
    description: "Family & daily routines",
    image: require("../../assets/images/locations/home.png"),
    status: "locked",
    totalLessons: 3,
    completedLessons: 0,
  },
  {
    id: "school",
    name: "School",
    description: "Numbers & classrooms",
    image: require("../../assets/images/locations/school.png"),
    status: "locked",
    totalLessons: 3,
    completedLessons: 0,
  },
  {
    id: "park",
    name: "Park",
    description: "Nature & everyday actions",
    image: require("../../assets/images/locations/park.png"),
    status: "locked",
    totalLessons: 3,
    completedLessons: 0,
  },
];

export default locations;
