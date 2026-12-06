import { notFound } from "next/navigation";

// Any unknown path under a locale (e.g. /fr/old-page) renders the localized not-found page.
export default function CatchAll() {
  notFound();
}
