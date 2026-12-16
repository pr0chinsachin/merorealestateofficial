import type { ReactNode } from "react";
import { propertyCanonical } from "@/app/seo";

export async function generateMetadata({ params }: { params: { id: string } }) {
  return { alternates: { canonical: await propertyCanonical(params.id) } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
