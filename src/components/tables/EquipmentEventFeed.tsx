const events = [
  {
    time: "10:45",
    message: "Pump P101 vibration stabilized",
    status: "Completed",
    color: "bg-emerald-500/20 text-emerald-400",
  },
  {
    time: "09:30",
    message: "Compressor C202 inspection completed",
    status: "Completed",
    color: "bg-cyan-500/20 text-cyan-400",
  },
  {
    time: "08:55",
    message: "HX304 temperature deviation detected",
    status: "Warning",
    color: "bg-amber-500/20 text-amber-400",
  },
  {
    time: "08:20",
    message: "Turbine lubrication cycle finished",
    status: "Maintenance",
    color: "bg-violet-500/20 text-violet-400",
  },
];

function EquipmentEventFeed() {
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

        {events.map((event, index) => (

          <div
            key={index}
            className="
            bg-[#221B33]/40
            rounded-2xl
            p-5
            border border-white/5
            hover:border-violet-500/30
            transition-all
            duration-300
            "
          >

            <div className="flex items-center justify-between mb-3">

              <p className="text-violet-200 font-semibold">
                {event.time}
              </p>

              <span
                className={`
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                ${event.color}
                `}
              >
                {event.status}
              </span>

            </div>

            <p className="text-slate-200">
              {event.message}
            </p>

          </div>

        ))}

      </div>
    </div>
  );
}

export default EquipmentEventFeed;