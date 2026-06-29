
// import React from "react";
import { Wrench } from "lucide-react";

const MaintenanceCountdownCard = () => {
  const shutdownDate = new Date("2026-06-28");
  const today = new Date();

  const daysLeft = Math.ceil(
    (shutdownDate.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  let color = "text-emerald-400";

  if (daysLeft <= 15) color = "text-amber-400";

  if (daysLeft <= 5) color = "text-red-400";

  return (
    <div
      className="
      bg-gradient-to-br
      from-[#13275E]
      to-[#0F1E4A]
      border border-blue-800/40
      rounded-3xl
      p-6
      shadow-2xl
      transition-all duration-300
      hover:border-cyan-500/30"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="bg-cyan-500/10 p-3 rounded-2xl">

          <Wrench
            size={20}
            className="text-cyan-400"
          />

        </div>

        <div>

          <p className="text-slate-400 text-sm">
            Maintenance
          </p>

          <h2 className="text-white font-semibold text-lg">
            Next Shutdown
          </h2>

        </div>

      </div>

      {/* Unit */}
      <h3 className="text-3xl font-bold text-white mb-4">
        CDU
      </h3>

      {/* Countdown */}
      <p className={`text-2xl font-bold ${color}`}>
        {daysLeft} Days Left
      </p>

      {/* Date */}
      <div className="mt-4 pt-4 border-t border-blue-900/40">

        <p className="text-slate-400 text-sm">
          Planned Date
        </p>

        <p className="text-slate-200 mt-1">
          28 Jun 2026
        </p>

      </div>

    </div>
  );
};

export default MaintenanceCountdownCard;
