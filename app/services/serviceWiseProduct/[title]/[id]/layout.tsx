import type { ReactNode } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { apiList, pageMetadata, servicePath } from "@/app/seo";

type RouteParams = { id: string; title: string };
interface ServiceCategory {
  id: string;
  categoryTitle: string;
  status: boolean;
  deleted?: boolean;
}

const getCategory = cache(async (id: string) => {
  const categories = await apiList<ServiceCategory>("MenuCategory/CategoryList");
  const category = categories.find((item) => item.id === id && item.status && !item.deleted);
  if (!category?.categoryTitle?.trim()) notFound();
  return category;
});

export async function generateMetadata({ params }: { params: RouteParams }) {
  const category = await getCategory(params.id);
  const name = category.categoryTitle;
  return pageMetadata(servicePath(name, category.id), name,
    `Explore ${name.toLowerCase()} property listings and services from Mero Real Estate in South Australia.`);
}

export default async function CategoryLayout({ children, params }: { children: ReactNode; params: RouteParams }) {
  const category = await getCategory(params.id);
  if (params.title !== category.categoryTitle && params.title !== encodeURIComponent(category.categoryTitle)) {
    permanentRedirect(servicePath(category.categoryTitle, category.id));
  }
  return <>{children}</>;
}
