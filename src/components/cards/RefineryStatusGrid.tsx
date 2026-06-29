import { motion } from "framer-motion";
import {
  Factory,
  Flame,
  Fuel,
  Droplets,
  Truck,
  BatteryCharging,
  ShieldCheck,
} from "lucide-react";

const units = [
  {
    name: "CDU",
    status: "Running",
    health: 98,
    icon: <Factory size={26} />,
    color: "emerald",
  },
  {
    name: "FCCU",
    status: "Critical",
    health: 42,
    icon: <Flame size={26} />,
    color: "red",
  },
  {
    name: "Hydrogen Plant",
    status: "Warning",
    health: 71,
    icon: <Fuel size={26} />,
    color: "amber",
  },
  {
    name: "Utilities",
    status: "Running",
    health: 96,
    icon: <BatteryCharging size={26} />,
    color: "emerald",
  },
  {
    name: "Boiler Unit",
    status: "High Temp",
    health: 58,
    icon: <Flame size={26} />,
    color: "red",
  },
  {
    name: "Cooling Tower",
    status: "Stable",
    health: 94,
    icon: <Droplets size={26} />,
    color: "cyan",
  },
  {
    name: "Tank Farm",
    status: "Safe",
    health: 99,
    icon: <ShieldCheck size={26} />,
    color: "emerald",
  },
  {
    name: "Loading Bay",
    status: "Delayed",
    health: 81,
    icon: <Truck size={26} />,
    color: "orange",
  },
];

function badge(color: string) {
  switch (color) {
    case "red":
      return "bg-red-500/20 text-red-300";

    case "amber":
      return "bg-amber-500/20 text-amber-300";

    case "orange":
      return "bg-orange-500/20 text-orange-300";

    case "cyan":
      return "bg-cyan-500/20 text-cyan-300";

    default:
      return "bg-emerald-500/20 text-emerald-300";
  }
}

function progress(color: string) {
  switch (color) {
    case "red":
      return "bg-red-500";

    case "amber":
      return "bg-amber-500";

    case "orange":
      return "bg-orange-500";

    case "cyan":
      return "bg-cyan-500";

    default:
      return "bg-emerald-500";
  }
}

function RefineryStatusGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

      {units.map((unit, index) => (

        <motion.div
          key={unit.name}
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: index * 0.07,
          }}
          whileHover={{
            y: -6,
            scale: 1.02,
          }}
          className={`
relative
overflow-hidden
rounded-3xl
border
p-6
shadow-xl
transition-all
duration-300

${
  unit.color === "red"
    ? "border-red-500/20 bg-gradient-to-br from-red-950/40 via-[#1F232A] to-[#171A21] hover:shadow-red-500/20"
    : unit.color === "amber"
    ? "border-amber-500/20 bg-gradient-to-br from-amber-950/30 via-[#1F232A] to-[#171A21] hover:shadow-amber-500/20"
    : unit.color === "orange"
    ? "border-orange-500/20 bg-gradient-to-br from-orange-950/30 via-[#1F232A] to-[#171A21] hover:shadow-orange-500/20"
    : unit.color === "cyan"
    ? "border-cyan-500/20 bg-gradient-to-br from-cyan-950/30 via-[#1F232A] to-[#171A21] hover:shadow-cyan-500/20"
    : "border-emerald-500/20 bg-gradient-to-br from-emerald-950/30 via-[#1F232A] to-[#171A21] hover:shadow-emerald-500/20"
}
`}
        >

          <div className="flex justify-between items-center">

            <div
className={`
w-16
h-16
rounded-2xl
flex
items-center
justify-center
shadow-xl
ring-1
ring-white/5
backdrop-blur-md
transition-all
duration-300
${badge(unit.color)}
`}
            >
              {unit.icon}
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${badge(
                unit.color
              )}`}
            >
              {unit.status}
            </span>

          </div>

          <h3 className="text-white text-2xl font-bold mt-6 tracking-tight">
            {unit.name}
          </h3>

          <p className="text-slate-400 text-sm mt-1">
            Equipment Health
          </p>

          <div className="mt-6 h-2.5 rounded-full bg-[#313643] overflow-hidden">

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${unit.health}%`,
              }}
              transition={{
                duration: 1.4,
              }}
              className={`h-full rounded-full shadow-lg ${progress(unit.color)}`}
            />

          </div>

          <div className="flex justify-between mt-5 items-center">

            <span className="text-slate-500 text-sm">
              Health Score
            </span>

            <span className="text-white font-semibold">
              {unit.health}%
            </span>

          </div>

        </motion.div>

      ))}

    </div>
  );
}

export default RefineryStatusGrid;
















// import { motion } from "framer-motion";
// import {
//   Factory,
//   Flame,
//   Fuel,
//   Droplets,
//   Waves,
//   Truck,
//   BatteryCharging,
//   ShieldCheck,
// } from "lucide-react";

// const units = [
//   {
//     name: "CDU",
//     status: "Running",
//     health: 98,
//     icon: <Factory size={26} />,
//     color: "emerald",
//   },
//   {
//     name: "FCCU",
//     status: "Critical",
//     health: 42,
//     icon: <Flame size={26} />,
//     color: "red",
//   },
//   {
//     name: "Hydrogen Plant",
//     status: "Warning",
//     health: 71,
//     icon: <Fuel size={26} />,
//     color: "amber",
//   },
//   {
//     name: "Utilities",
//     status: "Running",
//     health: 96,
//     icon: <BatteryCharging size={26} />,
//     color: "emerald",
//   },
//   {
//     name: "Boiler Unit",
//     status: "High Temp",
//     health: 58,
//     icon: <Flame size={26} />,
//     color: "red",
//   },
//   {
//     name: "Cooling Tower",
//     status: "Stable",
//     health: 94,
//     icon: <Droplets size={26} />,
//     color: "cyan",
//   },
//   {
//     name: "Tank Farm",
//     status: "Safe",
//     health: 99,
//     icon: <ShieldCheck size={26} />,
//     color: "emerald",
//   },
//   {
//     name: "Loading Bay",
//     status: "Delayed",
//     health: 81,
//     icon: <Truck size={26} />,
//     color: "orange",
//   },
// ];

// function badge(color: string) {
//   switch (color) {
//     case "red":
//       return "bg-red-500/20 text-red-300";

//     case "amber":
//       return "bg-amber-500/20 text-amber-300";

//     case "orange":
//       return "bg-orange-500/20 text-orange-300";

//     case "cyan":
//       return "bg-cyan-500/20 text-cyan-300";

//     default:
//       return "bg-emerald-500/20 text-emerald-300";
//   }
// }

// function progress(color: string) {
//   switch (color) {
//     case "red":
//       return "bg-red-500";

//     case "amber":
//       return "bg-amber-500";

//     case "orange":
//       return "bg-orange-500";

//     case "cyan":
//       return "bg-cyan-500";

//     default:
//       return "bg-emerald-500";
//   }
// }

// function RefineryStatusGrid() {
//   return (
//     <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

//       {units.map((unit, index) => (

//         <motion.div
//           key={unit.name}
//           initial={{
//             opacity: 0,
//             y: 25,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             delay: index * 0.07,
//           }}
//           whileHover={{
//             y: -6,
//             scale: 1.02,
//           }}
//           className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl"
//         >

//           <div className="flex justify-between items-center">

//             <div
//               className={`w-14 h-14 rounded-2xl flex items-center justify-center ${badge(
//                 unit.color
//               )}`}
//             >
//               {unit.icon}
//             </div>

//             <span
//               className={`px-3 py-1 rounded-full text-xs font-semibold ${badge(
//                 unit.color
//               )}`}
//             >
//               {unit.status}
//             </span>

//           </div>

//           <h3 className="text-white text-xl font-bold mt-6">
//             {unit.name}
//           </h3>

//           <p className="text-slate-400 text-sm mt-2">
//             Equipment Health
//           </p>

//           <div className="mt-5 h-2 rounded-full bg-slate-800 overflow-hidden">

//             <motion.div
//               initial={{
//                 width: 0,
//               }}
//               animate={{
//                 width: `${unit.health}%`,
//               }}
//               transition={{
//                 duration: 1.4,
//               }}
//               className={`h-full ${progress(unit.color)}`}
//             />

//           </div>

//           <div className="flex justify-between mt-4">

//             <span className="text-slate-500 text-sm">
//               Health Score
//             </span>

//             <span className="text-white font-semibold">
//               {unit.health}%
//             </span>

//           </div>

//         </motion.div>

//       ))}

//     </div>
//   );
// }

// export default RefineryStatusGrid;