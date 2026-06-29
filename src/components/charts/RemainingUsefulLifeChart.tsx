const equipment = [
  {
    name: "Pump P101",
    days: 210,
  },
  {
    name: "Compressor C202",
    days: 145,
  },
  {
    name: "Heat Exchanger HX304",
    days: 320,
  },
  {
    name: "Turbine T501",
    days: 180,
  },
];

function RemainingUsefulLifeChart() {
  return (
    <div
      className="
bg-[#3B4351]
border border-slate-500/20
      border border-blue-900/40
      rounded-3xl
      p-8
      shadow-2xl"
    >
      <h2 className="text-2xl font-bold text-cyan-100 mb-8">
        Remaining Useful Life
      </h2>

      <div className="space-y-5">

        {equipment.map((item) => (

          <div
            key={item.name}
            className="
            bg-black/20
            rounded-2xl
            p-5
            flex
            justify-between
            items-center"
          >

            <span className="text-slate-200">
              {item.name}
            </span>

            <span className="text-cyan-300 font-bold">
              {item.days} Days
            </span>

          </div>

        ))}

      </div>
    </div>
  );
}

export default RemainingUsefulLifeChart;