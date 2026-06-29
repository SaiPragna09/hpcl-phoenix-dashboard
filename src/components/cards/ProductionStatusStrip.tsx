import { motion } from "framer-motion";

const units = [
  {
    unit: "CDU",
    value: "96.4%",
    color: "bg-emerald-400",
  },
  {
    unit: "VDU",
    value: "94.8%",
    color: "bg-cyan-400",
  },
  {
    unit: "FCCU",
    value: "98.1%",
    color: "bg-orange-400",
  },
  {
    unit: "DHDT",
    value: "Maintenance",
    color: "bg-amber-400",
  },
  {
    unit: "Utilities",
    value: "99.2%",
    color: "bg-violet-400",
  },
];

function ProductionStatusStrip() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
      mt-8
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-5
      shadow-xl
      "
    >
      <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-5">

        {units.map((item) => (
          <div
            key={item.unit}
            className="
            flex
            items-center
            justify-between
            px-5
            py-4
            rounded-2xl
            bg-black/20
          "
          >
            <div className="flex items-center gap-3">

              <div
                className={`
                w-3
                h-3
                rounded-full
                animate-pulse
                ${item.color}
                `}
              />

              <span className="text-white font-medium">
                {item.unit}
              </span>

            </div>

            <span className="text-gray-300">
              {item.value}
            </span>

          </div>
        ))}

      </div>
    </motion.div>
  );
}

export default ProductionStatusStrip;