"use client";

import {
  AlertTriangle,
  ChevronDown,
  LocateFixed,
  Menu,
  Search,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSearchModal } from "~/app/_context/search-modal-context";
import { cn } from "~/utils/cn";
import {
  MegaMenuDropdown,
  type MenuContentSection,
} from "./mega-menu-dropdown";

export enum MenuItemValues {
  WEATHER_AND_CLIMATE = "weather-and-climate",
  GOVERNMENT_AND_INDUSTRY = "government-and-industry",
  RESOURCES = "resources",
}

const MENU_ITEMS = [
  {
    title: "Weather and climate",
    value: MenuItemValues.WEATHER_AND_CLIMATE,
  },
  {
    title: "Government and industry",
    value: MenuItemValues.GOVERNMENT_AND_INDUSTRY,
  },
  {
    title: "Resources",
    value: MenuItemValues.RESOURCES,
  },
] as const;

type MenuItemValue = (typeof MENU_ITEMS)[number]["value"];

export default function Header() {
  const { setSearchOpen } = useSearchModal();
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<MenuItemValue | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDropdown = (menu: MenuItemValue) => {
    setActiveDropdown((prev) => {
      if (prev === menu) {
        return null;
      }

      return menu;
    });
    // Close mobile menu when opening desktop dropdown
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () =>
      window.removeEventListener("keydown", (e) => {
        window.removeEventListener("keydown", handleKeyDown);
      });
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const MENU_CONTENT: {
    [key: string]: MenuContentSection;
  } = {
    [MenuItemValues.WEATHER_AND_CLIMATE]: {
      section1: {
        title: (
          <span className="text-2xl font-normal">
            <Link
              href="/weather-and-climate"
              className="text-2xl font-normal text-blue-600 hover:text-black transition-colors group underline"
            >
              {" "}
              Weather and climate
            </Link>{" "}
            - for a specific location or place that is important to you
          </span>
        ),
        components: (
          <div className="space-y-2.5">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 hover:bg-black transition-all w-full text-base font-medium">
              <LocateFixed className="h-4 w-4" />{" "}
              <span>Use my current location</span>
            </button>
            <button className="flex items-center gap-2 bg-transparent hover:text-white text-blue-600 px-4 py-2.5 hover:bg-black transition-all w-fit text-base font-medium">
              <Search className="h-4 w-4" /> <span>Search for a location</span>
            </button>
          </div>
        ),
        links: [
          {
            label: "Warnings and alerts",
            href: "/warnings",
          },
          {
            label: "Forecasts and observations",
            href: "/forecasts",
          },
          {
            label: "Rain radar and weather maps",
            href: "/rain-radar",
          },
          {
            label: "Water data and forecasts",
            href: "/water",
          },
        ],
      },
      section2: {
        description:
          "Forecasts and past weather for oceans, rivers and lakes, heatwaves, tropical cyclones, aviation, space, alpine areas and more",
        title: "Specialised forecasts and observations",
        links: [
          {
            label: "Use my current location",
            href: "/location/current",
          },
          {
            label: "Search for a location",
            href: "/location/search",
          },
        ],
      },
      section3: {
        links: [
          {
            title: "Long-range weather",
            href: "/climate/long-range-forecasts",
            description:
              "Find long-range weather and climate forecasts for temperature, rainfall and more",
          },
          {
            title: "Past weather and climate",
            href: "/climate/past-weather",
            description:
              "Find maps, graphs, reports and data on past Australian weather and climate",
          },
        ],
      },
    },
    [MenuItemValues.GOVERNMENT_AND_INDUSTRY]: {
      section1: {
        title: (
          <span className="text-2xl font-normal">
            Helping{" "}
            <Link
              href="/government-and-industry"
              className="text-2xl font-normal text-blue-600 hover:text-black transition-colors group underline"
            >
              government and industry
            </Link>{" "}
            make informed decisions, when it matters most
          </span>
        ),
        components: (
          <div className="space-y-2.5">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 hover:bg-black transition-all w-fit text-base font-medium">
              <span>All industry sectors</span>
            </button>
          </div>
        ),
        links: [
          {
            label: "Agriculture sector",
            href: "/industry/agriculture",
          },
          {
            label: "Aviation sector",
            href: "/industry/aviation",
          },
          {
            label: "Energy and resources sector",
            href: "/industry/energy-resources",
          },
          {
            label: "Space sector",
            href: "/industry/space",
          },
          {
            label: "Transport sector",
            href: "/industry/transport",
          },
        ],
      },
      section2: {
        description:
          "Find out how we support defence, emergency, water and international development sectors",
        title: "Government sectors",
        links: [
          {
            label: "Emergency management",
            href: "/government/emergency",
          },
          {
            label: "National security",
            href: "/government/security",
          },
          {
            label: "Indo-Pacific development",
            href: "/government/indo-pacific",
          },
          {
            label: "Water sector",
            href: "/government/water",
          },
        ],
      },
      section3: {
        links: [
          {
            title: "Partnering with us",
            href: "/partnerships",
            description:
              "Partner with us to manage the impact of weather, climate and water for your industry or community",
          },
          {
            title: "Research and development",
            href: "/research",
            description:
              "Find out how we're advancing the science behind forecasts, warnings and services",
          },
        ],
      },
    },
    [MenuItemValues.RESOURCES]: {
      section1: {
        title: (
          <span className="text-2xl font-normal">
            <Link
              href="/resources"
              className="text-2xl font-normal text-blue-600 hover:text-black transition-colors group underline"
            >
              Resources
            </Link>{" "}
            and topic knowledge centres — your central place to learn about
            climate, fire weather, severe weather, UV, tsunamis and tropical
            cyclones
          </span>
        ),
        components: (
          <div className="space-y-2.5">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 hover:bg-black transition-all w-fit text-base font-medium">
              <span>About the Bureau</span>
            </button>
          </div>
        ),
        links: [
          {
            label: "Indigenous weather knowledge",
            href: "/resources/indigenous",
          },
          {
            label: "Water information requirements",
            href: "/resources/water-info",
          },
          {
            label: "Know your weather. Know your risk.",
            href: "/resources/know-your-risk",
          },
        ],
      },
      section2: {
        description:
          "Learn about weather, climate, oceans and water, and explore our educational resources",
        title: "Learn and explore",
        links: [
          {
            label: "Climate knowledge centre",
            href: "/learn/climate",
          },
          {
            label: "Severe weather knowledge centre",
            href: "/learn/severe-weather",
          },
          {
            label: "Fire weather knowledge centre",
            href: "/learn/fire-weather",
          },
          {
            label: "Flood knowledge centre",
            href: "/learn/flood",
          },
          {
            label: "Drought knowledge centre",
            href: "/learn/drought",
          },
        ],
      },
      section3: {
        links: [
          {
            title: "Observation network",
            href: "/observation-network",
            description:
              "Find a weather station, understand recent weather data and learn how we're improving our network",
          },
          {
            title: "Data services",
            href: "/data-services",
            description: "Find out how to access our data services",
          },
        ],
      },
    },
  };

  const menuContent = MENU_CONTENT[activeDropdown || "weather"];

  return (
    <header className="relative bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="text-xl font-semibold text-black tracking-tight text-nowrap"
          >
            The Bureau <span className="hidden md:inline">of Meteorology</span>
          </Link>
        </div>
        <div className="items-center gap-6 hidden xl:flex">
          {MENU_ITEMS.map((item) => (
            <MenuItem
              key={item.value}
              title={item.title}
              onClick={() => toggleDropdown(item.value)}
              active={activeDropdown === item.value}
            />
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            className="text-neutral-700 rounded-full h-8 w-8 flex items-center justify-center hover:bg-neutral-100 transition-all"
            aria-label="Warnings"
          >
            <AlertTriangle className="h-6 w-6 fill-yellow-300" />
          </button>
          <button
            type="button"
            className="text-neutral-700  rounded-full h-8 w-8 flex items-center justify-center hover:bg-neutral-100 transition-all"
            aria-label="Favorites"
          >
            <Star className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="text-neutral-700  rounded-full h-8 w-8 flex items-center justify-center hover:bg-neutral-100 transition-all"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="h-6 w-6" />
          </button>
          <button
            type="button"
            className={cn(
              "text-neutral-700 rounded-full h-8 w-8 flex items-center justify-center hover:bg-neutral-100 transition-all xl:hidden",
              mobileMenuOpen && "bg-neutral-200"
            )}
            aria-label="Menu"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              // Close any active dropdown when opening mobile menu
              if (!mobileMenuOpen) {
                setActiveDropdown(null);
              }
            }}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Backdrop when dropdown is open */}
      {activeDropdown && (
        <div
          className="fixed inset-0 top-16 z-40"
          onClick={() => setActiveDropdown(null)}
        />
      )}
      <AnimatePresence>
        {activeDropdown && menuContent && (
          <MegaMenuDropdown key={activeDropdown} content={menuContent} />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        menuContent={MENU_CONTENT}
      />
    </header>
  );
}

function MenuItem({
  title,
  onClick,
  active,
}: {
  title: string;
  onClick: () => void;
  active: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-1 text-lg font-normal transition-colors hover:text-blue-600 h-16 border-b-4 border-transparent hover:border-blue-600 pt-1.5 px-1",
        active ? "text-blue-600 border-blue-600" : "text-neutral-900"
      )}
    >
      {title}
      <ChevronDown
        className={cn(
          "h-4 w-4 transition-transform",
          active ? "rotate-180" : ""
        )}
      />
    </button>
  );
}

function MobileMenu({
  isOpen,
  onClose,
  menuContent,
}: {
  isOpen: boolean;
  onClose: () => void;
  menuContent: { [key: string]: MenuContentSection };
}) {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "weather"
  );

  const toggleSection = (section: string) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Generate mobile menu items from MENU_ITEMS and menuContent
  const mobileMenuSections = MENU_ITEMS.map((item) => {
    const content = menuContent[item.value];
    if (!content) return null;

    // Collect all links from all sections
    const allLinks: Array<{ label: string; href: string }> = [];

    // Add section1 links
    if (content.section1?.links) {
      allLinks.push(...content.section1.links);
    }

    // Add section2 links
    if (content.section2?.links) {
      allLinks.push(...content.section2.links);
    }

    // Add section3 links (these have title and description)
    if (content.section3?.links) {
      allLinks.push(
        ...content.section3.links.map((link) => ({
          label: link.title,
          href: link.href,
        }))
      );
    }

    return {
      title: item.title,
      value: item.value,
      links: allLinks,
    };
  }).filter(Boolean);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 top-16 bg-black/50 z-50 xl:hidden"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <div className="fixed top-16 left-0 right-0 bottom-0 bg-white z-50 overflow-y-auto border-t border-neutral-200 xl:hidden">
            <div className="relative min-h-[calc(100vh-65px)] flex flex-col">
              {/* Menu Content */}
              <div className="flex flex-col flex-1">
                {mobileMenuSections.map((section) => {
                  if (!section) return null;

                  return (
                    <MobileMenuSection
                      key={section.value}
                      title={section.title}
                      isExpanded={expandedSection === section.value}
                      onToggle={() => toggleSection(section.value)}
                    >
                      {/* Special button for weather section */}
                      {section.value === "weather-and-climate" && (
                        <div className="p-2">
                          <button
                            type="button"
                            className="flex items-center gap-2 px-4 py-3 text-white bg-blue-600 hover:bg-blue-700 transition-colors w-full justify-center"
                          >
                            <LocateFixed className="h-5 w-5" />
                            <span className="text-xs font-medium">
                              Use my current location
                            </span>
                          </button>
                        </div>
                      )}

                      <div className="divide-y divide-blue-500">
                        {/* Render all links */}
                        {section.links.map((link, index) => (
                          <MobileMenuLink
                            key={`${link.href}-${index}`}
                            href={link.href}
                          >
                            {link.label}
                          </MobileMenuLink>
                        ))}
                      </div>
                    </MobileMenuSection>
                  );
                })}
              </div>

              {/* Footer Section */}
              <div className="sticky bottom-0 bg-[#0f1e3d] text-white p-4">
                <Link href="#" className="block py-3 text-sm hover:underline">
                  About the Bureau
                </Link>
                <Link href="#" className="block py-3 text-sm hover:underline">
                  Contact
                </Link>
                <Link href="#" className="block py-3 text-sm hover:underline">
                  News and media
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileMenuSection({
  title,
  isExpanded,
  onToggle,
  children,
}: {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-neutral-200">
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex items-center justify-between w-full px-4 py-4 text-left hover:bg-neutral-50 transition-colors border-l-4 border-transparent hover:border-blue-600",
          isExpanded ? "border-blue-600" : ""
        )}
      >
        <span className="font-medium text-base">{title}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 transition-transform",
            isExpanded ? "rotate-180" : ""
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenuLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block px-4 py-3 text-white text-sm hover:bg-blue-700 transition-colors bg-blue-600"
    >
      {children}
    </Link>
  );
}
