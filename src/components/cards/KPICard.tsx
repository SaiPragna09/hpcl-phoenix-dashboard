import { motion } from "framer-motion";

type KPICardProps = {
  title: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  change: string;
  icon: React.ReactNode;
  color: string;
  subText?: string;
};

function KPICard({
  title,
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  change,
  icon,
  color,
  subText = "",
}: KPICardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{
        duration: 0.35,
      }}
      className={`
        ${color}
        relative
        overflow-hidden
        rounded-2xl
        sm:rounded-3xl
        p-4
        sm:p-6
        lg:p-7
        shadow-xl
        border border-white/5
        hover:border-white/15
        transition-all
        duration-300
      `}
    >
      {/* Accent Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/30" />

      {/* Background Glow */}
      <div
        className="
        absolute
        -top-10
        -right-10
        w-40
        h-40
        rounded-full
        bg-white/5
        blur-3xl
      "
      />

      <div className="relative flex items-start justify-between">

        <div className="flex-1 min-w-0">

          <p className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 truncate">
            {title}
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1.5 sm:mt-3 lg:mt-4 break-words">
            {prefix}
            {value.toFixed(decimals)}
            {suffix}
          </h1>

          {subText && (
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">
              {subText}
            </p>
          )}

          <div className="mt-3 sm:mt-5 lg:mt-6">

            <div className="flex justify-between mb-1.5 sm:mb-2">

              <span className="text-[11px] sm:text-xs text-gray-400">
                Performance
              </span>

              <span className="text-[11px] sm:text-xs text-gray-300">
                {change}
              </span>

            </div>

            <div className="h-1.5 sm:h-2 bg-black/20 rounded-full overflow-hidden">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "82%" }}
                transition={{
                  duration: 1.2,
                }}
                className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-emerald-400
                to-cyan-400
                "
              />

            </div>

          </div>

          <div
            className="
            mt-3 sm:mt-4 lg:mt-5
            inline-flex
            items-center
            px-2.5
            sm:px-3
            py-1
            sm:py-1.5
            rounded-lg
            sm:rounded-xl
            bg-emerald-500/15
          "
          >
            <p className="text-emerald-400 text-[11px] sm:text-xs lg:text-sm font-medium">
              ↑ {change}
            </p>
          </div>

        </div>

        <div
          className="
          w-10
          h-10
          sm:w-14
          sm:h-14
          lg:w-16
          lg:h-16
          rounded-xl
          sm:rounded-2xl
          bg-white/10
          backdrop-blur-xl
          flex
          items-center
          justify-center
          shadow-lg
          shrink-0
          ml-3
        "
        >
          {icon}
        </div>

      </div>

    </motion.div>
  );
}

export default KPICard;






// import { motion } from "framer-motion";

// type KPICardProps = {
//   title: string;
//   value: number;
//   suffix?: string;
//   prefix?: string;
//   decimals?: number;
//   change: string;
//   icon: React.ReactNode;
//   color: string;
// };

// function KPICard({
//   title,
//   value,
//   suffix = "",
//   prefix = "",
//   decimals = 0,
//   change,
//   icon,
//   color,
// }: KPICardProps) {
//   return (
//     <motion.div
//       initial={{
//         opacity: 0,
//         y: 25,
//       }}
//       animate={{
//         opacity: 1,
//         y: 0,
//       }}
//       whileHover={{
//         y: -10,
//         scale: 1.02,
//       }}
//       transition={{
//         duration: 0.35,
//       }}
//       className={`
//         ${color}
//         relative
//         overflow-hidden
//         rounded-3xl
//         p-7
//         shadow-xl
//         border border-white/5
//         hover:border-white/15
//         transition-all
//         duration-300
//       `}
//     >
//       {/* Accent Bar */}
//       <div className="absolute top-0 left-0 w-full h-1 bg-white/30" />

//       {/* Background Glow */}
//       <div
//         className="
//         absolute
//         -top-10
//         -right-10
//         w-40
//         h-40
//         rounded-full
//         bg-white/5
//         blur-3xl
//       "
//       />

//       <div className="relative flex items-start justify-between">

//         {/* LEFT */}
//         <div className="flex-1">

//           <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
//             {title}
//           </p>

//           <h1 className="text-4xl font-bold text-white mt-4">
//             {prefix}
//             {value.toFixed(decimals)}
//             {suffix}
//           </h1>

//           {/* Progress */}
//           <div className="mt-6">

//             <div className="flex justify-between mb-2">
//               <span className="text-xs text-gray-400">
//                 Performance
//               </span>

//               <span className="text-xs text-gray-300">
//                 {change}
//               </span>
//             </div>

//             <div className="h-2 bg-black/20 rounded-full overflow-hidden">

//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{ width: "82%" }}
//                 transition={{
//                   duration: 1.2,
//                 }}
//                 className="
//                 h-full
//                 rounded-full
//                 bg-gradient-to-r
//                 from-emerald-400
//                 to-cyan-400
//                 "
//               />

//             </div>

//           </div>

//           {/* Change */}
//           <div
//             className="
//             mt-5
//             inline-flex
//             items-center
//             px-3
//             py-1.5
//             rounded-xl
//             bg-emerald-500/15
//           "
//           >
//             <p className="text-emerald-400 text-sm font-medium">
//               ↑ {change}
//             </p>
//           </div>

//         </div>

//         {/* RIGHT */}
//         <div
//           className="
//           w-16
//           h-16
//           rounded-2xl
//           bg-white/10
//           backdrop-blur-xl
//           flex
//           items-center
//           justify-center
//           shadow-lg
//         "
//         >
//           {icon}
//         </div>

//       </div>
//     </motion.div>
//   );
// }

// export default KPICard;