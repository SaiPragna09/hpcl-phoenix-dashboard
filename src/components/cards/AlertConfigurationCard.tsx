import { useState } from "react";
import { motion } from "framer-motion";
import {
  Thermometer,
  Gauge,
  Activity,
  Bell,
  Mail,
  ShieldAlert,
  Save,
} from "lucide-react";

function AlertConfigurationCard() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [shutdown, setShutdown] = useState(false);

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
      className="bg-[#1F232A] border border-[#2A2F38] rounded-3xl p-7 shadow-2xl"
    >

      <h2 className="text-2xl font-bold text-white mb-8">
        Alert Configuration
      </h2>

      <div className="space-y-6">

        {/* Temperature */}

        <div className="flex justify-between items-center rounded-2xl border border-[#313643] bg-[#262B35] p-4 hover:bg-[#2B313C] transition-all">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-red-500/15 flex items-center justify-center">
              <Thermometer
                className="text-red-400"
                size={22}
              />
            </div>

            <div>

              <h3 className="text-white font-semibold">
                Temperature Threshold
              </h3>

              <p className="text-zinc-400 text-sm">
                Reactor shutdown warning
              </p>

            </div>

          </div>

          <span className="text-red-300 font-bold">
            450°C
          </span>

        </div>

        {/* Pressure */}

        <div className="flex justify-between items-center rounded-2xl border border-[#313643] bg-[#262B35] p-4 hover:bg-[#2B313C] transition-all">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center">
              <Gauge
                className="text-orange-400"
                size={22}
              />
            </div>

            <div>

              <h3 className="text-white font-semibold">
                Pressure Threshold
              </h3>

              <p className="text-zinc-400 text-sm">
                Boiler & Pipeline Monitoring
              </p>

            </div>

          </div>

          <span className="text-orange-300 font-bold">
            250 PSI
          </span>

        </div>

        {/* Vibration */}

        <div className="flex justify-between items-center rounded-2xl border border-[#313643] bg-[#262B35] p-4 hover:bg-[#2B313C] transition-all">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-cyan-500/15 flex items-center justify-center">
              <Activity
                className="text-cyan-400"
                size={22}
              />
            </div>

            <div>

              <h3 className="text-white font-semibold">
                Vibration Threshold
              </h3>

              <p className="text-zinc-400 text-sm">
                Rotating Equipment Monitoring
              </p>

            </div>

          </div>

          <span className="text-cyan-300 font-bold">
            8.5 mm/s
          </span>

        </div>

        <hr className="border-[#313643]" />

        {/* Email */}

        <div className="flex justify-between items-center rounded-xl p-2">

          <div className="flex gap-4 items-center">

            <Mail
              className="text-emerald-400"
              size={22}
            />

            <span className="text-white font-medium">
              Email Notifications
            </span>

          </div>

          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={() =>
              setEmailAlerts(!emailAlerts)
            }
            className="w-5 h-5 accent-emerald-500"
          />

        </div>

        {/* SMS */}

        <div className="flex justify-between items-center rounded-xl p-2">

          <div className="flex gap-4 items-center">

            <Bell
              className="text-amber-400"
              size={22}
            />

            <span className="text-white font-medium">
              SMS Alerts
            </span>

          </div>

          <input
            type="checkbox"
            checked={smsAlerts}
            onChange={() =>
              setSmsAlerts(!smsAlerts)
            }
            className="w-5 h-5 accent-amber-500"
          />

        </div>

        {/* Shutdown */}

        <div className="flex justify-between items-center rounded-xl p-2">

          <div className="flex gap-4 items-center">

            <ShieldAlert
              className="text-red-400"
              size={22}
            />

            <span className="text-white font-medium">
              Auto Emergency Shutdown
            </span>

          </div>

          <input
            type="checkbox"
            checked={shutdown}
            onChange={() =>
              setShutdown(!shutdown)
            }
            className="w-5 h-5 accent-red-500"
          />

        </div>

        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="w-full mt-8 bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 rounded-xl py-4 text-white font-semibold flex items-center justify-center gap-3 shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
        >

          <Save size={20} />

          Save Configuration

        </motion.button>

      </div>

    </motion.div>
  );
}

export default AlertConfigurationCard;







// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Thermometer,
//   Gauge,
//   Activity,
//   Bell,
//   Mail,
//   ShieldAlert,
//   Save,
// } from "lucide-react";

// function AlertConfigurationCard() {
//   const [emailAlerts, setEmailAlerts] = useState(true);
//   const [smsAlerts, setSmsAlerts] = useState(true);
//   const [shutdown, setShutdown] = useState(false);

//   return (
//     <motion.div
//       initial={{
//         opacity: 0,
//         y: 20,
//       }}
//       animate={{
//         opacity: 1,
//         y: 0,
//       }}
//       className="bg-slate-900 border border-slate-800 rounded-3xl p-7 shadow-xl"
//     >

//       <h2 className="text-2xl font-bold text-white mb-8">
//         Alert Configuration
//       </h2>

//       <div className="space-y-6">

//         {/* Temperature */}

//         <div className="flex justify-between items-center">

//           <div className="flex items-center gap-4">

//             <Thermometer
//               className="text-red-400"
//               size={24}
//             />

//             <div>

//               <h3 className="text-white font-semibold">
//                 Temperature Threshold
//               </h3>

//               <p className="text-slate-400 text-sm">
//                 Reactor shutdown warning
//               </p>

//             </div>

//           </div>

//           <span className="text-red-300 font-semibold">
//             450°C
//           </span>

//         </div>

//         {/* Pressure */}

//         <div className="flex justify-between items-center">

//           <div className="flex items-center gap-4">

//             <Gauge
//               className="text-orange-400"
//               size={24}
//             />

//             <div>

//               <h3 className="text-white font-semibold">
//                 Pressure Threshold
//               </h3>

//               <p className="text-slate-400 text-sm">
//                 Boiler & pipeline monitoring
//               </p>

//             </div>

//           </div>

//           <span className="text-orange-300 font-semibold">
//             250 PSI
//           </span>

//         </div>

//         {/* Vibration */}

//         <div className="flex justify-between items-center">

//           <div className="flex items-center gap-4">

//             <Activity
//               className="text-cyan-400"
//               size={24}
//             />

//             <div>

//               <h3 className="text-white font-semibold">
//                 Vibration Threshold
//               </h3>

//               <p className="text-slate-400 text-sm">
//                 Rotating equipment monitoring
//               </p>

//             </div>

//           </div>

//           <span className="text-cyan-300 font-semibold">
//             8.5 mm/s
//           </span>

//         </div>

//         <hr className="border-slate-700" />

//         {/* Email */}

//         <div className="flex justify-between items-center">

//           <div className="flex gap-4 items-center">

//             <Mail
//               className="text-emerald-400"
//               size={22}
//             />

//             <span className="text-white">
//               Email Notifications
//             </span>

//           </div>

//           <input
//             type="checkbox"
//             checked={emailAlerts}
//             onChange={() =>
//               setEmailAlerts(!emailAlerts)
//             }
//             className="w-5 h-5 accent-emerald-500"
//           />

//         </div>

//         {/* SMS */}

//         <div className="flex justify-between items-center">

//           <div className="flex gap-4 items-center">

//             <Bell
//               className="text-amber-400"
//               size={22}
//             />

//             <span className="text-white">
//               SMS Alerts
//             </span>

//           </div>

//           <input
//             type="checkbox"
//             checked={smsAlerts}
//             onChange={() =>
//               setSmsAlerts(!smsAlerts)
//             }
//             className="w-5 h-5 accent-amber-500"
//           />

//         </div>

//         {/* Shutdown */}

//         <div className="flex justify-between items-center">

//           <div className="flex gap-4 items-center">

//             <ShieldAlert
//               className="text-red-400"
//               size={22}
//             />

//             <span className="text-white">
//               Auto Emergency Shutdown
//             </span>

//           </div>

//           <input
//             type="checkbox"
//             checked={shutdown}
//             onChange={() =>
//               setShutdown(!shutdown)
//             }
//             className="w-5 h-5 accent-red-500"
//           />

//         </div>

//         <motion.button
//           whileHover={{
//             scale: 1.03,
//           }}
//           whileTap={{
//             scale: 0.97,
//           }}
//           className="w-full mt-8 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:opacity-90 rounded-xl py-4 text-white font-semibold flex items-center justify-center gap-3"
//         >

//           <Save size={20} />

//           Save Configuration

//         </motion.button>

//       </div>

//     </motion.div>
//   );
// }

// export default AlertConfigurationCard;