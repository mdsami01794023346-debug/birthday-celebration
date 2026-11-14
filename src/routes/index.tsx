import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import BirthdayExperience from "@/birthday/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Starlight Wishes — A Birthday Surprise" },
      {
        name: "description",
        content: "Create a glowing, personalized birthday surprise with music, a playful reveal, and a shareable QR card.",
      },
      { property: "og:title", content: "Starlight Wishes — A Birthday Surprise" },
      {
        property: "og:description",
        content: "Create a glowing, personalized birthday surprise with music, a playful reveal, and a shareable QR card.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly fallback={<main className="min-h-screen bg-background" />}>
      <BirthdayExperience />
    </ClientOnly>
  );
}
