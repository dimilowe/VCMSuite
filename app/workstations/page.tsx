import { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tools | VCM Suite",
  description: "Explore free tools, workflows, and utilities from VCM Suite.",
};

export default async function WorkstationsPage() {
  redirect("/tools");
}
