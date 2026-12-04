export interface Project {
  slug: string;
  name: string;
  description: string;
}

export const projects: Project[] = [
  {
    slug: "to-do-app",
    name: "To Do App",
    description:
      "A simple to-do list application for adding, completing, and organizing daily tasks.",
  },
  {
    slug: "study-planner",
    name: "Study Planner",
    description:
      "A tool to help organize study sessions, track deadlines, and stay on top of coursework.",
  },
  {
    slug: "equipment-maintenance-tracker",
    name: "Equipment Maintenance Tracker",
    description:
      "A system for tracking and managing equipment maintenance schedules and service logs.",
  },
];
