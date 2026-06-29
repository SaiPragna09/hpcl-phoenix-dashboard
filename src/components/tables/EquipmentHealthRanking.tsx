const rankings = [
  { rank: 1, equipment: "Pump P101", health: 98 },
  { rank: 2, equipment: "Compressor C202", health: 96 },
  { rank: 3, equipment: "HX304", health: 95 },
  { rank: 4, equipment: "Boiler B110", health: 88 },
  { rank: 5, equipment: "Turbine T501", health: 86 },
];

function EquipmentHealthRanking() {
  return (
    <div className="bg-[#353C48] border border-slate-600 rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6">
        Equipment Health Ranking
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-600">
            <th className="text-left pb-4 text-slate-300">
              Rank
            </th>

            <th className="text-left pb-4 text-slate-300">
              Equipment
            </th>

            <th className="text-left pb-4 text-slate-300">
              Health
            </th>
          </tr>
        </thead>

        <tbody>
          {rankings.map((item) => (
            <tr
              key={item.rank}
              className="border-b border-slate-700"
            >
              <td className="py-4 text-white">
                #{item.rank}
              </td>

              <td className="py-4 text-white">
                {item.equipment}
              </td>

              <td className="py-4 text-emerald-400 font-bold">
                {item.health}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EquipmentHealthRanking;