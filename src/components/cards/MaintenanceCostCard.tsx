function MaintenanceCostCard() {
  return (
    <div
      className="
      bg-gradient-to-br
      from-[#204036]
      to-[#1E293B]
      border border-emerald-900/40
      rounded-3xl
      p-8
      shadow-2xl
      "
    >
      <h2 className="text-xl text-slate-300 mb-4">
        Maintenance Cost
      </h2>

      <h1 className="text-5xl font-bold text-emerald-400">
        ₹2.4 Cr
      </h1>

      <p className="text-emerald-300 mt-3">
        +12% vs Last Month
      </p>

      <div className="grid grid-cols-2 gap-6 mt-8">

        <div
          className="
          bg-black/10
          rounded-2xl
          p-4
          "
        >
          <p className="text-slate-400 text-sm">
            Cost Per Asset
          </p>

          <h3 className="text-xl font-bold text-white mt-1">
            ₹1.6 L
          </h3>
        </div>

        <div
          className="
          bg-black/10
          rounded-2xl
          p-4
          "
        >
          <p className="text-slate-400 text-sm">
            Maintenance Efficiency
          </p>

          <h3 className="text-xl font-bold text-white mt-1">
            96.2%
          </h3>
        </div>

      </div>
    </div>
  );
}

export default MaintenanceCostCard;