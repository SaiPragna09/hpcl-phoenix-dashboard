
// import React from "react";
import { Target } from "lucide-react";

const TargetTrackerCard = () => {
  const target = 850;
  const actual = 802;

  const achievement = ((actual / target) * 100).toFixed(1);

  return (
    <div
      className="
      bg-gradient-to-br
      from-emerald-950
      to-slate-900
      border
      border-emerald-900/50
      rounded-3xl
      p-6
      shadow-2xl
      hover:shadow-emerald-900/20
      transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="bg-emerald-500/10 p-3 rounded-2xl">

          <Target
            size={20}
            className="text-emerald-400"
          />

        </div>

        <h2 className="text-lg font-semibold text-white">
          Production Target
        </h2>

      </div>

      {/* Values */}
      <div className="space-y-4">

        <div className="flex justify-between">
          <span className="text-slate-400">
            Target
          </span>

          <span className="text-white font-medium">
            {target} TMT
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            Actual
          </span>

          <span className="text-white font-medium">
            {actual} TMT
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">

          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">

            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
              style={{
                width: `${achievement}%`,
              }}
            />

          </div>

        </div>

        {/* Achievement */}
        <div className="pt-2">

          <p className="text-3xl font-bold text-emerald-400">
            {achievement}%
          </p>

          <p className="text-slate-400 text-sm mt-1">
            Target Achievement
          </p>

        </div>

      </div>

    </div>
  );
};

export default TargetTrackerCard;