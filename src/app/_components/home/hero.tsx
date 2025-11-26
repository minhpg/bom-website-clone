"use client";

import dayjs from "dayjs";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  Cloud,
  CloudRain,
  LocateFixed,
  Plus,
  Search,
  Sun,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "~/utils/cn";

interface CityWeather {
  name: string;
  temp: number;
  feelsLike: number;
  icon: "sun" | "cloud" | "rain";
  hasWarning?: boolean;
}

export function Hero() {
  const [currentWarningsOpen, setCurrentWarningsOpen] = useState(false);
  const today = useMemo(() => dayjs(), []);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(today);

  const dates = useMemo(() => {
    const past5Days = Array.from({ length: 5 }, (_, index) => {
      return today.subtract(index, "day");
    });
    return past5Days.map((day) => {
      return {
        value: day,
        day: day.format("DD"),
        month: day.format("MMM").toUpperCase(),
      };
    });
  }, [today]);

  const cities: CityWeather[] = [
    {
      name: "Sydney",
      temp: 24.3,
      feelsLike: 22.7,
      icon: "sun",
      hasWarning: true,
    },
    {
      name: "Melbourne",
      temp: 15.8,
      feelsLike: 12.7,
      icon: "rain",
      hasWarning: true,
    },
    {
      name: "Brisbane",
      temp: 25.1,
      feelsLike: 26.7,
      icon: "sun",
      hasWarning: true,
    },
    { name: "Perth", temp: 16.7, feelsLike: 14.7, icon: "sun" },
    { name: "Adelaide", temp: 16.0, feelsLike: 13.4, icon: "rain" },
    {
      name: "Hobart",
      temp: 13.0,
      feelsLike: 8.0,
      icon: "rain",
      hasWarning: true,
    },
    {
      name: "Canberra",
      temp: 17.0,
      feelsLike: 12.5,
      icon: "sun",
      hasWarning: true,
    },
    { name: "Darwin", temp: 28.6, feelsLike: 32.6, icon: "sun" },
  ];

  const warnings = [
    { state: "New South Wales", count: 5 },
    { state: "Victoria", count: 4 },
    { state: "Queensland", count: 5 },
    { state: "Western Australia", count: 4 },
    { state: "South Australia", count: 3 },
    { state: "Tasmania", count: 3 },
    { state: "Australian Capital Territory", count: 1 },
    { state: "Northern Territory", count: 3 },
  ];

  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case "sun":
        return <Sun className="h-8 w-8 text-yellow-400" />;
      case "rain":
        return <CloudRain className="h-8 w-8 text-neutral-400" />;
      default:
        return <Cloud className="h-8 w-8 text-neutral-400" />;
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Image - constrained to 350px */}
      <div
        className="absolute left-0 right-0 top-0 h-[350px] bg-cover bg-center bg-no-repeat overflow-clip"
        style={{ backgroundImage: "url(/homepage-hero-image.webp)" }}
      />

      {/* Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-6 lg:py-12 sm:px-6 lg:px-8">
        {/* Title and Search Section */}
        <div className="mb-6">
          <h1 className="mb-6 lg:mb-8 text-4xl lg:text-6xl font-medium text-white tracking-tight">
            Discover your weather
          </h1>

          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-2 bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-neutral-100 cursor-pointer text-sm w-full lg:w-auto justify-center lg:justify-start">
              <LocateFixed className="h-5 w-5" />
              Use my current location
            </button>
            <button className="inline-flex items-center gap-2 border-2 border-white bg-transparent px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-blue-700 cursor-pointer text-sm w-full lg:w-auto justify-center lg:justify-start">
              <Search className="h-5 w-5" />
              Search for a location
            </button>
          </div>
        </div>

        <div className="w-full lg:hidden mb-6">
          <button
            onClick={() => setCurrentWarningsOpen(!currentWarningsOpen)}
            className="flex w-full items-center justify-between bg-yellow-300 p-4 text-left transition group hover:bg-yellow-400"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 fill-neutral-900 text-yellow-300 group-hover:text-yellow-400" />
              <span className="font-semibold text-neutral-900 text-lg">
                Current warnings
              </span>
            </div>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-neutral-900 transition-transform",
                currentWarningsOpen ? "rotate-180" : ""
              )}
            />
          </button>
          <motion.div
            animate={{
              height: currentWarningsOpen ? "auto" : 0,
              opacity: currentWarningsOpen ? 1 : 0,
              display: currentWarningsOpen ? "block" : "none",
            }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="bg-[#001f43] p-4 h-full"
          >
            <div className="space-y-3">
              {warnings.map((warning, index) => (
                <Link
                  key={index}
                  href={`#`}
                  className="flex items-center gap-1 text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-yellow-400 text-sm font-normal">
                    {warning.count}
                  </span>
                  <span className="text-sm">{warning.state}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Weather Dashboard */}
        <div className="overflow-hidden bg-white shadow-xl">
          <div className="flex flex-col lg:flex-row">
            {/* Date Selector */}
            <div className="flex flex-row bg-neutral-50 lg:flex-col lg:border-b lg:border-r border-neutral-200">
              {dates.map((date, index) => (
                <button
                  key={index}
                  className={cn(
                    "px-3 pt-4 lg:pt-6 pb-6 lg:pb-4 text-center transition-all border-t-4 lg:border-b-4 lg:border-t-0 h-full w-full",
                    date.value.isSame(selectedDate, "day")
                      ? "border-black bg-white"
                      : "border-transparent hover:bg-white hover:border-black opacity-50 hover:opacity-100"
                  )}
                  onClick={() => setSelectedDate(date.value)}
                >
                  <div className="text-lg font-bold leading-none text-neutral-900">
                    {date.day}
                  </div>
                  <div className="mt-1 text-base font-normal uppercase tracking-wide text-neutral-600">
                    {date.month}
                  </div>
                </button>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="flex flex-1 flex-col lg:flex-row">
              {/* Weather Cards Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-2 xl:grid-cols-4 h-full w-full divide-x divide-neutral-200 divide-y">
                  {cities.map((city, index) => (
                    <Link
                      href={`#`}
                      key={index}
                      className=" border-neutral-200 bg-white p-6 hover:bg-neutral-100 transition-all last:border-b last:border-r"
                    >
                      <div className="mb-8 flex items-start justify-between">
                        <h3 className="font-medium text-neutral-900 flex items-center gap-2 text-lg">
                          {city.name}
                          {city.hasWarning && (
                            <AlertTriangle className="h-5 w-5 shrink-0 text-black fill-yellow-300" />
                          )}
                        </h3>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="text-5xl font-normal text-black">
                            {city.temp}°
                          </div>
                          <div>{getWeatherIcon(city.icon)}</div>
                        </div>

                        <div className="mt-4 text-lg text-black">
                          Feels like{" "}
                          <span className="font-bold">{city.feelsLike}°</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Current Warnings Panel */}
              <div className="w-full hidden lg:block lg:w-80 border-b-2 border-neutral-200">
                <button className="flex w-full items-center justify-between bg-yellow-300 p-4 text-left transition group hover:bg-yellow-400">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 fill-neutral-900 text-yellow-300 group-hover:text-yellow-400" />
                    <span className="font-bold text-neutral-900 text-xl">
                      Current warnings
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-neutral-900" />
                </button>
                <div className="bg-[#001f43] p-4 h-full">
                  <div className="space-y-3">
                    {warnings.map((warning, index) => (
                      <Link
                        key={index}
                        href={`#`}
                        className="flex items-center gap-1 text-white"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center text-yellow-400 text-sm font-normal">
                          {warning.count}
                        </span>
                        <span className="text-sm">{warning.state}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button className="inline-flex items-center gap-3 text-blue-600 transition hover:text-blue-700 text-left">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-2xl text-white">
              <Plus className="h-6 w-6" />
            </div>
            <span className="font-semibold text-lg">
              Select your favourite locations to show on this page
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
