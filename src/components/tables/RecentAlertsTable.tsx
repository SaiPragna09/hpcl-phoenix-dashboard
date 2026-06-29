import { motion } from "framer-motion";

const alerts = [
  {
    id: 1,
    unit: "FCCU",
    message: "Pressure exceeded threshold",
    severity: "High",
    time: "10:45 AM",
  },
  {
    id: 2,
    unit: "CDU",
    message: "Temperature fluctuation detected",
    severity: "Medium",
    time: "09:30 AM",
  },
  {
    id: 3,
    unit: "Utilities",
    message: "Steam flow reduced",
    severity: "Low",
    time: "08:15 AM",
  },
  {
    id: 4,
    unit: "Blending",
    message: "Sensor calibration required",
    severity: "Medium",
    time: "07:40 AM",
  },
  {
    id: 5,
    unit: "VDU",
    message: "Flow rate variation observed",
    severity: "Low",
    time: "06:20 AM",
  },
];

const getSeverityStyle = (severity: string) => {
  switch (severity) {
    case "High":
      return "bg-red-500/15 text-red-400";
    case "Medium":
      return "bg-amber-500/15 text-amber-400";
    default:
      return "bg-emerald-500/15 text-emerald-400";
  }
};

export default function RecentAlertsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      shadow-xl
      p-8
      overflow-hidden
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-8">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Recent Alerts
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Latest refinery events and notifications
          </p>
        </div>

        <div
          className="
          px-4
          py-2
          rounded-xl
          bg-red-500/10
          text-red-400
          text-sm
          font-medium
        "
        >
          5 Active
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="border-b border-white/5 text-gray-400 text-sm">

              <th className="text-left pb-5 font-medium">
                Unit
              </th>

              <th className="text-left pb-5 font-medium">
                Message
              </th>

              <th className="text-left pb-5 font-medium">
                Severity
              </th>

              <th className="text-left pb-5 font-medium">
                Time
              </th>

            </tr>
          </thead>

          <tbody>

            {alerts.map((alert, index) => (
              <motion.tr
                key={alert.id}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                className="
                border-b
                border-white/5
                hover:bg-white/[0.04]
                transition-all
                duration-300
                "
              >

                <td className="py-6">

                  <div
                    className="
                    inline-flex
                    items-center
                    gap-3
                  "
                  >

                    <div className="w-2 h-2 rounded-full bg-orange-400" />

                    <span className="text-orange-400 font-semibold">
                      {alert.unit}
                    </span>

                  </div>

                </td>

                <td className="text-gray-300">
                  {alert.message}
                </td>

                <td>

                  <span
                    className={`
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-medium
                    ${getSeverityStyle(alert.severity)}
                    `}
                  >
                    {alert.severity}
                  </span>

                </td>

                <td className="text-gray-400">
                  {alert.time}
                </td>

              </motion.tr>
            ))}

          </tbody>

        </table>

      </div>
    </motion.div>
  );
}