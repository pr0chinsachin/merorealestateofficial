import Link from "next/link";
import { staticMetadata } from "../seo";

export const metadata = staticMetadata("/property-management");

export default function PropertyManagement() {
  return (
    <div className="bg-[#f2f8f9] px-5 py-12 text-[#083a47] sm:py-20">
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link href="/" className="underline">Home</Link> / Property management
        </nav>
        <h1 className="text-4xl font-extrabold sm:text-5xl">Property management in South Australia</h1>
        <p className="mt-5 max-w-2xl text-lg">
          Speak with the Mero Real Estate team about leasing and managing your rental property.
          Tell us where your property is and what support you need.
        </p>
        <section className="mt-9 rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="management-enquiry">
          <h2 id="management-enquiry" className="text-2xl font-bold">Discuss your rental property</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Ask about a rental appraisal and preparing your property for lease.</li>
            <li>Discuss tenant enquiries, inspections and lease arrangements.</li>
            <li>Ask about ongoing management, communication and fees.</li>
          </ul>
          <Link href="/contact" className="mt-6 inline-block rounded-lg bg-[#083a47] px-5 py-3 font-semibold text-white">
            Contact our property team
          </Link>
        </section>
      </div>
    </div>
  );
}
