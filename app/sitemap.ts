import type { MetadataRoute } from "next";

const baseUrl = "https://oshipulse.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/idols`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/battles`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/prediction`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/cheer-message`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/vote-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-manners`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-checklist`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ita-bag-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/photocard-trade-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/acrylic-stand-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/fan-letter-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/plush-carry-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/uchiwa-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/penlight-battery-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/badge-storage-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-earplug-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-binocular-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/silver-tape-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-locker-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-towel-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/oshi-birthday-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-outfit-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-eticket-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/live-home-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/goods-storage`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/cheer-message-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/oshi-budget`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/oshi-budget-guide`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/store`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/collabs`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
