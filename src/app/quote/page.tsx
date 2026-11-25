import { pageMetadata } from "@/config/metadata";
import type { Metadata } from "next";
import { quoteSelection } from "@/lib/quote-selection";
import { QuoteForm } from "@/components/forms/quote-form";

export const metadata: Metadata = pageMetadata["/quote"];

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ product?: string; style?: string }> }) {
  const { product, style } = await searchParams;
  const { initialProduct, initialMaterial } = quoteSelection(product, style);
  return (
    <section className="section-space quote-page" aria-labelledby="quote-heading">
      <div className="page-container">
        <header className="quote-intro">
          <h1 id="quote-heading">Get a quote</h1>
          <p>Tell us what you’re making and we’ll put together a custom quote.</p>
        </header>
        <QuoteForm key={`${initialProduct ?? ""}:${initialMaterial ?? ""}`} initialProduct={initialProduct} initialMaterial={initialMaterial} />
      </div>
    </section>
  );
}
