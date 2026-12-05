import type { Metadata } from "next";
import HomeContent from "../home-content";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Greenova Climate Solutions delivers practical climate solutions for a resilient Bangladesh.",
};

export default function HomeLandingPage() {
  return <HomeContent />;
}
