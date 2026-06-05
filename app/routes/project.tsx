import type { route } from "./+types/project";
import { Project } from "../project/project";

export function meta({}: route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <Project />;
}