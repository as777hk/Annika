const siteUrl = "https://annika-hk777.vercel.app";

export default function sitemap() {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
