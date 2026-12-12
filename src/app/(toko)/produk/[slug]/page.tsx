import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Typography from "@/components/shared/typography";
import { aromasOf } from "@/features/catalog/aroma";
import GeneralPurchase from "@/features/catalog/components/general-purchase";
import ProductGallery from "@/features/catalog/components/product-gallery";
import ProductInfo from "@/features/catalog/components/product-info";
import ProductPurchase from "@/features/catalog/components/product-purchase";
import RelatedProduct from "@/features/catalog/components/related-product";
import { KIND_LABELS } from "@/features/catalog/filters";
import { galleryPhotos } from "@/features/catalog/gallery";
import { defaultSelection } from "@/features/catalog/pricing";
import {
  getInspiredPhoto,
  getProductPhotos,
} from "@/features/catalog/product-photos";
import { findProduct } from "@/features/catalog/server";
import type { ProductDetail } from "@/features/catalog/types";
import { formatRupiah } from "@/lib/format";
import {
  absoluteUrl,
  DEFAULT_OG_IMAGE,
  jsonLd,
  OPEN_GRAPH,
  SITE_NAME,
} from "@/lib/site";

const CRUMB_LINK =
  "underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

async function loadProduct(
  params: PageProps<"/produk/[slug]">["params"],
): Promise<ProductDetail> {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product || product.slug !== slug) notFound();
  return product;
}

// A Regular and an Exclusive perfume can share a name; the tab title tells
// them apart.
function fullName(product: ProductDetail): string {
  return product.grade === "exclusive"
    ? `${product.name} Exclusive`
    : product.name;
}

// [20, 30, 50] → "20, 30, atau 50"
function orList(items: readonly (string | number)[]): string {
  if (items.length <= 2) return items.join(" atau ");
  return `${items.slice(0, -1).join(", ")}, atau ${items.at(-1)}`;
}

function describe(product: ProductDetail): string {
  const price = `${product.price_min !== product.price_max ? "mulai " : ""}${formatRupiah(product.price_min)}`;

  if (product.kind === "general") {
    return `${product.name}, ${price}.`;
  }

  const aromas = aromasOf(product).map((aroma) => aroma.label);
  const sizes = product.size_options.map((size) => size.volume_ml);

  return [
    `${fullName(product)}: `,
    product.inspired_by
      ? `racikan Station Parfume yang terinspirasi dari ${product.inspired_by}, `
      : "",
    aromas.length > 0 ? `wangi ${aromas.join(" dan ")}, ` : "",
    "diracik per ml setelah kamu memesan. ",
    sizes.length > 0 ? `Ukuran ${orList(sizes)} ml, ` : "",
    `${price}.`,
  ].join("");
}

export async function generateMetadata({
  params,
}: PageProps<"/produk/[slug]">): Promise<Metadata> {
  const product = await loadProduct(params);
  const title = fullName(product);
  const description = describe(product);
  const url = `/produk/${product.slug}`;
  const photos = getProductPhotos(product.slug, product.kind);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...OPEN_GRAPH,
      title,
      description,
      url,
      images: photos
        ? {
            url: photos.card,
            width: 800,
            height: 800,
            alt: photos.named
              ? `Poster ${title}: botol-botol Station Parfume di atas nampan kayu`
              : photos.detail
                ? "Botol-botol Station Parfume di atas nampan kayu"
                : `Foto ${title}`,
          }
        : DEFAULT_OG_IMAGE,
    },
    twitter: { card: photos ? "summary" : "summary_large_image" },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/produk/[slug]">) {
  const product = await loadProduct(params);
  const aromas = aromasOf(product);
  const mainAroma = aromas.at(0);
  const isExclusive = product.grade === "exclusive";
  // What the perfume buy panel opens on (30 ml campur). Null for general
  // products (no size or blend) and for a perfume with nothing to sell.
  const selection =
    product.kind === "perfume" ? defaultSelection(product) : null;
  const photos = getProductPhotos(product.slug, product.kind);

  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Product",
          name: fullName(product),
          description: describe(product),
          url: absoluteUrl(`/produk/${product.slug}`),
          sku: String(product.id),
          brand: { "@type": "Brand", name: SITE_NAME },
          image: photos
            ? [photos.card, ...(photos.detail ? [photos.detail] : [])].map(
                (photo) => absoluteUrl(photo),
              )
            : undefined,
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "IDR",
            lowPrice: product.price_min,
            highPrice: product.price_max,
            offerCount: product.variants.length,
            availability: product.in_stock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        })}
      />
      <nav aria-label="Breadcrumb">
        <Typography
          as="ol"
          variant="caption"
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted-foreground"
        >
          <li>
            <Link href="/koleksi" className={CRUMB_LINK}>
              Koleksi
            </Link>
          </li>
          {/* The aroma family for a perfume, the kind for the rest. */}
          <li className="flex items-center gap-x-2.5">
            <span aria-hidden>/</span>
            {mainAroma ? (
              <Link
                href={`/koleksi?note=${mainAroma.note}`}
                className={CRUMB_LINK}
              >
                {mainAroma.label}
              </Link>
            ) : (
              <Link href="/koleksi?kind=general" className={CRUMB_LINK}>
                {KIND_LABELS.general}
              </Link>
            )}
          </li>
          <li className="flex min-w-0 items-center gap-x-2.5">
            <span aria-hidden>/</span>
            <span aria-current="page" className="truncate text-foreground">
              {product.name}
            </span>
          </li>
        </Typography>
      </nav>

      <div className="mt-8 min-[980px]:mt-10 min-[980px]:grid min-[980px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[980px]:items-start min-[980px]:gap-12 min-[1180px]:gap-16">
        <div className="min-[980px]:top-28 min-[980px]:[@media(min-height:48rem)]:sticky">
          <ProductGallery
            photos={galleryPhotos(product)}
            fallback={product.category?.name ?? product.name}
            inspiredBy={product.inspired_by}
            inspiredPhoto={getInspiredPhoto(product.slug)}
          />
        </div>

        <div className="mt-10 min-[980px]:mt-0">
          <Typography
            as="h1"
            variant="headline"
            className="text-balance wrap-break-word"
          >
            {product.name}
          </Typography>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            {/* "Exclusive" stands alone next to the labels here, so it keeps
                15px and regular weight (an exception to the accent role). */}
            {isExclusive && (
              <Typography
                as="span"
                variant="accent"
                className="inline-flex items-center gap-2 text-[15px] font-normal"
              >
                <span
                  aria-hidden
                  className="size-1.5 rotate-45 bg-gold-accent"
                />
                Exclusive
              </Typography>
            )}
            <Typography
              as="span"
              variant="label"
              className="text-gold-accent tabular-nums"
            >
              No. {product.id}
            </Typography>
            {aromas.length > 0 && (
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                {aromas.map((aroma) => aroma.label).join(" · ")}
              </Typography>
            )}
          </div>

          {/* Each kind has its own buy panel. The plain price is left only for
              a perfume whose sizes or blends are missing. */}
          {product.kind === "general" ? (
            <GeneralPurchase product={product} />
          ) : selection ? (
            <ProductPurchase product={product} initialSelection={selection} />
          ) : (
            <p className="mt-8 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              {product.price_min !== product.price_max && (
                <Typography
                  as="span"
                  variant="body"
                  className="text-muted-foreground"
                >
                  Mulai
                </Typography>
              )}
              <Typography
                as="span"
                variant="price-lg"
                className="text-gold-accent"
              >
                {formatRupiah(product.price_min)}
              </Typography>
              {!product.in_stock && (
                <Typography as="span" variant="label">
                  Stok habis
                </Typography>
              )}
            </p>
          )}

          <ProductInfo product={product} />
        </div>
      </div>
      <RelatedProduct product={product} />
    </div>
  );
}
