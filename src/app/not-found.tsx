import Link from "next/link";
import { Breadcrumb } from "./_components/shared/breadcrumb";

export default function NotFound() {
  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb links={[{ label: "Page not found" }]} />

      {/* Main Content */}
      <div className="container mx-auto px-4 pt-4 pb-12 md:pt-8 md:pb-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-2 leading-none md:mb-6 inline-block py-2 text-3xl md:text-6xl font-medium text-black">
            Page not found
          </h1>

          <h2 className="mb-4 md:mb-8 text-lg md:text-xl font-medium text-black">
            Sorry, we can't find that address.
          </h2>

          <p className="text-base md:text-lg text-neutral-600">
            The page may not exist or is no longer available. Check the address
            and try again, or visit our homepage:{" "}
            <Link
              href="/"
              className="font-normal text-blue-600 hover:text-white hover:bg-blue-600 transition-all border-b border-blue-600"
            >
              Bureau of Meteorology homepage
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
