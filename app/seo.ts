import type { Metadata } from "next";
import BASE_URL from "./urlConfig/urlConfig";
import { formatPropertyAddress, propertyPath } from "./product/property-links";

export const siteUrl = new URL("https://merorealestate.com.au");
export const siteName = "Mero Real Estate";
export const siteDescription = "Find properties for sale and rent in South Australia, or speak with Mero Real Estate about selling, leasing, and property management.";

export { propertyPath };
export const agentPath = (id: string) => `/agent/agentViewDetails/${encodeURIComponent(id)}`;
export const servicePath = (title: string, id: string) => `/services/serviceWiseProduct/${encodeURIComponent(title)}/${encodeURIComponent(id)}`;

export const mainPages = {
  "/": ["Real Estate in South Australia", siteDescription],
  "/services": ["Real Estate Services", "Explore property sales, rentals, and house and land options with Mero Real Estate in South Australia."],
  "/agent": ["Meet Our Real Estate Agents", "Meet the Mero Real Estate team and find an agent for buying, selling, renting, or property management."],
  "/about": ["About Us", "Learn about Mero Real Estate and how our local team helps buyers, sellers, renters, and investors across South Australia."],
  "/contact": ["Contact Us", "Contact the Mero Real Estate team for help with property listings, appraisals, rentals, and appointments."],
  "/product/hotlistproduct": ["Properties for Sale and Rent", "Browse available properties for sale and rent with Mero Real Estate in South Australia."],
  "/product/productByPrice": ["Sold and Leased Properties", "Browse properties sold and leased by Mero Real Estate in South Australia."],
  "/property-management": ["Property Management in South Australia", "Speak with Mero Real Estate about leasing and managing your rental property in South Australia."],
  "/privacypolicy": ["Privacy Policy", "Read how Mero Real Estate handles personal information."],
} as const;

export function pageMetadata(path: string, title: string, description: string, image?: string | null): Metadata {
  const images = [image || "/logo.png"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_AU", siteName, title, description, url: path, images },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images },
  };
}

export function staticMetadata(path: keyof typeof mainPages) {
  const [title, description] = mainPages[path];
  return pageMetadata(path, title, description);
}

export function plainDescription(value?: string | null) {
  return (value ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim().slice(0, 155);
}

export async function apiDetail<T>(endpoint: string): Promise<T | null> {
  const response = await fetch(`${BASE_URL}/${endpoint}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Unable to load ${endpoint.split("?")[0]} (${response.status})`);
  return response.json();
}

export async function apiList<T>(endpoint: string): Promise<T[]> {
  const records = await apiDetail<T[]>(endpoint);
  if (!Array.isArray(records)) throw new Error(`Invalid listing response from ${endpoint}`);
  return records;
}

export async function propertyCanonical(id: string) {
  try {
    const property = await apiDetail<{ productName?: string }>(`Product/UpdateProduct?${new URLSearchParams({ id })}`);
    return propertyPath(id, formatPropertyAddress(property?.productName));
  } catch {
    return propertyPath(id);
  }
}

export function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
