import { Compass } from "lucide-react";

const Logo = () => {
  return (
    <a
      href="/"
      className="flex items-center gap-2 select-none"
      aria-label="TripMind AI Home"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg">
        <Compass className="h-5 w-5" />
      </div>

      <div className="leading-tight">
        <h1 className="text-lg font-bold tracking-tight text-white">
          TripMind AI
        </h1>

        <p className="text-xs text-gray-400">
          Plan Smarter. Travel Together.
        </p>
      </div>
    </a>
  );
};

export default Logo;