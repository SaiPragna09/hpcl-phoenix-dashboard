import {
  ResponsiveContainer,
  // LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";

const data = [
  { month: "Jan", production: 95 },
  { month: "Feb", production: 100 },
  { month: "Mar", production: 105 },
  { month: "Apr", production: 110 },
  { month: "May", production: 115 },
  { month: "Jun", production: 120 },
  { month: "Jul", production: 125 },
  { month: "Aug", production: 130 },
  { month: "Sep", production: 128 },
  { month: "Oct", production: 136 },
  { month: "Nov", production: 141 },
  { month: "Dec", production: 146 },
];

function ProductionTrendChart() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      shadow-xl
      overflow-hidden
    "
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4 sm:mb-6 lg:mb-8 gap-2">

        <div>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
            Production Trend
          </h2>

          <p className="text-gray-400 mt-0.5 sm:mt-1 text-xs sm:text-sm">
            Monthly refinery output (Million Tons)
          </p>
        </div>

        <div
          className="
          px-3 sm:px-4
          py-1.5 sm:py-2
          rounded-lg sm:rounded-xl
          bg-emerald-500/10
          text-emerald-400
          text-xs sm:text-sm
          font-medium
          shrink-0
        "
        >
          +12.5%
        </div>

      </div>

      {/* Chart */}
      <div className="h-[220px] sm:h-[280px] lg:h-[360px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="areaFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#FB923C"
                  stopOpacity={0.25}
                />

                <stop
                  offset="100%"
                  stopColor="#FB923C"
                  stopOpacity={0}
                />
              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              stroke="#9CA3AF"
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              stroke="#9CA3AF"
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#2B313C",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px",
                color: "white",
              }}
            />

            <Area
              type="monotone"
              dataKey="production"
              fill="url(#areaFill)"
              stroke="none"
            />

            <Line
              type="monotone"
              dataKey="production"
              stroke="#FFFFFF"
              strokeWidth={3}
              dot={{
                fill: "#FB923C",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                r: 8,
                fill: "#FFFFFF",
                stroke: "#FB923C",
                strokeWidth: 3,
              }}
              animationDuration={1800}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>
    </div>
  );
}

export default ProductionTrendChart;