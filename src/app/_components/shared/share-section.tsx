import { Facebook, Linkedin, Mail, Twitter } from "lucide-react";
import { cn } from "~/utils/cn";

export function ShareSection({ className }: { className?: string }) {
  return (
    <div className={cn(className)}>
      <div className="flex gap-4 items-center justify-start">
        <h3 className="text-lg font-medium text-neutral-900">
          Share this page
        </h3>
        <button
          className="flex h-10 w-10 items-center justify-center bg-neutral-100 text-black transition-all hover:bg-black hover:text-white rounded-full group"
          aria-label="Share on Twitter"
        >
          <Twitter className="h-5 w-5 fill-black group-hover:fill-white transition-all" />
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center bg-neutral-100 text-black transition-all hover:bg-black hover:text-white rounded-full group"
          aria-label="Share on Facebook"
        >
          <Facebook className="h-5 w-5 fill-black group-hover:fill-white transition-all" />
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center bg-neutral-100 text-black transition-all hover:bg-black hover:text-white rounded-full group"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="h-5 w-5 fill-black group-hover:fill-white transition-all" />
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center bg-neutral-100 text-black transition-all hover:bg-black hover:text-white rounded-full group"
          aria-label="Share via Email"
        >
          <Mail className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
