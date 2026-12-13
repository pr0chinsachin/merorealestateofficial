import type { ReactNode } from "react";
import { propertyPath } from "@/app/seo";

export function generateMetadata({ params }: { params: { id: string } }) {
  return { alternates: { canonical: propertyPath(params.id) } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
