import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/research-papers")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "research-papers" });
  },
});