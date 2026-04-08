import Hero from "@/component/Hero";
import Work from "@/component/Work";

export default function Home() {
  return (
     <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <main className="w-full">
        <Hero />
        <Work />
      </main>
    </div>
  );
}
