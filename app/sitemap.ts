import type { MetadataRoute } from "next";
import { agentPath, apiList, mainPages, propertyPath, servicePath, siteUrl } from "./seo";

import { formatPropertyAddress } from "./product/property-links";

// Generate on request so builds do not depend on live API availability.
export const revalidate = 0;

interface RecordSummary {
  id: string;
  status: boolean;
  deleted?: boolean;
  updatedDate?: string | null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, agents, services] = await Promise.all([
    apiList<RecordSummary & { productName: string }>("Product/ProductList"),
    apiList<RecordSummary & { agentName: string }>("Agent/AgentsList"),
    apiList<RecordSummary & { categoryTitle: string }>("MenuCategory/CategoryList"),
  ]);

  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  function add(path: string, updated?: string | null) {
    const url = new URL(path, siteUrl).href;
    const lastModified = updated ? new Date(updated) : null;
    urls.set(url, lastModified && Number.isFinite(lastModified.getTime()) ? { url, lastModified } : { url });
  }

  Object.keys(mainPages).forEach((path) => add(path));
  properties.filter((row) => row.id && row.productName?.trim() && row.status && !row.deleted)
    .forEach((row) => add(propertyPath(row.id, formatPropertyAddress(row.productName)), row.updatedDate));
  agents.filter((row) => row.id && row.agentName?.trim() && row.status && !row.deleted)
    .forEach((row) => add(agentPath(row.id), row.updatedDate));
  services.filter((row) => row.id && row.categoryTitle?.trim() && row.status && !row.deleted)
    .forEach((row) => add(servicePath(row.categoryTitle, row.id), row.updatedDate));

  return Array.from(urls.values());
}
