import { notFound } from "next/navigation";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import { apiDetail, pageMetadata, plainDescription, propertyPath } from "@/app/seo";
import { formatPropertyAddress } from "@/app/product/property-links";
import mediaUrl from "@/app/urlConfig/mediaUrl";
import PropertyView, { type HotlistById } from "@/app/product/hotlistproduct/hotlistProductView/[id]/property-view";

type Props = { params: { id: string } };

const getProperty = cache(async (id: string) => {
  const property = await apiDetail<HotlistById>(`Product/UpdateProduct?${new URLSearchParams({ id })}`);
  if (!property?.productName?.trim() || property.deleted || property.status === false) notFound();
  return {
    ...property,
    productName: formatPropertyAddress(property.productName),
    address: formatPropertyAddress(property.address),
    description: sanitizeHtml(property.description ?? "", {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat("img"),
      allowedAttributes: { a: ["href", "title"], img: ["src", "alt", "width", "height"] },
      allowedSchemes: ["http", "https", "mailto", "tel"],
    }),
    thumbnailImgPath: property.thumbnailImgPath ?? "",
    images: (property.images ?? []).filter((image) => image.filePath),
  };
});

export async function generateMetadata({ params }: Props) {
  const property = await getProperty(params.id);
  const title = property.productName.trim();
  const description = plainDescription(property.description) ||
    `View photos and details for ${title} and enquire with Mero Real Estate.`;
  return pageMetadata(propertyPath(property.id, title), title, description,
    mediaUrl(property.thumbnailImgPath) ?? mediaUrl(property.images[0]?.filePath));
}

export default async function PropertyPage({ params }: Props) {
  const property = await getProperty(params.id);
  return <PropertyView key={property.id} productData={property} />;
}
