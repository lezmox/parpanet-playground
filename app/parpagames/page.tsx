import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import ParpaGameCard from "@/components/ParpaGameCard";
import { parpaGames } from "@/data/sites";

export const metadata: Metadata = {
  title: "ParpaGames",
  description: "Parpapelit",
};

export default function ParpaGames() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-900 text-white font-sans">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-bold">ParpaGames</h1>
          <p className="text-gray-300 mt-2 mb-8">Parpapelit</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {parpaGames.map((game) => (
              <li key={game.url}>
                <ParpaGameCard game={game} />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
