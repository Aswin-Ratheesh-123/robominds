import type { Metadata } from "next";
import { TechnologyExplorer } from "../components/TechnologyExplorer";

export const metadata: Metadata = {
  title: "Technologies | Robominds",
  description:
    "Explore Robominds technology domains: IoT, Robotics & Automation, Communication & Networking, and PCB Technology.",
};

export default function TechnologiesPage() {
  return <TechnologyExplorer />;
}
