import { redirect } from "next/navigation";

export default function ToeflSimulationPage() {
  redirect("/toefl?section=structure");
}
