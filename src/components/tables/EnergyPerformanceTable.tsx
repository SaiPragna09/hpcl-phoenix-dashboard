const units = [
  {
    unit: "CDU",
    consumption: "95 MW",
    efficiency: "96%",
  },
  {
    unit: "VDU",
    consumption: "88 MW",
    efficiency: "94%",
  },
  {
    unit: "FCCU",
    consumption: "110 MW",
    efficiency: "98%",
  },
  {
    unit: "DHDT",
    consumption: "76 MW",
    efficiency: "82%",
  },
  {
    unit: "CCR",
    consumption: "84 MW",
    efficiency: "91%",
  },
  {
    unit: "HCU",
    consumption: "72 MW",
    efficiency: "88%",
  },
];

function EnergyPerformanceTable() {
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

            <th className="text-left text-gray-300 pb-4">
              Unit
            </th>

            <th className="text-left text-gray-300 pb-4">
              Consumption
            </th>

            <th className="text-left text-gray-300 pb-4">
              Efficiency
            </th>

          </tr>

        </thead>

        <tbody>

          {units.map((unit) => (

            <tr
              key={unit.unit}
              className="border-b border-slate-700"
            >

              <td className="py-5 text-white font-medium">
                {unit.unit}
              </td>

              <td className="py-5 text-slate-300">
                {unit.consumption}
              </td>

              <td className="py-5 text-emerald-400 font-semibold">
                {unit.efficiency}
              </td>

            </tr>

          ))}

        </tbody>

      </table>
      </div>
    </div>
  );
}

export default EnergyPerformanceTable;