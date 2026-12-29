"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info, Search } from "lucide-react";

import SearchAndFilters from "./SearchAndFilters";
import ProductsGrid from "./ProductsGrid";
import Pagination from "./Pagination";
import { ProductType } from "@/types/product";
import ProductSidebar from "./ProductSidebar";
import { resolveCatalogSearch } from "@/actions/products/search";
import type { ResolvedSearchResult } from "@/lib/seo/search-matcher";

interface ProductsCatalogProps {
  products: ProductType[];
  categories: {
    id: string;
    name: string;
    products: {
      id: string;
      name: string;
      slug: string;
    }[];
  }[];
  initialSearchQuery?: string;
  initialSearchResult?: ResolvedSearchResult | null;
}

const PRODUCTS_PER_PAGE = 12;

export default function ProductsCatalog({
  products,
  categories,
  initialSearchQuery = "",
  initialSearchResult = null,
}: ProductsCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialSearch =
    initialSearchQuery ||
    searchParams.get("q") ||
    searchParams.get("search") ||
    "";

  const initialCategory = searchParams.get("category") || "all";

  const initialPage = Math.max(1, Number(searchParams.get("page") || "1") || 1);

  const [search, setSearch] = useState(initialSearch);
  const [resolvedSearch, setResolvedSearch] =
    useState<ResolvedSearchResult | null>(initialSearchResult);
  const [, startTransition] = useTransition();

  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  const [currentPage, setCurrentPage] = useState(initialPage);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    const trimmedSearch = search.trim().toLowerCase();

    if (trimmedSearch) {
      const legacyMatches = result.filter(
        (product) =>
          product.name.toLowerCase().includes(trimmedSearch) ||
          product.category?.name?.toLowerCase().includes(trimmedSearch),
      );

      if (resolvedSearch && resolvedSearch.matched) {
        const bySlug = new Map(products.map((p) => [p.slug, p]));
        const seen = new Set<string>();
        const combined: ProductType[] = [];

        // Exact semantic matches first
        for (const slug of resolvedSearch.exactSlugs) {
          const item = bySlug.get(slug);
          if (item && !seen.has(item.id)) {
            seen.add(item.id);
            combined.push(item);
          }
        }
        // Valid legacy substring matches preserved next in original order
        for (const item of legacyMatches) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            combined.push(item);
          }
        }
        // Related alternative matches last
        for (const slug of resolvedSearch.alternativeSlugs) {
          const item = bySlug.get(slug);
          if (item && !seen.has(item.id)) {
            seen.add(item.id);
            combined.push(item);
          }
        }
        result = combined;
      } else {
        result = legacyMatches;
      }
    }

    if (selectedProductId) {
      result = result.filter((product) => product.id === selectedProductId);
    }

    return result;
  }, [products, search, selectedProductId, resolvedSearch]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  const updateUrl = (q: string, category: string, page: number) => {
    const params = new URLSearchParams();

    if (q) {
      params.set("q", q);
    }

    if (category && category !== "all") {
      params.set("category", category);
    }

    params.set("page", page.toString());

    router.push(`/products?${params.toString()}`);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setSelectedProductId(null);
    setCurrentPage(1);

    if (!value.trim()) {
      setResolvedSearch(null);
      updateUrl("", "all", 1);
      return;
    }

    startTransition(async () => {
      const result = await resolveCatalogSearch(value);
      setResolvedSearch(result);
    });

    updateUrl(value, "all", 1);
  };

  const handleProductSelect = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage(1);
  };

  const handleShowAllProducts = () => {
    setSelectedProductId(null);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    updateUrl(search, "All", page);
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-white">
      <SearchAndFilters
        search={search}
        selectedCategory="all"
        categories={categories.map((c) => c.name)}
        onSearchChange={handleSearchChange}
        onCategoryChange={() => {}}
      />

      <div className="mx-auto max-w-7xl px-4 py-2">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <ProductSidebar
            categories={categories}
            selectedProductId={selectedProductId}
            onProductSelect={handleProductSelect}
            onShowAllProducts={handleShowAllProducts}
          />

          <div className="lg:border-l lg:border-slate-200 lg:pl-10">
            <div className="hidden md:block mb-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                Our Catalogue
              </span>

              <h2 className="mt-1 text-xl font-bold text-[#0F2747] sm:text-2xl">
                Built for Performance, Designed for Reliability
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Explore our range of Aven  Industrial automation engineered for
                durability, security, and seamless integration across barriers, gates,
                and high-speed door systems.
              </p>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-slate-200 via-slate-200 to-transparent" />
            </div>

            <form
              method="GET"
              action="/products"
              role="search"
              aria-label="Search Aven Industrial Automation products"
              className="mb-6 hidden md:flex items-center gap-3"
            >
              <label htmlFor="catalog-search-input" className="sr-only">
                Search products, gate automation, motors, doors, dock levelers or conveyors
              </label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="catalog-search-input"
                  name="q"
                  type="search"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search sliding gate, retrofit motor, telescopic gate, dock leveler, conveyor..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-[#0F2747] outline-none transition focus:border-[#0F2747] focus:ring-2 focus:ring-[#0F2747]/15"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#0F2747] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#173865]"
              >
                Search
              </button>
              {search && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Clear
                </button>
              )}
            </form>

            {search.trim() && resolvedSearch && resolvedSearch.matched && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700"
              >
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2747]" />
                  <div className="space-y-2">
                    <p className="font-semibold text-[#0F2747]">
                      {resolvedSearch.matchKind === "exact"
                        ? `Showing relevant results for "${resolvedSearch.familyNames.join(", ")}"`
                        : resolvedSearch.matchKind === "alternative"
                          ? `No exact standalone page — showing related options to compare`
                          : resolvedSearch.matchKind === "hold"
                            ? `Product availability confirmation required`
                            : `Confirm scope directly with our team`}
                      {resolvedSearch.locationLabels.length > 0 && (
                        <span className="ml-1 font-normal text-slate-600">
                          — Location noted: {resolvedSearch.locationLabels.slice(0, 2).join(" / ")}
                        </span>
                      )}
                      {resolvedSearch.nearMe && (
                        <span className="ml-1 font-normal text-slate-600">
                          — Local intent noted (confirm coverage via enquiry)
                        </span>
                      )}
                    </p>
                    {resolvedSearch.honestNote && (
                      <p className="leading-6 text-slate-600">
                        {resolvedSearch.honestNote}
                      </p>
                    )}
                    {resolvedSearch.quoteInputs && (
                      <p className="text-xs leading-5 text-slate-500">
                        <strong className="text-slate-700">Helpful quotation inputs:</strong>{" "}
                        {resolvedSearch.quoteInputs}
                      </p>
                    )}
                    <div className="pt-1">
                      <Link
                        href="/contact"
                        className="inline-flex items-center font-medium text-[#0F2747] underline hover:text-orange-600"
                      >
                        Confirm requirement or request a quotation
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <ProductsGrid products={paginatedProducts} />

            <div className="mt-4">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}