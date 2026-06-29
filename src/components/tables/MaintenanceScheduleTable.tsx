const schedules = [
  {
    equipment: "Pump P101",
    date: "22 Jul",
    status: "Scheduled",
  },
  {
    equipment: "Compressor C202",
    date: "28 Jul",
    status: "Due",
  },
  {
    equipment: "HX304",
    date: "05 Aug",
    status: "Scheduled",
  },
  {
    equipment: "Boiler B110",
    date: "12 Aug",
    status: "Scheduled",
  },
];

function MaintenanceScheduleTable() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-slate-600
      rounded-3xl
      p-8
      shadow-xl"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-600">
              <th className="text-left text-slate-300 pb-4">
                Equipment
              </th>
              <th className="text-left text-slate-300 pb-4">
                Date
              </th>
              <th className="text-left text-slate-300 pb-4">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {schedules.map((item) => (
              <tr
                key={item.equipment}
                className="border-b border-slate-700"
              >
                <td className="py-4 text-white">
                  {item.equipment}
                </td>
                <td className="py-4 text-slate-300">
                  {item.date}
                </td>
                <td className="py-4">
                  <span
                    className="
                    bg-amber-500/20
                    text-amber-400
                    px-3
                    py-1
                    rounded-full
                    text-sm"
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default MaintenanceScheduleTable;