const alerts = [
  {
    time: "10:45",
    message: "Steam pressure spike detected",
    type: "warning",
  },
  {
    time: "09:30",
    message: "Fuel gas imbalance observed",
    type: "critical",
  },
  {
    time: "08:55",
    message: "Boiler efficiency restored",
    type: "success",
  },
  {
    time: "08:20",
    message: "Power load optimized",
    type: "info",
  },
];

function getBorderColor(type: string) {
  switch (type) {
    case "success":
      return "border-emerald-500";

    case "warning":
      return "border-yellow-500";

    case "critical":
      return "border-red-500";

    default:
      return "border-cyan-500";
  }
}

function getDotColor(type: string) {
  switch (type) {
    case "success":
      return "bg-emerald-400";

    case "warning":
      return "bg-yellow-400";

    case "critical":
      return "bg-red-500";

    default:
      return "bg-cyan-400";
  }
}

function EnergyAlertFeed() {
  return (
    <div
      className="
      bg-gradient-to-br
      from-[#372C4F]
      to-[#2A223D]
      border border-violet-700/30
      rounded-3xl
      p-8
      shadow-2xl"
    >
      <div className="space-y-5">

        {alerts.map((alert, index) => (

          <div
            key={index}
            className={`
            bg-[#221B33]/40
            border-l-4
            ${getBorderColor(alert.type)}
            rounded-2xl
            p-5
            transition-all duration-300
            hover:bg-[#221B33]/60
            `}
          >

            <div className="flex items-center gap-3 mb-3">

              <div
                className={`
                w-3
                h-3
                rounded-full
                ${getDotColor(alert.type)}
                `}
              />

              <span className="text-violet-100 font-semibold">
                {alert.time}
              </span>

            </div>

            <p className="text-slate-200">
              {alert.message}
            </p>

          </div>

        ))}

      </div>
    </div>
  );
}

export default EnergyAlertFeed;