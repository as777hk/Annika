import Link from "next/link";
import Hero from "@/components/Hero";
import LiveProductGrid from "@/components/LiveProductGrid";
import { SectionSkeleton } from "@/components/Skeleton";
import { Suspense } from "react";
import {
  getAllProducts,
  getTopRisers,
  getTopFallers,
} from "@/lib/api";
import { formatBn } from "@/lib/bn";

export default function HomePage() {
  return (
    <div>
      <Hero />

      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 md:p-7" aria-labelledby="market-categories-heading">
        <div className="mb-4">
          <h2 id="market-categories-heading" className="text-xl md:text-2xl font-bold text-slate-800">
            ক্যাটাগরি অনুযায়ী আজকের বাজারদর
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম-দুধ ও মসলার বাজারভিত্তিক দাম দেখুন।
          </p>
        </div>
        <nav aria-label="পণ্যের ক্যাটাগরি" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            ["চাল", "chal", "🍚"],
            ["ডাল", "dal", "🫘"],
            ["তেল", "tel", "🛢️"],
            ["সবজি", "sobji", "🥬"],
            ["মাছ", "mach", "🐟"],
            ["মাংস", "mangsho", "🍗"],
            ["ডিম-দুধ", "dim-dui", "🥛"],
            ["মসলা", "mosla", "🌶️"],
          ].map(([label, slug, icon]) => (
            <Link
              key={slug}
              href={`/category/${slug}`}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-green-300 hover:bg-green-50 hover:text-green-800"
            >
              <span aria-hidden="true">{icon}</span>
              <span>{label} এর দাম</span>
            </Link>
          ))}
        </nav>
      </section>

      {/* Section A — আজ দাম বেড়েছে */}
      <Suspense fallback={<SectionWrapper title="আজ দাম বেড়েছে ▲" skeleton />}>
        <RisersSection />
      </Suspense>

      {/* Section B — আজ দাম কমেছে */}
      <Suspense fallback={<SectionWrapper title="আজ দাম কমেছে ▼" skeleton />}>
        <FallersSection />
      </Suspense>

      {/* Section C — সব পণ্য */}
      <Suspense fallback={<SectionWrapper title="সব পণ্য" skeleton />}>
        <AllProductsSection />
      </Suspense>
    </div>
  );
}

// =====================
// Section A — Risers
// =====================
async function RisersSection() {
  const products = await getTopRisers(6);

  return (
    <SectionWrapper
      title="আজ দাম বেড়েছে ▲"
      subtitle="সর্বোচ্চ দাম বৃদ্ধি পাওয়া পণ্যগুলো"
    >
      <LiveProductGrid
        products={products}
        mode="risers"
        limit={6}
        emptyMessage="এই মুহূর্তে কোনো পণ্যের দাম বাড়েনি।"
      />
    </SectionWrapper>
  );
}

// =====================
// Section B — Fallers
// =====================
async function FallersSection() {
  const products = await getTopFallers(6);

  return (
    <SectionWrapper
      title="আজ দাম কমেছে ▼"
      subtitle="সর্বোচ্চ দাম কমা পণ্যগুলো"
    >
      <LiveProductGrid
        products={products}
        mode="fallers"
        limit={6}
        emptyMessage="এই মুহূর্তে কোনো পণ্যের দাম কমেনি।"
      />
    </SectionWrapper>
  );
}

// =====================
// Section C — All products
// =====================
async function AllProductsSection() {
  const products = await getAllProducts();

  return (
    <SectionWrapper
      id="all-products"
      title="সব পণ্য"
      subtitle={`মোট ${formatBn(products.length)}টি পণ্য দেখানো হচ্ছে`}
    >
      <LiveProductGrid
        products={products}
        mode="all"
        emptyMessage="এখন কোনো পণ্যের তথ্য পাওয়া যাচ্ছে না।"
      />
    </SectionWrapper>
  );
}

// =====================
// Reusable UI parts
// =====================
function SectionWrapper({ title, subtitle, children, id, skeleton }) {
  return (
    <section id={id} className="mb-12 scroll-mt-32">
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
      {skeleton ? <SectionSkeleton /> : children}
    </section>
  );
}
