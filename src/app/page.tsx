import { SearchBar } from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Chainscope</h1>
      <p className="text-gray-600 mb-8">Multi-chain blockchain explorer</p>
      <SearchBar />
    </main>
  );
}