import type { Site } from "@/data/sites";

/* A game made by us, shown with its cover picture */
export default function ParpaGameCard({ game, small = false }: { game: Site; small?: boolean }) {
  return (
    <a
      href={game.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:border-yellow-400 focus-visible:border-yellow-400 focus-visible:outline-none transition-colors duration-200"
    >
      <span className="block aspect-video overflow-hidden bg-gray-950">
        {game.image && <img src={game.image} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      </span>
      <span className={`block ${small ? "px-3 py-2" : "p-4"}`}>
        <span className={`block font-bold text-white group-hover:text-yellow-300 transition-colors ${small ? "text-sm truncate" : "text-lg"}`}>{game.name}</span>
        {!small && <span className="block text-sm text-gray-300 mt-1">{game.description}</span>}
      </span>
    </a>
  );
}
