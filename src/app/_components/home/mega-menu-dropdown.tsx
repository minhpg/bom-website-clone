"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

export interface MenuContentSection {
  section1: {
    title: React.ReactNode;
    components?: React.ReactNode;
    links: {
      label: string;
      href: string;
    }[];
  };
  section2: {
    title: React.ReactNode;
    description: string;
    links: {
      label: string;
      href: string;
    }[];
  };
  section3: {
    links: {
      title: string;
      description: string;
      href: string;
    }[];
  };
}

export function MegaMenuDropdown({ content }: { content: MenuContentSection }) {
  return (
    <motion.div
      key="mega-menu-dropdown"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="absolute left-0 right-0 w-full top-16 z-40 border-t border-b border-neutral-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-4 gap-y-8">
          <div className="col-span-2 grid grid-cols-2 gap-x-8 gap-y-12 p-4">
            <h2 className="text-2xl font-normal text-neutral-900 leading-tight col-span-2">
              {content.section1.title}
            </h2>

            {content.section1.components && (
              <div className="col-span-1">{content.section1.components}</div>
            )}

            <div className="space-y-2.5">
              {content.section1.links.map((link, linkIndex) => (
                <Link
                  key={linkIndex}
                  href={link.href}
                  className="flex items-center gap-2 text-blue-600 hover:text-black transition-colors group"
                >
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  <span className="text-sm font-medium leading-snug">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-1 p-4">
            <Link
              href="/weather"
              className="text-lg font-normal text-blue-600 hover:text-black transition-colors group leading-tight"
            >
              {content.section2.title}
            </Link>
            <p className="text-sm text-neutral-600 leading-snug font-normal mt-2">
              {content.section2.description}
            </p>
            <div className="space-y-2.5 mt-4">
              {content.section2.links.map((link, linkIndex) => (
                <Link
                  key={linkIndex}
                  href={link.href}
                  className="flex items-center gap-2 text-blue-600 hover:text-black transition-colors group"
                >
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  <span className="text-sm font-medium leading-snug">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-1 p-4">
            <div className="divide-y divide-neutral-200">
              {content.section3.links.map((link) => (
                <div key={link.href} className="py-6 first:pt-0 last:pb-0">
                  <Link
                    href={link.href}
                    className="text-base font-normal text-blue-600 hover:text-black transition-colors group leading-tight"
                  >
                    {link.title}
                  </Link>
                  <p className="text-sm text-neutral-600 leading-snug font-normal mt-2">
                    {link.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
