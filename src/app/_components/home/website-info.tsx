import { ArrowRight } from "lucide-react";
import Link from "next/link";

const interestLinks = [
  { title: "Rain radar and weather maps", href: "#" },
  { title: "MetEye", href: "#" },
  { title: "Satellite viewer", href: "#" },
  { title: "Data services", href: "#" },
];

export function WebsiteInfo() {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Section - Exploring new website */}
          <div className="bg-[#001f43] p-6 lg:p-12 text-white h-fit">
            <h2 className="mb-6 text-xl lg:text-2xl font-medium">
              Exploring our new website
            </h2>
            <p className="mb-8 text-base lg:text-lg leading-relaxed text-neutral-200">
              It's a new way to check the weather and access our other services.
              Find tips to get the most out of this new experience.
            </p>
            <Link
              href="#"
              className="inline-block bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-neutral-100 text-sm"
            >
              Website help
            </Link>
          </div>

          {/* Right Section - You may also be interested in */}
          <div className="bg-white p-12 pt-0 px-0 lg:pl-12">
            <h2 className="mb-8 text-xl font-medium text-neutral-900">
              You may also be interested in
            </h2>
            <div className="space-y-6 ">
              {interestLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="group flex items-center justify-between border-t border-neutral-200 pt-6 transition"
                >
                  <span className="text-lg font-medium text-blue-600 transition group-hover:text-black">
                    {link.title}
                  </span>
                  <ArrowRight className="h-5 w-5 text-blue-600 group-hover:text-black transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
