import { cn } from "~/utils/cn";

export function FeedbackSection({ className }: { className?: string }) {
  return (
    <div className={cn(" bg-neutral-100 p-8", className)}>
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h3 className="text-lg md:text-xl font-medium text-neutral-900">
          Was this page useful?
        </h3>
        <div className="flex gap-4">
          <button className="border-2 border-blue-600 bg-transparent px-8 py-2 text-base font-semibold text-blue-600 transition hover:bg-black hover:text-white hover:border-black">
            Yes
          </button>
          <button className="border-2 border-blue-600 bg-transparent px-8 py-2 text-base font-semibold text-blue-600 transition hover:bg-black hover:text-white hover:border-black">
            No
          </button>
        </div>
      </div>
    </div>
  );
}
