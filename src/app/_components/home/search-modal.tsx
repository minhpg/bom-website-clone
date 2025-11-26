"use client";

import { LocateFixed, MapPin, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

interface Location {
  name: string;
  state: string;
  postcode?: string;
}

const capitalCities: Location[] = [
  { name: "Sydney", state: "New South Wales" },
  { name: "Melbourne", state: "Victoria" },
  { name: "Brisbane", state: "Queensland" },
  { name: "Perth", state: "Western Australia" },
  { name: "Adelaide", state: "South Australia" },
  { name: "Hobart", state: "Tasmania" },
  { name: "Darwin", state: "Northern Territory" },
  { name: "Canberra", state: "Australian Capital Territory" },
];

export function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentlyVisited, setRecentlyVisited] = useState<Location[]>([
    { name: "Liberty Grove", state: "New South Wales", postcode: "2138" },
  ]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLocationClick = (location: Location) => {
    // Handle location selection
    console.log("Selected location:", location);
    onClose();
  };

  const handleUseCurrentLocation = () => {
    // Handle current location request
    console.log("Using current location");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-white overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-screen" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 md:top-4 md:right-4 text-white hover:bg-white/10 rounded-full p-2 transition-colors"
          aria-label="Close search"
        >
          <X className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Content */}
        <div className="bg-blue-700">
          <div className="max-w-7xl mx-auto pt-8 md:pt-16 px-4 py-8 md:px-8 lg:px-16">
            <div className="">
              {/* Title */}
              <h2 className="text-white text-lg font-normal mb-6 md:mb-8">
                Search the Bureau of Meteorology
              </h2>

              {/* Search Input */}
              <div className="relative mb-6">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder=""
                  className="w-full bg-transparent border-b-2 border-white outline-none ring-0 text-white placeholder-white/70 py-4 md:py-5 text-2xl md:text-6xl focus:outline-none rounded-none"
                  autoFocus
                />
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80 transition-colors"
                  aria-label="Search"
                >
                  <Search
                    className="w-8 h-8 md:w-10 md:h-10"
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              {/* Use current location button */}
              <button
                onClick={handleUseCurrentLocation}
                className="inline-flex items-center gap-2 text-white border-2 border-white px-6 py-3 hover:bg-white hover:text-blue-700 transition-colors w-full justify-center md:w-auto md:justify-start"
              >
                <LocateFixed className="w-5 h-5" />
                <span className="text-base md:text-lg">
                  Use my current location
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 md:pt-16 px-4 py-8 md:px-8 lg:px-16">
          {/* Recently visited */}
          {recentlyVisited.length > 0 && (
            <div className="mb-12">
              <h3 className="text-black text-base mb-2">Recently visited</h3>
              <div className="divide-y divide-neutral-100">
                {recentlyVisited.map((location, index) => (
                  <button
                    key={index}
                    onClick={() => handleLocationClick(location)}
                    className="flex items-start md:gap-4 gap-3 text-left w-full group py-4"
                  >
                    <MapPin className="w-6 h-6 text-teal-600 shrink-0 mt-1" />
                    <div>
                      <div className="text-black text-lg md:text-2xl font-normal group-hover:underline">
                        {location.name}
                      </div>
                      <div className="text-black text-sm md:text-base">
                        {location.state}
                        {location.postcode ? ` ${location.postcode}` : ""}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Capital cities */}
          <div className="mb-12">
            <h3 className="text-black text-base mb-2">Capital cities</h3>
            <div className="divide-y divide-neutral-100">
              {capitalCities.map((location, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationClick(location)}
                  className="flex items-start md:gap-4 gap-3 text-left w-full group py-4"
                >
                  <MapPin className="w-6 h-6 text-teal-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-black text-lg md:text-2xl font-normal group-hover:underline">
                      {location.name}
                    </div>
                    <div className="text-black text-sm md:text-base">
                      {location.state}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
