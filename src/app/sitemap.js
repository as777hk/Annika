import { getAllProducts } from "@/lib/api";

const siteUrl = "https://annika-hk777.vercel.app";

const publicCategorySlugs = [
  "chal",
  "dal",
  "tel",
  "sobji",
  "mach",
  "mangsho",
  "dim-dui",
  "mosla",
];

const knownProductSlugs = [
  "sorno-machi-chal", "miniket-chal", "nazir-chal", "batam-size-chal",
  "mosur-dal", "mug-dal", "chola-dal", "aman-dal-khosasila",
  "sorishar-tel", "pam-tel", "ghani-banga-sorishar-tel",
  "alu", "peyaj", "kaccha-moric", "begun", "dhenders",
  "rui-mach", "telapiya-mach", "ilish-mach", "katla-mach", "chingri-mach",
  "murgi-r-mangsho", "goru-r-mangsho", "khasir-mangsho", "hanser-mangsho",
  "dim", "dui-dudh", "doi", "mokhhan",
  "ada", "roshun", "morich-gunda", "dhanepata-gunda",
];

export default async function sitemap() {
  const lastModified = new Date();
  let products = [];

  try {
    products = await getAllProducts();
  } catch {
    // Keep the public product URLs available in the sitemap if the market API is temporarily unavailable.
  }

  const productSlugs = products.length
    ? products.map((product) => product.slug).filter(Boolean)
    : knownProductSlugs;

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    ...publicCategorySlugs.map((slug) => ({
      url: `${siteUrl}/category/${slug}`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    })),
    ...[...new Set(productSlugs)].map((slug) => ({
      url: `${siteUrl}/product/${encodeURIComponent(slug)}`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    })),
  ];
}
