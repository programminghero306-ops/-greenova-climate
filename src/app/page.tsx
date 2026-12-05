import type { Metadata } from "next";
import HomeContent from "./home-content";

export const metadata: Metadata = {
  title: "Greenova Climate Solutions | Climate Action for Bangladesh",
  description:
    "Greenova Climate Solutions delivers practical climate solutions across clean energy, clean cooking, waste, agriculture, afforestation, and biogas for a resilient Bangladesh.",
};

export default function HomePage() {
  return <HomeContent />;
}
