import type { Metadata } from "next";
import { CheckFlow } from "@/components/check/CheckFlow";

export const metadata: Metadata = {
  title: "The Self-Check",
  description:
    "Sixteen questions about how your customers find you, choose you and come back. Questions adapt to your business. A score, a simulation and a report.",
};

export default function CheckPage() {
  return (
    <CheckFlow simulationEnabled={process.env.SIMULATION_ENABLED !== "false"} />
  );
}
