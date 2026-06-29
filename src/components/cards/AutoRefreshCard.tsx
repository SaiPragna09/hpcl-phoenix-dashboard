
// import React from "react";
import { RefreshCcw } from "lucide-react";

const AutoRefreshCard = () => {
  const lastUpdate = new Date().toLocaleTimeString();

  return (
    <div
      className="
      bg-gradient-to-br
      from-indigo-950
      to-slate-900
      border
      border-indigo-900/50
      rounded-3xl
      p-6
      shadow-2xl
      hover:shadow-indigo-900/20
      transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="bg-indigo-500/10 p-3 rounded-2xl">

          <RefreshCcw
            size={20}
            className="text-indigo-400"
          />

        </div>

        <h2 className="text-lg font-semibold text-white">
          Live Data
        </h2>

      </div>

      {/* Content */}
      <div className="space-y-5">

        {/* Last Update */}
        <div>

          <p className="text-slate-400 text-sm">
            Last Update
          </p>

          <p className="text-3xl font-bold text-white mt-1">
            {lastUpdate}
          </p>

        </div>

        {/* Refresh */}
        <div>

          <p className="text-slate-400 text-sm">
            Refresh Interval
          </p>

          <p className="text-indigo-300 font-medium mt-1">
            Every 60 sec
          </p>

        </div>

        {/* Status */}
        <div className="flex items-center gap-3 pt-2">

          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-emerald-400 font-semibold">
            Connected
          </span>

        </div>

      </div>

    </div>
  );
};

export default AutoRefreshCard;
