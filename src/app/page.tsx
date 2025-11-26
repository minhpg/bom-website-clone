import { HydrateClient } from "~/trpc/server";
import { FeaturedNews } from "./_components/home/featured-news";
import { Hero } from "./_components/home/hero";
import { WebsiteInfo } from "./_components/home/website-info";

export default async function Home() {
  return (
    <HydrateClient>
      <Hero />
      <FeaturedNews />
      <WebsiteInfo />
    </HydrateClient>
  );
}
