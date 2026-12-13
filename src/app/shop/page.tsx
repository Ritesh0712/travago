"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ExternalLink, Info, Search, ShoppingBag, Tag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory } from "@/lib/translations";

interface AffiliateProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  affiliateLink: string;
  category: string;
}

function ShopContent() {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<AffiliateProduct[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();
        if (res.ok) {
          setProducts(data.products ?? []);
          setCategories(data.categories ?? []);
        }
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (
        selectedCategory !== "All" &&
        p.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const text = `${p.name} ${p.description} ${p.category}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  const filterChips = ["All", ...categories];

  return (
    <div className="bg-white">
      {/* Shop Hero Section */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-7 sm:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
                <ShoppingBag className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("shop.eyebrow", "Travago India Curated Store • Field-Tested Travel Gear")}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight">
                {t("shop.pageHeading", "Top Travel Essentials for Your Next Journey")}
              </h1>
              <p className="text-xs sm:text-sm text-[#355246] leading-relaxed max-w-2xl">
                {t("shop.pageSub", "Tested cabin backpacks, Himalayan trekking footwear, and high-capacity power banks trusted across Indian railways, flights, and mountain passes.")}
              </p>
              <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-neutral-600 pt-1">
                <Info className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                <span>
                  {isHi
                    ? "एफिलिएट सूचना: बाहरी स्टोर लिंक से खरीदारी पर Travago को बिना किसी अतिरिक्त लागत के छोटा कमीशन मिल सकता है।"
                    : "Affiliate Notice: Outbound store links may earn Travago a small commission at zero extra cost to you."}
                </span>
                <Link
                  href="/affiliate-disclosure"
                  className="text-[#006B43] font-extrabold hover:underline"
                >
                  {isHi ? "प्रकटीकरण पढ़ें →" : "Read Affiliate Disclosure →"}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "उपलब्ध गियर" : "Curated Gear"}
                </p>
                <p className="text-lg font-black text-[#008F5A] mt-0.5">{products.length} {isHi ? "आइटम्स" : "Items"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "श्रेणियाँ" : "Categories"}
                </p>
                <p className="text-lg font-black text-[#07241A] mt-0.5">{categories.length} {isHi ? "वर्ग" : "Types"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "गुणवत्ता" : "Field Tested"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">{isHi ? "हिमालय व रेल" : "Mountains & Rail"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "डायरेक्ट लिंक" : "Verified Links"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">{isHi ? "विश्वसनीय स्टोर" : "Trusted Stores"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Symmetrical Repeating Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in-up">
        <div className="bg-white rounded-3xl border border-neutral-200/90 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-neutral-600 mr-1">
              <Tag className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("shop.categoryLabel", "Category:")}
            </span>
            {filterChips.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#00AA6C] text-white shadow-sm"
                    : "bg-[#F9F9F7] text-neutral-700 border border-neutral-200 hover:border-[#00AA6C] hover:text-[#00AA6C]"
                }`}
              >
                {trCategory(cat, language)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("shop.searchPh", "Search travel gear...")}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-96 rounded-2xl bg-neutral-100 border border-neutral-200 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group h-full bg-white rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="h-44 sm:h-56 bg-[#F9F9F7] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image || "/images/product-default.svg"}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-[#EAFBF4] text-[#006B43] border border-emerald-200/50">
                      {trCategory(product.category, language)}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3 min-h-0 sm:min-h-[3.75rem]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-neutral-100 flex items-center justify-between gap-3 bg-neutral-50/70 group-hover:bg-white transition-colors">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      {t("shop.approxPrice", "Approx. Price")}
                    </span>
                    <span className="text-sm sm:text-base font-black text-neutral-900 font-display">
                      ₹{product.price ? product.price.toLocaleString("en-IN") : (isHi ? "सर्वोत्तम मूल्य" : "Best Price")}
                    </span>
                  </div>

                  <a
                    href={product.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-5 py-2.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs sm:text-sm font-extrabold transition-all duration-300 whitespace-nowrap btn-shimmer group-hover:translate-x-0.5 shadow-2xs"
                  >
                    {t("home.viewGear", "View Gear")}
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#F2F1EC] rounded-3xl border border-neutral-200 p-12 text-center space-y-3">
            <p className="font-extrabold text-black">
              {t("shop.noProducts", "No products found in this category.")}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-bold whitespace-nowrap"
            >
              {t("shop.viewAllEss", "View All Essentials")}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="h-96 rounded-3xl bg-neutral-100 border border-neutral-200 animate-pulse" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
