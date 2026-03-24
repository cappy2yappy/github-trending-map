import TrendingMap from './components/TrendingMap';

export default function Home() {
  return (
    <main className="relative w-full h-screen">
      <div className="absolute top-0 left-0 right-0 z-[1001] bg-gradient-to-b from-gray-900 to-transparent p-6 pointer-events-none">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 pointer-events-auto">
            GitHub Trending Map 🗺️
          </h1>
          <p className="text-gray-300 text-sm md:text-base pointer-events-auto">
            Visualize trending GitHub repositories by contributor location
          </p>
        </div>
      </div>

      <TrendingMap />

      <div className="absolute bottom-0 left-0 right-0 z-[1001] bg-gradient-to-t from-gray-900 to-transparent p-4 text-center pointer-events-none">
        <p className="text-gray-400 text-sm pointer-events-auto">
          Built by{' '}
          <a
            href="https://laibyrinth.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Laibyrinth
          </a>
          {' '}• Data from GitHub API
        </p>
      </div>
    </main>
  );
}
