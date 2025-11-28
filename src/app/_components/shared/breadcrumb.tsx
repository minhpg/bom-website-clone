import { Home } from "lucide-react";
import Link from "next/link";
import { cn } from "~/utils/cn";

export function Breadcrumb({
  links,
}: {
  links: { label: string; href?: string }[];
}) {
  return (
    <nav className="bg-blue-700">
      <div className="mx-auto flex items-center gap-4 text-white text-sm max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Home className="w-4 h-4 fill-white" />
        </Link>
        <span className="text-white">›</span>
        {links.map((link, index) => (
          <span key={index}>
            {link.href ? (
              <Link
                href={link.href}
                className={cn(
                  "font-bold hover:opacity-80 transition-opacity",
                  index === links.length - 1 ? "font-bold" : "font-normal"
                )}
              >
                {link.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "font-bold",
                  index === links.length - 1 ? "font-bold" : "font-normal"
                )}
              >
                {link.label}
              </span>
            )}
            {index < links.length - 1 && (
              <span className="text-white ml-4">›</span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
