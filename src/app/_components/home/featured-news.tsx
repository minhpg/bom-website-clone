"use client";

import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "~/utils/cn";

interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  isVideo?: boolean;
  videoDuration?: string;
  isFeatured?: boolean;
}

const regions = [
  "National",
  "NSW",
  "VIC",
  "QLD",
  "WA",
  "SA",
  "TAS",
  "ACT",
  "NT",
];

const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Severe weather update: Fire Danger, winds, storms for SE Aus",
    date: "WED 26 NOV",
    image: "/homepage-hero-image.webp",
    isVideo: true,
    videoDuration: "4:58 mins video",
    isFeatured: true,
  },
  {
    id: "2",
    title: "Tales from the ice – a year in Antarctica",
    date: "WED 26 NOV",
    image: "/homepage-hero-image.webp",
  },
  {
    id: "3",
    title: "Work continues to deliver website improvements",
    date: "SUN 23 NOV",
    image: "/homepage-hero-image.webp",
  },
  {
    id: "4",
    title: "Long-range forecast: First look – December 2025 to February 2026",
    date: "THU 13 NOV",
    image: "/homepage-hero-image.webp",
    isVideo: true,
    videoDuration: "3:01 mins video",
  },
  {
    id: "5",
    title: "How to find Doppler wind radars",
    date: "TUE 4 NOV",
    image: "/homepage-hero-image.webp",
  },
];

export function FeaturedNews() {
  const [selectedRegion, setSelectedRegion] = useState("VIC");

  const featuredItem = newsItems.find((item) => item.isFeatured);
  const sideNewsItems = newsItems.filter((item) => !item.isFeatured);

  return (
    <div className="bg-neutral-100 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8 flex items-center justify-between">
          <h2 className="text-xl lg:text-3xl font-medium text-neutral-900">
            Featured news
          </h2>
          <button className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800 text-base cursor-pointer">
            All news
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Region Filter Buttons */}
        <div className="mb-6 flex flex-wrap gap-2">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={cn(
                "px-4 py-1.5 text-sm font-normal transition-all border-2",
                selectedRegion === region
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-blue-600 text-blue-600 hover:bg-blue-50"
              )}
            >
              {region}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Featured News Item (Left) */}
          {featuredItem && (
            <Link
              href={`#`}
              className="group cursor-pointer overflow-hidden transition"
            >
              <div className="relative aspect-video overflow-hidden bg-blue-900">
                <img
                  src={featuredItem.image}
                  alt={featuredItem.title}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
                {featuredItem.isVideo && (
                  <div className="absolute left-0 bottom-0 flex h-10 w-10 items-center justify-center bg-black transition">
                    <Play className="h-4 w-4 fill-black text-white" />
                  </div>
                )}
                <div className="absolute left-0 right-0 w-full bottom-0 flex group-hover:h-2 h-0 opacity-0 group-hover:opacity-100 bg-black transition-all" />
              </div>
              <div className="px-0 pt-6 pb-4">
                <h3 className="mb-4 text-2xl font-medium leading-tight text-blue-600 transition group-hover:text-black px-0">
                  {featuredItem.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-neutral-700 px-0">
                  {featuredItem.isVideo && featuredItem.videoDuration && (
                    <>
                      <span className="font-normal">
                        {featuredItem.videoDuration}
                      </span>
                      <span>•</span>
                    </>
                  )}
                  <span className="font-normal uppercase tracking-wide">
                    {featuredItem.date}
                  </span>
                </div>
              </div>
              {featuredItem.isVideo && (
                <div className="py-3 text-sm text-neutral-600">
                  Video current: 11:30 am AEDT Wednesday 26/11/25.
                </div>
              )}
            </Link>
          )}

          {/* Side News Items (Right) */}
          <div className="flex flex-col">
            {sideNewsItems.map((item) => (
              <Link
                href={`#`}
                key={item.id}
                className="group flex cursor-pointer gap-5 overflow-hidden border-t border-neutral-200 py-5 relative px-0"
              >
                <div className="absolute left-0 right-0 top-0 h-0 group-hover:h-1 w-full opacity-0 group-hover:opacity-100 transition-all bg-black" />
                <div className="flex flex-1 flex-col justify-start">
                  <h3 className="mb-2 text-xl font-medium leading-snug text-blue-600 transition group-hover:text-black">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal text-neutral-700">
                    {item.videoDuration ? `${item.videoDuration} • ` : ""}{" "}
                    <span className="font-normal uppercase">{item.date}</span>
                  </p>
                </div>
                <div className="relative hidden lg:block h-28 w-48 shrink-0 overflow-hidden bg-blue-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition"
                  />
                  {item.isVideo && (
                    <div className="absolute left-0 bottom-0 flex h-10 w-10 items-center justify-center bg-black transition">
                      <Play className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
