const units = [
  {
    unit: "CDU",
    status: "Running",
    capacity: "120 KTPD",
    efficiency: "96%",
  },
  {
    unit: "VDU",
    status: "Running",
    capacity: "105 KTPD",
    efficiency: "94%",
  },
  {
    unit: "FCCU",
    status: "Running",
    capacity: "140 KTPD",
    efficiency: "97%",
  },
  {
    unit: "DHDT",
    status: "Maintenance",
    capacity: "95 KTPD",
    efficiency: "88%",
  },
  {
    unit: "Utilities",
    status: "Running",
    capacity: "88 KTPD",
    efficiency: "99%",
  },
];

function ProductionStatusTable() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      "
    >
      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Unit Status
        </h2>

        <p className="text-gray-400 mt-1 text-sm">
          Current operating condition
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-white/10 text-gray-400">

              <th className="text-left pb-4">
                Unit
              </th>

              <th className="text-left pb-4">
                Status
              </th>

              <th className="text-left pb-4">
                Capacity
              </th>

              <th className="text-left pb-4">
                Efficiency
              </th>

            </tr>

          </thead>

          <tbody>

            {units.map((item, index) => (

              <tr
                key={index}
                className="border-b border-white/5"
              >
                <td className="py-5 text-white">
                  {item.unit}
                </td>

                <td>

                  <span
                    className={`
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    ${
                      item.status === "Running"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-orange-500/15 text-orange-400"
                    }
                    `}
                  >
                    {item.status}
                  </span>

                </td>

                <td className="text-gray-300">
                  {item.capacity}
                </td>

                <td className="text-cyan-400">
                  {item.efficiency}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ProductionStatusTable;