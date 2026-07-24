import { CloudSun } from "lucide-react";

const WeatherCard = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500 to-blue-600 p-6">

      <CloudSun className="mb-5 h-12 w-12 text-white" />

      <h2 className="text-3xl font-bold text-white">
        27°C
      </h2>

      <p className="mt-2 text-cyan-100">
        Perfect weather for travelling
      </p>

      <div className="mt-8 flex justify-between text-white">

        <div>
          <p className="text-sm opacity-80">Humidity</p>
          <h3 className="font-bold">62%</h3>
        </div>

        <div>
          <p className="text-sm opacity-80">Wind</p>
          <h3 className="font-bold">9 km/h</h3>
        </div>

      </div>

    </div>
  );
};

export default WeatherCard;