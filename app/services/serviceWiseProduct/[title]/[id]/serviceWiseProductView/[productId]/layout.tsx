import type { ReactNode } from "react";
import { propertyPath } from "@/app/seo";

export function generateMetadata({ params }: { params: { productId: string } }) {
  return { alternates: { canonical: propertyPath(params.productId) } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
