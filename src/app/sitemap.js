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

export default function sitemap() {
  const lastModified = new Date();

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
      priority: 0.85,
    })),
  ];
}
