import {
  Activity,
  Bell,
  Zap,
  Sun,
} from "lucide-react";

function StatusStrip() {
  const items = [
    {
      title: "Plant Status",
      value: "Operational",
      icon: <Activity size={18} />,
      color: "text-emerald-400",
    },
    {
      title: "Current Shift",
      value: "Morning",
      icon: <Sun size={18} />,
      color: "text-amber-400",
    },
    {
      title: "Active Alerts",
      value: "3",
      icon: <Bell size={18} />,
      color: "text-red-400",
    },
    {
      title: "Power Usage",
      value: "24 MW",
      icon: <Zap size={18} />,
      color: "text-cyan-400",
    },
  ];

  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      px-8
      py-5
      shadow-xl
      grid
      lg:grid-cols-4
      md:grid-cols-2
      gap-6
      mt-10
    "
    >
      {items.map((item) => (
        <div
          key={item.title}
          className="flex items-center gap-4"
        >
          <div className={item.color}>
            {item.icon}
          </div>

          <div>
            <p className="text-sm text-gray-400">
              {item.title}
            </p>

            <h3 className="text-lg font-semibold text-white">
              {item.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatusStrip;