import type { ReactNode } from "react";
import { propertyCanonical } from "@/app/seo";

export async function generateMetadata({ params }: { params: { productId: string } }) {
  return { alternates: { canonical: await propertyCanonical(params.productId) } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
