import {
  Building2,
  CalendarDays,
  Factory,
  Clock3,
  // Download,
} from "lucide-react";

function FilterBar() {
  const filters = [
    {
      title: "Plant",
      value: "Visakh Refinery",
      icon: <Building2 size={18} />,
    },
    {
      title: "Department",
      value: "All Units",
      icon: <Factory size={18} />,
    },
    {
      title: "Date Range",
      value: "Last 30 Days",
      icon: <CalendarDays size={18} />,
    },
    {
      title: "Shift",
      value: "Morning",
      icon: <Clock3 size={18} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-8 lg:mb-10">

      {filters.map((filter) => (
        <div
          key={filter.title}
          className="
          bg-[#353C48]
          border border-white/5
          rounded-2xl
          px-5
          py-4
          shadow-lg
          hover:border-orange-400/30
          transition-all
          duration-300
        "
        >
          <div className="flex items-center gap-3">

            <div className="text-orange-400">
              {filter.icon}
            </div>

            <div>

              <p className="text-xs text-gray-400">
                {filter.title}
              </p>

              <h3 className="text-white font-medium mt-1">
                {filter.value}
              </h3>

            </div>

          </div>

        </div>
      ))}

      {/* Export */}
<button
  onClick={() => {
    alert("Button works");
  }}
  className="
    px-8
    py-4
    rounded-3xl
    bg-orange-500
    hover:bg-orange-400
    text-white
    font-semibold
    shadow-xl
    transition-all
    duration-300
  "
>
  Export Full Report
</button>

    </div>
  );
}

export default FilterBar;