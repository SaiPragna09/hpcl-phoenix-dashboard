
const units = [
  {
    unit: "CDU",
    metric1: "Feed Rate",
    value1: "230 TPH",
    metric2: "Utilization",
    value2: "96%",
    status: "Running",
  },
  {
    unit: "FCCU",
    metric1: "Conversion",
    value1: "82%",
    metric2: "LPG Yield",
    value2: "16%",
    status: "Running",
  },
  {
    unit: "DHDT",
    metric1: "Sulfur",
    value1: "7 ppm",
    metric2: "Hydrogen",
    value2: "95%",
    status: "Running",
  },
];

function UnitOverviewGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {units.map((unit) => (

        <div
          key={unit.unit}
          className="
          bg-gradient-to-br
          from-emerald-900
          to-slate-800
          border border-emerald-800
          rounded-3xl
          p-7
          shadow-2xl
          hover:scale-[1.02]
          transition-all duration-300"
        >

          {/* Unit Name */}
          <h2 className="text-3xl font-bold text-emerald-100 mb-8">
            {unit.unit}
          </h2>

          {/* Metrics */}
          <div className="space-y-5">

            <div className="flex justify-between">

              <span className="text-slate-300">
                {unit.metric1}
              </span>

              <span className="text-white font-semibold">
                {unit.value1}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-300">
                {unit.metric2}
              </span>

              <span className="text-white font-semibold">
                {unit.value2}
              </span>

            </div>

            <div className="pt-4">

              <span
                className="
                bg-emerald-500/20
                text-emerald-300
                px-4
                py-2
                rounded-full
                text-sm
                font-semibold"
              >
                ● {unit.status}
              </span>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default UnitOverviewGrid;
