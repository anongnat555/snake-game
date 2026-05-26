import type { ProductRecommendation } from "@/lib/types";

type ProductCardProps = {
  product: ProductRecommendation;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg border border-sage/30 bg-mist p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">
            {product.category}
          </p>
          <h3 className="mt-1 text-base font-black text-fig">{product.name}</h3>
        </div>
        <p className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-black text-berry">
          {product.priceRange}
        </p>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/75">{product.reason}</p>
      <a
        className="focus-ring mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-4 text-sm font-black text-fig ring-1 ring-sage/30 transition hover:bg-rosewater"
        href={product.affiliateUrl}
        rel="noreferrer sponsored"
        target="_blank"
      >
        View recommendation
      </a>
    </article>
  );
}
