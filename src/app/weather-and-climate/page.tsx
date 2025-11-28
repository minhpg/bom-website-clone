import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "~/app/_components/shared/breadcrumb";
import { FeedbackSection } from "../_components/shared/feedback-section";
import { ShareSection } from "../_components/shared/share-section";

const links = [
  {
    title: "Warnings and alerts",
    href: "#",
  },
  {
    title: "Rain radar and weather maps",
    href: "#",
  },
  {
    title: "Water data and forecasts",
    href: "#",
  },
  {
    title: "Specialised forecasts and observations",
    href: "#",
  },
  {
    title: "Long-range weather",
    href: "#",
  },
  {
    title: "Past weather and climate",
    href: "#",
  },
];

export default function WeatherAndClimate() {
  return (
    <div>
      {/* Breadcrumb */}
      <Breadcrumb links={[{ label: "Weather and climate" }]} />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 md:py-12 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-4 md:mb-8">
          <h1 className="mb-4 text-4xl md:text-6xl font-medium text-neutral-900">
            Weather and climate
          </h1>
          <p className="text-2xl font-medium text-neutral-900">
            Australian weather information you can trust
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column - Content and Image */}
          <div>
            <h2 className="mb-6 text-xl font-medium text-neutral-900">
              Explore warnings, forecasts, data and insights
            </h2>

            <p className="mb-6 text-base leading-relaxed text-neutral-700">
              We're there when you need us most. The Bureau is your source of
              knowledge about weather, climate, water, oceans and space weather.
            </p>

            <Link
              href="#"
              className="mb-6 inline-block text-base font-normal text-blue-600 underline hover:text-blue-700"
            >
              Find forecasts and observations for your location
            </Link>

            <div className="mb-6">
              <Image
                src="/homepage-hero-image.webp"
                alt="Australian landscape with storm clouds over a red dirt road"
                width={560}
                height={315}
                className="h-auto w-full"
              />
            </div>

            <p className="text-sm text-neutral-700">
              We help Australians deal with their unique natural environment and
              its many challenges — every day, everywhere
            </p>
          </div>

          {/* Right Column - Links */}
          <div>
            <div className="divide-y divide-neutral-200 border-y border-neutral-200">
              {links.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="group flex items-center justify-between py-4 transition group"
                >
                  <span className="text-base md:text-lg font-medium text-blue-600 group-hover:text-black transition-all">
                    {link.title}
                  </span>
                  <ArrowRight className="h-5 w-5 text-blue-600 group-hover:text-black transition-all group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Share Section */}
        <ShareSection className="mt-12" />

        {/* Feedback Section */}
        <FeedbackSection className="mt-12" />
      </div>
    </div>
  );
}
