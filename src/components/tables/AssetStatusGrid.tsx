const assets = [
  { id: "P101", status: "Running" },
  { id: "P102", status: "Maintenance" },
  { id: "C202", status: "Running" },
  { id: "T501", status: "Stopped" },
  { id: "HX304", status: "Running" },
  { id: "B110", status: "Running" },
];

function getStatusColor(status: string) {
  switch (status) {
    case "Running":
      return "bg-emerald-500";

    case "Maintenance":
      return "bg-amber-500";

    default:
      return "bg-red-500";
  }
}

function AssetStatusGrid() {
  return (
    <div className="bg-[#353C48] border border-slate-600 rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6">
        Asset Status Grid
      </h2>

      <div className="grid md:grid-cols-3 gap-5">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="bg-black/20 rounded-2xl p-5"
          >
            <h3 className="text-xl font-bold text-white mb-3">
              {asset.id}
            </h3>

            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${getStatusColor(
                  asset.status
                )}`}
              />

              <span className="text-slate-300">
                {asset.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AssetStatusGrid;