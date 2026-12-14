import { notFound } from "next/navigation";

// Creator Canvas: a design variation. Served while designing (next dev),
// never in production — this route is a 404 in a production build.
export default function DesignVariationLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
