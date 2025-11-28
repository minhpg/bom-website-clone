"use client";

import { AlertTriangle, ChevronDown, Info, Star, Sun } from "lucide-react";
import { useState } from "react";
import { Breadcrumb } from "~/app/_components/shared/breadcrumb";
import { cn } from "~/utils/cn";

export default function Location() {
  const [activeTab, setActiveTab] = useState<"today" | "7days" | "past">(
    "today"
  );
  const [showMore, setShowMore] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div>
      {/* Breadcrumb */}
      <Breadcrumb
        links={[
          { label: "Weather and climate", href: "/weather-and-climate" },
          { label: "Forecasts and observations", href: "/forecasts" },
          { label: "New South Wales", href: "/location/nsw" },
          { label: "Metropolitan", href: "/location/nsw/metropolitan" },
          { label: "Sydney" },
        ]}
      />

      {/* Hero Section with gradient background */}
      <div
        className="relative"
        style={{
          backgroundImage:
            "url('/sunny-day.webp'), linear-gradient(-180deg, rgb(78, 165, 251) 0%, rgb(170, 213, 255) 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          {/* Location Title and Favorite */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-normal text-neutral-900">Sydney</h1>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex items-center gap-2 text-neutral-900 hover:text-neutral-700 transition-colors"
            >
              <Star
                className={cn(
                  "w-5 h-5",
                  isFavorite && "fill-neutral-900 text-neutral-900"
                )}
              />
              <span className="text-sm font-light">Favourite location</span>
            </button>
          </div>

          {/* Warning Banner */}
          <div className="bg-neutral-200 px-4 py-3 mb-2 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 fill-neutral-900 text-neutral-200" />
            <span className="text-neutral-900 text-sm font-normal">
              No warnings for this location
            </span>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 border-b border-neutral-900/10">
            <button
              onClick={() => setActiveTab("today")}
              className={cn(
                "px-4 py-2 text-base font-normal transition-colors border-b-[3px] -mb-px",
                activeTab === "today"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-800 hover:text-neutral-900"
              )}
            >
              Today
            </button>
            <button
              onClick={() => setActiveTab("7days")}
              className={cn(
                "px-4 py-2 text-base font-normal transition-colors border-b-[3px] -mb-px",
                activeTab === "7days"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-800 hover:text-neutral-900"
              )}
            >
              7 days
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={cn(
                "px-4 py-2 text-base font-normal transition-colors border-b-[3px] -mb-px",
                activeTab === "past"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-800 hover:text-neutral-900"
              )}
            >
              Past
            </button>
          </div>

          {/* Weather Content */}
          {activeTab === "today" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mt-8 pb-12">
              {/* Left Side - Temperature and Details */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="space-y-6">
                  {/* Main Temperature */}
                  <div className="space-y-1">
                    <div className="text-4xl font-medium text-neutral-900 leading-none">
                      25.6°
                    </div>
                    <div className="text-lg font-light text-neutral-900">
                      Feels like <span className="font-medium">27.3°</span>
                    </div>
                  </div>

                  {/* Temperature Range */}
                  <div className="flex items-start gap-12 text-neutral-900 pt-2">
                    <div>
                      <div className="text-3xl font-medium leading-none mb-1">
                        29°
                      </div>
                      <div className="text-sm font-light text-neutral-900">
                        Max
                      </div>
                    </div>
                    <div>
                      <div className="text-3xl font-light leading-none mb-1">
                        21°
                      </div>
                      <div className="text-sm font-light text-neutral-900">
                        Overnight min
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-10 h-10 relative  block md:hidden">
                  <Sun className="w-full h-full text-yellow-400" />
                </div>
              </div>

              {/* Right Side - Weather Icon and Condition */}
              <div className="flex flex-col items-start gap-4">
                {/* Sun Icon */}
                <div className="w-10 h-10 relative hidden md:block">
                  <Sun className="w-full h-full text-yellow-400" />
                </div>

                {/* Weather Description */}
                <div className="text-2xl font-medium text-neutral-900">
                  Mostly sunny.
                </div>
                <div className="text-2xl font-medium text-neutral-900">
                  No rain
                </div>
              </div>

              {/* Rain Info and Button */}
              <div className="flex flex-col items-end justify-end h-full ">
                <button className="border-2 border-neutral-900 bg-transparent text-neutral-900 px-6 py-2 text-sm font-medium hover:bg-neutral-900 hover:text-white transition-all w-full lg:w-fit">
                  Rain radar and weather map
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {activeTab === "today" && <Today />}
    </div>
  );
}

function Today() {
  const [showMore, setShowMore] = useState(false);
  return (
    <div>
      {/* Hourly Forecast */}
      <HourlyForecast />

      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-neutral-200">
        <button
          onClick={() => setShowMore(!showMore)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors text-base font-medium"
        >
          <span>{showMore ? "Show less" : "Show more"} about today</span>
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform",
              showMore && "rotate-180"
            )}
          />
        </button>
      </div>

      {showMore && (
        <div className="bg-white border-b border-blue-500">
          <div className="pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="divide-y divide-blue-200">
              {/* Current weather */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 py-8">
                <h2 className="text-lg font-medium text-neutral-900">
                  Current weather
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:col-span-2">
                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="text-blue-600">↙</span>
                    <span className="font-medium">ENE 12 knots</span>
                    <span className="text-neutral-600">Wind</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="font-medium">17 knots</span>
                    <span className="text-neutral-600">Gust</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="font-medium">0.0mm</span>
                    <span className="text-neutral-600">
                      Rain since midnight
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="font-medium">54%</span>
                    <span className="text-neutral-600">Humidity</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="font-medium">17.5°</span>
                    <span className="text-neutral-600">Dew point</span>
                  </div>
                </div>
              </div>

              {/* Rain */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <h2 className="text-lg font-medium text-neutral-900">Rain</h2>
                <p className="text-sm lg:text-base text-neutral-700 md:col-span-2">
                  80% (high) chance of <strong>no rain</strong>
                </p>
              </div>

              {/* Sydney */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <h2 className="text-lg font-medium text-neutral-900">Sydney</h2>
                <div className="space-y-3 md:col-span-2">
                  <p className="text-sm lg:text-base text-neutral-700">
                    Mostly sunny. Winds northeasterly 25 to 35 km/h decreasing
                    to 15 to 25 km/h in the late evening.
                  </p>
                  <div className="flex items-center gap-2 text-sm lg:text-base">
                    <span className="text-yellow-500">⚠️</span>
                    <span className="font-medium">High</span>
                    <span className="text-neutral-600">Fire danger rating</span>
                  </div>
                </div>
              </div>

              {/* Sydney Enclosed Waters */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <h2 className="text-lg font-medium text-neutral-900">
                  Sydney Enclosed Waters
                </h2>
                <div className="space-y-4 md:col-span-2">
                  <div>
                    <h3 className="font-medium text-sm lg:text-base mb-2">
                      Wind
                    </h3>
                    <p className="text-sm lg:text-base text-neutral-700">
                      North to northwesterly below 10 knots tending
                      northeasterly 15 to 20 knots in the middle of the day then
                      becoming northerly about 10 knots in the late evening.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm lg:text-base mb-2 flex items-center gap-1">
                      Seas <Info className="w-4 h-4" />
                    </h3>
                    <p className="text-sm lg:text-base text-neutral-700">
                      Below 0.5 metres.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm lg:text-base mb-2">
                      Weather
                    </h3>
                    <p className="text-sm lg:text-base text-neutral-700">
                      Mostly sunny.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm lg:text-base mb-2">
                      Weather situation
                    </h3>
                    <p className="text-sm lg:text-base text-neutral-700">
                      A high pressure ridge lies over Sydney Local Waters today
                      and remains until a cold front moves up the coast as a
                      southerly change during Saturday. From Sunday to Tuesday
                      several more fronts are troughs are expected to bring
                      southerly surges to the Sydney Local Waters.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tides */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <h2 className="text-lg font-medium text-neutral-900">Tides</h2>
                <div className="md:col-span-2">
                  <p className="text-sm lg:text-base text-neutral-700 mb-4">
                    Sydney (Fort Denison)
                  </p>
                  <div className="grid grid-cols-3 gap-4 text-sm lg:text-base">
                    <div>
                      <span className="font-medium">2:48 am</span>
                    </div>
                    <div>
                      <span className="font-medium">1.25 m</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">High tide</span>
                    </div>

                    <div>
                      <span className="font-medium">8:15 am</span>
                    </div>
                    <div>
                      <span className="font-medium">0.75 m</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">Low tide</span>
                    </div>

                    <div>
                      <span className="font-medium">2:35 pm</span>
                    </div>
                    <div>
                      <span className="font-medium">1.54 m</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">High tide</span>
                    </div>

                    <div>
                      <span className="font-medium">9:30 pm</span>
                    </div>
                    <div>
                      <span className="font-medium">0.50 m</span>
                    </div>
                    <div>
                      <span className="text-neutral-600">Low tide</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sun and UV times */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <h2 className="text-lg font-medium text-neutral-900">
                  Sun and UV times
                </h2>
                <div className="space-y-2 text-sm lg:text-base md:col-span-2">
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400">↑</span>
                    <span className="font-medium">5:38 am</span>
                    <span className="text-neutral-600">Sunrise</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400">↓</span>
                    <span className="font-medium">7:48 pm</span>
                    <span className="text-neutral-600">Sunset</span>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="inline-block w-3 h-3 rounded-full bg-red-600"></span>
                    <span className="font-medium">10 (Very high)</span>
                    <span className="text-neutral-600">Max UV Index</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">8:40 am – 4:40 pm</span>
                    <span className="text-neutral-600">
                      Sun protection recommended
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function HourlyForecast() {
  const [activeTab, setActiveTab] = useState<
    "temperature" | "wind" | "humidity" | "all"
  >("temperature");

  // Sample hourly data
  const hourlyData = [
    { time: "4 pm", temp: "23°", feelsLike: "22°", rain: "0mm", icon: "sun" },
    { time: "5 pm", temp: "25°", feelsLike: "22°", rain: "0mm", icon: "sun" },
    { time: "6 pm", temp: "24°", feelsLike: "21°", rain: "0mm", icon: "sun" },
    {
      time: "7 pm",
      temp: "23°",
      feelsLike: "19°",
      rain: "0mm",
      icon: "partly-cloudy",
    },
    {
      time: "8 pm",
      temp: "22°",
      feelsLike: "19°",
      rain: "0mm",
      icon: "partly-cloudy",
    },
    {
      time: "9 pm",
      temp: "22°",
      feelsLike: "19°",
      rain: "0mm",
      icon: "partly-cloudy",
    },
    {
      time: "10 pm",
      temp: "21°",
      feelsLike: "20°",
      rain: "0mm",
      icon: "partly-cloudy",
    },
    {
      time: "11 pm",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "partly-cloudy",
    },
  ];

  const tomorrowData = [
    {
      time: "12 am",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "partly-cloudy",
      tomorrow: true,
    },
    {
      time: "1 am",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "cloudy",
      tomorrow: true,
    },
    {
      time: "2 am",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "cloudy",
      tomorrow: true,
    },
    {
      time: "3 am",
      temp: "21°",
      feelsLike: "20°",
      rain: "0mm",
      icon: "cloudy",
      tomorrow: true,
    },
    {
      time: "4 am",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "cloudy",
      tomorrow: true,
    },
    {
      time: "5 am",
      temp: "21°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "cloudy",
      tomorrow: true,
    },
    {
      time: "6 am",
      temp: "21°",
      feelsLike: "20°",
      rain: "0mm",
      icon: "partly-cloudy",
      tomorrow: true,
    },
    {
      time: "7 am",
      temp: "22°",
      feelsLike: "21°",
      rain: "0mm",
      icon: "partly-cloudy",
      tomorrow: true,
    },
    {
      time: "8 am",
      temp: "24°",
      feelsLike: "22°",
      rain: "0mm",
      icon: "partly-cloudy",
      tomorrow: true,
    },
    {
      time: "9 am",
      temp: "27°",
      feelsLike: "24°",
      rain: "0mm",
      icon: "partly-cloudy",
      tomorrow: true,
    },
    {
      time: "10 am",
      temp: "29°",
      feelsLike: "25°",
      rain: "0mm",
      icon: "sun",
      tomorrow: true,
    },
    {
      time: "11 am",
      temp: "31°",
      feelsLike: "26°",
      rain: "0mm",
      icon: "sun",
      tomorrow: true,
    },
  ];

  const allData = [...hourlyData, ...tomorrowData];

  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case "sun":
        return (
          <div className="w-10 h-10 mx-auto">
            <Sun className="w-full h-full text-yellow-400" />
          </div>
        );
      case "partly-cloudy":
        return (
          <div className="w-10 h-10 mx-auto relative">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="40" cy="35" r="15" fill="#FDB813" />
              <ellipse cx="60" cy="60" rx="25" ry="20" fill="#9CA3AF" />
            </svg>
          </div>
        );
      case "cloudy":
        return (
          <div className="w-10 h-10 mx-auto">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="50" cy="50" rx="35" ry="25" fill="#9CA3AF" />
            </svg>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-normal text-neutral-900">
            Hourly forecast
          </h2>
          <button className="text-blue-600 hover:underline text-sm font-normal">
            Text only table
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setActiveTab("temperature")}
            className={cn(
              "px-4 py-2 text-sm font-normal transition-colors border",
              activeTab === "temperature"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-neutral-900 border-neutral-400 hover:bg-neutral-50"
            )}
          >
            Temperature and rain
          </button>
          <button
            onClick={() => setActiveTab("wind")}
            className={cn(
              "px-4 py-2 text-sm font-normal transition-colors border",
              activeTab === "wind"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-neutral-900 border-neutral-400 hover:bg-neutral-50"
            )}
          >
            Wind
          </button>
          <button
            onClick={() => setActiveTab("humidity")}
            className={cn(
              "px-4 py-2 text-sm font-normal transition-colors border",
              activeTab === "humidity"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-neutral-900 border-neutral-400 hover:bg-neutral-50"
            )}
          >
            Humidity, UV and cloud
          </button>
          <button
            onClick={() => setActiveTab("all")}
            className={cn(
              "px-4 py-2 text-sm font-normal transition-colors border",
              activeTab === "all"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-neutral-900 border-neutral-400 hover:bg-neutral-50"
            )}
          >
            Show all
          </button>
        </div>

        {/* Hourly Table */}
        {activeTab === "temperature" && (
          <div className="relative">
            <div className="overflow-x-auto">
              <div className="inline-flex min-w-full">
                {/* Today's hours */}
                <div className="flex border-r-2 border-neutral-900">
                  {hourlyData.map((hour, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center px-4 py-3 border-r border-neutral-200 min-w-[80px]"
                    >
                      <div className="text-sm font-medium text-neutral-900 mb-2">
                        {hour.time}
                      </div>
                      <div className="mb-2">{getWeatherIcon(hour.icon)}</div>
                      <div className="text-xl font-medium text-neutral-900 mb-1">
                        {hour.temp}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tomorrow section */}
                <div className="flex">
                  {/* Tomorrow label column */}
                  <div className="flex flex-col justify-start px-4 py-3 bg-neutral-50 min-w-[100px]">
                    <div className="text-sm font-medium text-neutral-900">
                      Tomorrow
                    </div>
                  </div>

                  {/* Tomorrow's hours */}
                  {tomorrowData.map((hour, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center px-4 py-3 border-r border-neutral-200 min-w-[80px]"
                    >
                      <div className="text-sm font-medium text-neutral-900 mb-2">
                        {hour.time}
                      </div>
                      <div className="mb-2">{getWeatherIcon(hour.icon)}</div>
                      <div className="text-xl font-medium text-neutral-900 mb-1">
                        {hour.temp}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feels Like Row */}
              <div className="border-t border-neutral-200 bg-neutral-50">
                <div className="inline-flex min-w-full">
                  <div className="flex border-r-2 border-neutral-900">
                    {hourlyData.map((hour, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center px-4 py-2 border-r border-neutral-200 min-w-[80px]"
                      >
                        {index === 0 && (
                          <div className="text-xs text-neutral-600 mb-1">
                            Feels like
                          </div>
                        )}
                        <div className="text-sm text-neutral-700">
                          {hour.feelsLike}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex">
                    <div className="min-w-[100px]"></div>
                    {tomorrowData.map((hour, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center px-4 py-2 border-r border-neutral-200 min-w-[80px]"
                      >
                        <div className="text-sm text-neutral-700">
                          {hour.feelsLike}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rain Row */}
              <div className="border-t border-neutral-200">
                <div className="px-4 py-2 text-sm text-neutral-700">
                  Rain 50% (medium) chance of at least
                </div>
                <div className="inline-flex min-w-full">
                  <div className="flex border-r-2 border-neutral-900">
                    {hourlyData.map((hour, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center px-4 py-2 border-r border-neutral-200 min-w-[80px]"
                      >
                        <div className="text-sm text-neutral-700">
                          {hour.rain}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex">
                    <div className="min-w-[100px] border-r border-neutral-200"></div>
                    {tomorrowData.map((hour, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center px-4 py-2 border-r border-neutral-200 min-w-[80px]"
                      >
                        <div className="text-sm text-neutral-700">
                          {hour.rain}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7 day forecast link */}
        <div className="mt-6 flex justify-end">
          <button className="flex items-center gap-2 text-blue-600 hover:underline text-base font-medium">
            <span>7 day forecast</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
