import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryListing from "@/components/CategoryListing";
import { getAllCategories, getAllProducts } from "@/lib/api";

const siteUrl = "https://annika-hk777.vercel.app";

const categoryCopy = {
  chal: {
    title: "চালের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে চালের আজকের দাম, বাজারভিত্তিক সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য এবং দামের পরিবর্তন দেখুন।",
  },
  dal: {
    title: "ডালের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে ডালের আজকের দাম, বাজারভিত্তিক তুলনা, সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য দেখুন।",
  },
  tel: {
    title: "তেলের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে ভোজ্যতেলের আজকের দাম ও বাজারভিত্তিক মূল্য পরিবর্তন এক জায়গায় দেখুন।",
  },
  sobji: {
    title: "সবজির আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে সবজির আজকের দাম, সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য তুলনা করুন।",
  },
  mach: {
    title: "মাছের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে মাছের আজকের দাম ও বাজারভিত্তিক দামের তুলনা দেখুন।",
  },
  mangsho: {
    title: "মাংসের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে মাংসের আজকের দাম, সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য দেখুন।",
  },
  "dim-dui": {
    title: "ডিম ও দুধের আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে ডিম ও দুধের আজকের দাম এবং বাজারভিত্তিক মূল্য তুলনা করুন।",
  },
  mosla: {
    title: "মসলার আজকের বাজারদর | বাজার দর",
    description: "বাংলাদেশের বিভিন্ন বাজারে মসলার আজকের দাম, সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য তুলনা করুন।",
  },
};

async function findCategory(slug) {
  const categories = await getAllCategories();
  return categories.find((item) => item.slug === slug) || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await findCategory(slug);
  if (!category) {
    return {
      title: "ক্যাটাগরি পাওয়া যায়নি | বাজার দর",
      robots: { index: false, follow: true },
    };
  }

  const copy = categoryCopy[slug] || {
    title: `${category.nameBn} এর আজকের বাজারদর | বাজার দর`,
    description: `বাংলাদেশের বিভিন্ন বাজারে ${category.nameBn} এর আজকের দাম, বাজারভিত্তিক সর্বনিম্ন-সর্বোচ্চ ও গড় মূল্য দেখুন।`,
  };
  const canonical = `${siteUrl}/category/${slug}`;

  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `${siteUrl}${canonical}`,
      siteName: "বাজার দর",
      locale: "bn_BD",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: copy.title,
      description: copy.description,
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const [categories, allProducts] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);
  const category = categories.find((item) => item.slug === slug);

  // Return a real 404 status for unknown category slugs, not a soft-404 page.
  if (!category) notFound();

  const products = allProducts.filter((product) => product.category === slug);
  const copy = categoryCopy[slug] || {
    title: `${category.nameBn} এর আজকের বাজারদর`,
    description: `বাংলাদেশের বিভিন্ন বাজারে ${category.nameBn} এর আজকের দাম ও বাজারভিত্তিক তুলনা দেখুন।`,
  };
  const pageUrl = `${siteUrl}/category/${slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: copy.title,
        description: copy.description,
        url: pageUrl,
        inLanguage: "bn-BD",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: products.length,
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.nameBn,
            url: `${siteUrl}/product/${encodeURIComponent(product.slug || product.id || product.nameBn)}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "হোম", item: siteUrl },
          { "@type": "ListItem", position: 2, name: category.nameBn, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <CategoryListing category={category} products={products} />
    </>
  );
}
