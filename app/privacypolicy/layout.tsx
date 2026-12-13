import type { ReactNode } from "react";
import { staticMetadata } from "@/app/seo";

export const metadata = staticMetadata("/privacypolicy");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
