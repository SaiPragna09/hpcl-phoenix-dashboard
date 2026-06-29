import { motion } from "framer-motion";
import {
  Users,
  ShieldCheck,
  Database,
  HardDrive,
  TrendingUp,
} from "lucide-react";

const cards = [
  {
    title: "Active Operators",
    value: "128",
    subtitle: "Currently Logged In",
    trend: "+12%",
    icon: Users,
    accent: "cyan",
    progress: 82,
  },
  {
    title: "Security Score",
    value: "98%",
    subtitle: "Enterprise Protection",
    trend: "+3%",
    icon: ShieldCheck,
    accent: "emerald",
    progress: 98,
  },
  {
    title: "Database Health",
    value: "Healthy",
    subtitle: "Primary Cluster",
    trend: "100%",
    icon: Database,
    accent: "purple",
    progress: 100,
  },
  {
    title: "Backup Storage",
    value: "68%",
    subtitle: "2.84 TB Used",
    trend: "+8%",
    icon: HardDrive,
    accent: "amber",
    progress: 68,
  },
];

const accentStyles = {
  cyan: {
    iconBg: "bg-cyan-500/10",
    icon: "text-cyan-400",
    border: "border-cyan-500/20",
    glow: "from-cyan-500/20 via-cyan-400/5 to-transparent",
    progress: "from-cyan-400 to-sky-500",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    icon: "text-emerald-400",
    border: "border-emerald-500/20",
    glow: "from-emerald-500/20 via-emerald-400/5 to-transparent",
    progress: "from-emerald-400 to-green-500",
  },
  purple: {
    iconBg: "bg-purple-500/10",
    icon: "text-purple-400",
    border: "border-purple-500/20",
    glow: "from-purple-500/20 via-purple-400/5 to-transparent",
    progress: "from-purple-400 to-fuchsia-500",
  },
  amber: {
    iconBg: "bg-amber-500/10",
    icon: "text-amber-400",
    border: "border-amber-500/20",
    glow: "from-amber-500/20 via-amber-400/5 to-transparent",
    progress: "from-amber-400 to-orange-500",
  },
};

function SettingsKPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const style =
          accentStyles[card.accent as keyof typeof accentStyles];

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.08,
              duration: 0.45,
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
              ${style.border}
              bg-[#1F232A]
              shadow-xl
              transition-all
              duration-300
            `}
          >
            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${style.glow}`}
            />

            <div className="relative p-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-white">
                    {card.value}
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    {card.subtitle}
                  </p>
                </div>

                <div
                  className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    ${style.iconBg}
                  `}
                >
                  <Icon className={`h-7 w-7 ${style.icon}`} />
                </div>
              </div>

              {/* Trend */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />

                  <span className="text-sm font-semibold text-green-400">
                    {card.trend}
                  </span>
                </div>

                <span className="rounded-full border border-[#313643] bg-[#262B35] px-3 py-1 text-xs font-medium text-gray-300">
                  Live
                </span>
              </div>

              {/* Progress */}
              <div className="mt-5">
                <div className="h-2 overflow-hidden rounded-full bg-[#111827]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${card.progress}%`,
                    }}
                    transition={{
                      duration: 1.1,
                      delay: 0.4 + index * 0.08,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${style.progress}`}
                  />
                </div>

                <div className="mt-2 flex justify-between text-xs text-gray-500">
                  <span>Health</span>
                  <span>{card.progress}%</span>
                </div>
                            </div>

              {/* Bottom Glow Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.8 + index * 0.08,
                  duration: 0.6,
                }}
                className={`mt-5 h-[2px] origin-left rounded-full bg-gradient-to-r ${style.progress}`}
              />
            </div>

            {/* Hover Glow */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                rounded-3xl
                opacity-0
                transition-opacity
                duration-300
                group-hover:opacity-100
              "
            />
          </motion.div>
        );
      })}
    </div>
  );
}

export default SettingsKPICards;

// import { motion } from "framer-motion";
// import {
//   Users,
//   Activity,
//   Database,
//   HardDrive,
//   TrendingUp,
// } from "lucide-react";

// const kpis = [
//   {
//     title: "Active Users",
//     value: "128",
//     change: "+12%",
//     subtitle: "Currently Online",
//     icon: Users,
//     iconBg: "bg-cyan-500/10",
//     iconColor: "text-cyan-400",
//     border: "border-cyan-500/20",
//     trendColor: "text-green-400",
//   },
//   {
//     title: "System Health",
//     value: "99.8%",
//     change: "+0.3%",
//     subtitle: "Operational Status",
//     icon: Activity,
//     iconBg: "bg-green-500/10",
//     iconColor: "text-green-400",
//     border: "border-green-500/20",
//     trendColor: "text-green-400",
//   },
//   {
//     title: "Database Status",
//     value: "Online",
//     change: "Healthy",
//     subtitle: "Primary Cluster",
//     icon: Database,
//     iconBg: "bg-purple-500/10",
//     iconColor: "text-purple-400",
//     border: "border-purple-500/20",
//     trendColor: "text-cyan-400",
//   },
//   {
//     title: "Last Backup",
//     value: "02:15 AM",
//     change: "Success",
//     subtitle: "Today's Backup",
//     icon: HardDrive,
//     iconBg: "bg-amber-500/10",
//     iconColor: "text-amber-400",
//     border: "border-amber-500/20",
//     trendColor: "text-green-400",
//   },
// ];

// function SettingsKPICards() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
//       {kpis.map((item, index) => {
//         const Icon = item.icon;

//         return (
//           <motion.div
//             key={item.title}
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{
//               duration: 0.45,
//               delay: index * 0.08,
//             }}
//             whileHover={{
//               y: -6,
//               scale: 1.02,
//             }}
//             className={`
//               relative
//               overflow-hidden
//               rounded-2xl
//               border
//               ${item.border}
//               bg-[#1F232A]
//               p-6
//               shadow-xl
//               transition-all
//               duration-300
//             `}
//           >
//             {/* Glow */}
//             <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

//             {/* Header */}
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-sm text-gray-400">
//                   {item.title}
//                 </p>

//                 <h2 className="mt-3 text-3xl font-bold text-white">
//                   {item.value}
//                 </h2>
//               </div>

//               <div
//                 className={`
//                   h-14
//                   w-14
//                   rounded-xl
//                   flex
//                   items-center
//                   justify-center
//                   ${item.iconBg}
//                 `}
//               >
//                 <Icon className={`h-7 w-7 ${item.iconColor}`} />
//               </div>
//             </div>

//             {/* Divider */}
//             <div className="my-5 border-t border-[#313643]" />

//             {/* Footer */}
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-xs text-gray-500">
//                   {item.subtitle}
//                 </p>

//                 <div className="mt-2 flex items-center gap-2">
//                   <TrendingUp className="h-4 w-4 text-green-400" />

//                   <span
//                     className={`text-sm font-semibold ${item.trendColor}`}
//                   >
//                     {item.change}
//                   </span>
//                 </div>
//               </div>

//               <div className="rounded-full border border-[#313643] bg-[#262B35] px-3 py-1">
//                 <span className="text-xs font-medium text-gray-300">
//                   Live
//                 </span>
//               </div>
//             </div>
//                       </motion.div>
//         );
//       })}
//     </div>
//   );
// }

// export default SettingsKPICards;