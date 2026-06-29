import { motion } from "framer-motion";
import {
    AlertTriangle,
    Flame,
    ShieldAlert,
    CheckCircle2,
    Gauge,
    Circle,
} from "lucide-react";

const alerts = [
    {
        id: 1,
        title: "High Reactor Temperature",
        unit: "FCCU Reactor",
        time: "10:42 AM",
        severity: "Critical",
        color: "red",
        icon: <Flame size={22} />,
    },
    {
        id: 2,
        title: "Pressure Drop Detected",
        unit: "CDU Unit",
        time: "10:36 AM",
        severity: "Warning",
        color: "amber",
        icon: <Gauge size={22} />,
    },
    {
        id: 3,
        title: "Gas Leak Detected",
        unit: "Hydrogen Plant",
        time: "10:25 AM",
        severity: "Critical",
        color: "red",
        icon: <ShieldAlert size={22} />,
    },
    {
        id: 4,
        title: "Pump Vibration Normal",
        unit: "Pump P-101",
        time: "10:10 AM",
        severity: "Resolved",
        color: "emerald",
        icon: <CheckCircle2 size={22} />,
    },
    {
        id: 5,
        title: "Steam Pressure High",
        unit: "Boiler-02",
        time: "09:58 AM",
        severity: "Warning",
        color: "amber",
        icon: <AlertTriangle size={22} />,
    },
];

function badge(color: string) {
    switch (color) {
        case "red":
            return "bg-red-500/20 text-red-300";

        case "amber":
            return "bg-amber-500/20 text-amber-300";

        default:
            return "bg-emerald-500/20 text-emerald-300";
    }
}

function iconBg(color: string) {
    switch (color) {
        case "red":
            return "bg-red-500/15 text-red-400";

        case "amber":
            return "bg-amber-500/15 text-amber-400";

        default:
            return "bg-emerald-500/15 text-emerald-400";
    }
}

function leftBorder(color: string) {
    switch (color) {
        case "red":
            return "bg-red-500";

        case "amber":
            return "bg-amber-500";

        default:
            return "bg-emerald-500";
    }
}

function LiveAlertFeed() {
    return (
        <div className="rounded-3xl border border-[#2A2F38] bg-[#1F232A] p-6 shadow-xl">

            <div className="space-y-4 max-h-[430px] overflow-y-auto pr-2">
                {alerts.map((alert, index) => (

                    <motion.div
                        key={alert.id}
                        initial={{
                            opacity: 0,
                            x: -20,
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            delay: index * 0.08,
                        }}
                        whileHover={{
                            y: -4,
                            scale: 1.01,
                        }}
                        className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-[#343A46]
              bg-[#262B35]
              hover:border-[#4A5568]
hover:bg-[#2C313D]
              transition-all
              duration-300
              shadow-lg
            "
                    >

                        {/* Left Status Strip */}
                        <div
                            className={`absolute left-0 top-0 h-full w-1 ${leftBorder(
                                alert.color
                            )}`}
                        />

                        <div className="flex justify-between items-center p-5">

                            {/* Left */}
                            <div className="flex items-center gap-4">

                                <div
                                    className={`
                    w-12
                    h-12
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    shadow-md
                    ${iconBg(alert.color)}
                  `}
                                >
                                    {alert.icon}
                                </div>

                                <div>

                                    <h3 className="text-white font-bold text-lg flex items-center gap-2">

                                        {alert.color === "red" && (
                                            <Circle
                                                size={8}
                                                fill="#ef4444"
                                                className="text-red-500 animate-pulse"
                                            />
                                        )}

                                        {alert.title}

                                    </h3>

                                    <p className="text-slate-400 mt-1">
                                        {alert.unit}
                                    </p>

                                </div>

                            </div>

                            {/* Right */}
                            <div className="text-right">

                                <span
                                    className={`
                    inline-flex
                    items-center
                    px-4
                    py-1.5
                    rounded-full
                    text-sm
                    font-semibold
                    ${badge(alert.color)}
                  `}
                                >
                                    {alert.severity}
                                </span>

                                <p className="text-slate-500 text-sm mt-3">
                                    {alert.time}
                                </p>

                            </div>

                        </div>

                    </motion.div>

                ))}

            </div>

        </div>
    );
}

export default LiveAlertFeed;










// import { motion } from "framer-motion";
// import {
//   AlertTriangle,
//   Flame,
//   ShieldAlert,
//   CheckCircle2,
//   Gauge,
// } from "lucide-react";

// const alerts = [
//   {
//     id: 1,
//     title: "High Reactor Temperature",
//     unit: "FCCU Reactor",
//     time: "10:42 AM",
//     severity: "Critical",
//     color: "red",
//     icon: <Flame size={20} />,
//   },
//   {
//     id: 2,
//     title: "Pressure Drop Detected",
//     unit: "CDU Unit",
//     time: "10:36 AM",
//     severity: "Warning",
//     color: "amber",
//     icon: <Gauge size={20} />,
//   },
//   {
//     id: 3,
//     title: "Gas Leak Detected",
//     unit: "Hydrogen Plant",
//     time: "10:25 AM",
//     severity: "Critical",
//     color: "red",
//     icon: <ShieldAlert size={20} />,
//   },
//   {
//     id: 4,
//     title: "Pump Vibration Normal",
//     unit: "Pump P-101",
//     time: "10:10 AM",
//     severity: "Resolved",
//     color: "emerald",
//     icon: <CheckCircle2 size={20} />,
//   },
//   {
//     id: 5,
//     title: "Steam Pressure High",
//     unit: "Boiler-02",
//     time: "09:58 AM",
//     severity: "Warning",
//     color: "amber",
//     icon: <AlertTriangle size={20} />,
//   },
// ];

// function LiveAlertFeed() {
//   return (
//     <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">

//       <div className="space-y-4 max-h-[430px] overflow-y-auto pr-2">

//         {alerts.map((alert, index) => (

//           <motion.div
//             key={alert.id}
//             initial={{
//               opacity: 0,
//               x: -30,
//             }}
//             animate={{
//               opacity: 1,
//               x: 0,
//             }}
//             transition={{
//               delay: index * 0.08,
//             }}
//             whileHover={{
//               scale: 1.02,
//             }}
//             className="flex justify-between items-center rounded-2xl bg-slate-800/60 border border-slate-700 p-5 hover:border-cyan-500 transition"
//           >

//             <div className="flex gap-4 items-center">

//               <div
//                 className={`
//                   w-14
//                   h-14
//                   rounded-2xl
//                   flex
//                   items-center
//                   justify-center
//                   ${
//                     alert.color === "red"
//                       ? "bg-red-500/20 text-red-400"
//                       : alert.color === "amber"
//                       ? "bg-amber-500/20 text-amber-400"
//                       : "bg-emerald-500/20 text-emerald-400"
//                   }
//                 `}
//               >
//                 {alert.icon}
//               </div>

//               <div>

//                 <h3 className="text-white font-semibold">
//                   {alert.title}
//                 </h3>

//                 <p className="text-slate-400 text-sm mt-1">
//                   {alert.unit}
//                 </p>

//               </div>

//             </div>

//             <div className="text-right">

//               <span
//                 className={`
//                   px-4
//                   py-1
//                   rounded-full
//                   text-sm
//                   font-semibold

//                   ${
//                     alert.color === "red"
//                       ? "bg-red-500/20 text-red-300"
//                       : alert.color === "amber"
//                       ? "bg-amber-500/20 text-amber-300"
//                       : "bg-emerald-500/20 text-emerald-300"
//                   }
//                 `}
//               >
//                 {alert.severity}
//               </span>

//               <p className="text-slate-500 text-sm mt-2">
//                 {alert.time}
//               </p>

//             </div>

//           </motion.div>

//         ))}

//       </div>

//     </div>
//   );
// }

// export default LiveAlertFeed;