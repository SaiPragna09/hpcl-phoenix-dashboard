import {
  Factory,
  Gauge,
  Clock3,
  Zap,
} from "lucide-react";

function ProductionSummaryCard() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      "
    >
      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Daily Production Summary
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Key metrics for today
        </p>

      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

        <div>

          <Factory
            size={28}
            className="text-cyan-400 mb-4"
          />

          <p className="text-gray-400">
            Crude Processed
          </p>

          <h1 className="text-3xl font-bold text-white mt-2">
            1.45 M Tons
          </h1>

        </div>

        <div>

          <Gauge
            size={28}
            className="text-orange-400 mb-4"
          />

          <p className="text-gray-400">
            Product Yield
          </p>

          <h1 className="text-3xl font-bold text-white mt-2">
            91.4%
          </h1>

        </div>

        <div>

          <Clock3
            size={28}
            className="text-violet-400 mb-4"
          />

          <p className="text-gray-400">
            Operating Hours
          </p>

          <h1 className="text-3xl font-bold text-white mt-2">
            24 hrs
          </h1>

        </div>

        <div>

          <Zap
            size={28}
            className="text-emerald-400 mb-4"
          />

          <p className="text-gray-400">
            Energy Used
          </p>

          <h1 className="text-3xl font-bold text-white mt-2">
            24 MW
          </h1>

        </div>

      </div>
    </div>
  );
}

export default ProductionSummaryCard;