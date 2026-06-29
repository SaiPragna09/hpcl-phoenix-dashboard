import {
//  LineChart, 
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const data = [
  {
    day: "Mon",
    critical: 6,
    warning: 15,
  },
  {
    day: "Tue",
    critical: 4,
    warning: 13,
  },
  {
    day: "Wed",
    critical: 8,
    warning: 17,
  },
  {
    day: "Thu",
    critical: 5,
    warning: 14,
  },
  {
    day: "Fri",
    critical: 9,
    warning: 18,
  },
  {
    day: "Sat",
    critical: 7,
    warning: 12,
  },
  {
    day: "Sun",
    critical: 3,
    warning: 10,
  },
];

function AlertTrendChart() {
  return (
    <div className="from-[#141B2F]
to-[#1C2438] border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl h-auto sm:h-[480px]">

      <div className="flex flex-wrap justify-between items-start gap-2 mb-4 sm:mb-6">

        <div>

          <h3 className="text-white text-base sm:text-xl font-bold">
            Weekly Alert Trend
          </h3>

          <p className="text-slate-400 text-xs sm:text-sm mt-0.5 sm:mt-1">
            Critical vs Warning Alerts
          </p>

        </div>

        <div className="flex gap-4">

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-red-400" />

            <span className="text-sm text-slate-300">
              Critical
            </span>

          </div>

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-amber-400" />

            <span className="text-sm text-slate-300">
              Warning
            </span>

          </div>

        </div>

      </div>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <AreaChart data={data}>

          <defs>

            <linearGradient
              id="critical"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#ef4444"
                stopOpacity={0.55}
              />

              <stop
                offset="100%"
                stopColor="#ef4444"
                stopOpacity={0}
              />

            </linearGradient>

            <linearGradient
              id="warning"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#f59e0b"
                stopOpacity={0.45}
              />

              <stop
                offset="100%"
                stopColor="#f59e0b"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="day"
            stroke="#94a3b8"
          />

          <YAxis
            stroke="#94a3b8"
          />

          <Tooltip
            contentStyle={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "12px",
              color: "#fff",
            }}
          />

          <Area
            type="monotone"
            dataKey="warning"
            stroke="#f59e0b"
            strokeWidth={3}
            fill="url(#warning)"
          />

          <Line
            type="monotone"
            dataKey="critical"
            stroke="#ef4444"
            strokeWidth={4}
            dot={{
              r: 5,
            }}
            activeDot={{
              r: 8,
            }}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}

export default AlertTrendChart;