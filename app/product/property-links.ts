export function propertyPath(id: string, name?: string) {
  if (!name) return `/product/hotlistproduct/hotlistProductView/${encodeURIComponent(id)}`;

  const slug = name.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100).replace(/-$/, "");
  return `/properties/${encodeURIComponent(id)}/${slug || "listing"}`;
}

export function formatPropertyAddress(value?: string | null) {
  return (value ?? "").replace(/\bbrandis roand\b/gi, "Brandis Road")
    .replace(/\bhornet way\b/gi, "Hornet Way")
    .replace(/\bo['’]sullivan beach\b/gi, "O'Sullivan Beach");
}
