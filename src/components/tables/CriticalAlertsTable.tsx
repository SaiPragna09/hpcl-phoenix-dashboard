





import { motion } from "framer-motion";
import { Eye, CheckCircle2 } from "lucide-react";

const alerts = [
  {
    id: "ALT-1001",
    equipment: "FCCU Reactor",
    category: "Temperature",
    severity: "Critical",
    engineer: "Rajesh Kumar",
    status: "Active",
    time: "10:42 AM",
  },
  {
    id: "ALT-1002",
    equipment: "Pump P-101",
    category: "Vibration",
    severity: "High",
    engineer: "Anil Sharma",
    status: "Investigating",
    time: "10:30 AM",
  },
  {
    id: "ALT-1003",
    equipment: "Hydrogen Plant",
    category: "Gas Leak",
    severity: "Critical",
    engineer: "Vikram Rao",
    status: "Emergency",
    time: "10:20 AM",
  },
  {
    id: "ALT-1004",
    equipment: "Boiler-02",
    category: "Pressure",
    severity: "Medium",
    engineer: "Kiran Reddy",
    status: "Resolved",
    time: "09:55 AM",
  },
];

function severityColor(level: string) {
  switch (level) {
    case "Critical":
      return "bg-red-500/20 text-red-300";

    case "High":
      return "bg-orange-500/20 text-orange-300";

    case "Medium":
      return "bg-yellow-500/20 text-yellow-300";

    default:
      return "bg-emerald-500/20 text-emerald-300";
  }
}

function statusColor(status: string) {
  switch (status) {
    case "Emergency":
      return "bg-red-500/20 text-red-300";

    case "Active":
      return "bg-orange-500/20 text-orange-300";

    case "Investigating":
      return "bg-cyan-500/20 text-cyan-300";

    default:
      return "bg-emerald-500/20 text-emerald-300";
  }
}

function CriticalAlertsTable() {
  return (
    <div className="bg-[#1F232A] border border-[#2A2F38] rounded-3xl overflow-hidden shadow-2xl">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-[#262B35]">

            <tr>

              <th className="text-left p-5 text-slate-300">
                Alert ID
              </th>

              <th className="text-left p-5 text-slate-300">
                Equipment
              </th>

              <th className="text-left p-5 text-slate-300">
                Category
              </th>

              <th className="text-left p-5 text-slate-300">
                Severity
              </th>

              <th className="text-left p-5 text-slate-300">
                Engineer
              </th>

              <th className="text-left p-5 text-slate-300">
                Status
              </th>

              <th className="text-left p-5 text-slate-300">
                Time
              </th>

              <th className="text-center p-5 text-slate-300">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {alerts.map((alert, index) => (

              <motion.tr
                key={alert.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                className="border-t border-[#313643] hover:bg-[#2B313C] transition-all duration-300"
              >

                <td className="p-5 text-cyan-300 font-semibold">
                  {alert.id}
                </td>

                <td className="p-5 text-white">
                  {alert.equipment}
                </td>

                <td className="p-5 text-slate-300">
                  {alert.category}
                </td>

                <td className="p-5">

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold ${severityColor(
                      alert.severity
                    )}`}
                  >
                    {alert.severity}
                  </span>

                </td>

                <td className="p-5 text-slate-300">
                  {alert.engineer}
                </td>

                <td className="p-5">

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold ${statusColor(
                      alert.status
                    )}`}
                  >
                    {alert.status}
                  </span>

                </td>

                <td className="p-5 text-zinc-400">
                  {alert.time}
                </td>

                <td className="p-5">

                  <div className="flex justify-center gap-3">

                    <button className="bg-cyan-600/20 hover:bg-cyan-600 p-2.5 rounded-xl transition-all duration-300">
                      <Eye
                        size={18}
                        className="text-cyan-300 hover:text-white"
                      />
                    </button>

                    <button className="bg-emerald-600/20 hover:bg-emerald-600 p-2.5 rounded-xl transition-all duration-300">
                      <CheckCircle2
                        size={18}
                        className="text-emerald-300 hover:text-white"
                      />
                    </button>

                  </div>

                </td>

              </motion.tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CriticalAlertsTable;

// import { motion } from "framer-motion";
// import { Eye, CheckCircle2 } from "lucide-react";

// const alerts = [
//   {
//     id: "ALT-1001",
//     equipment: "FCCU Reactor",
//     category: "Temperature",
//     severity: "Critical",
//     engineer: "Rajesh Kumar",
//     status: "Active",
//     time: "10:42 AM",
//   },
//   {
//     id: "ALT-1002",
//     equipment: "Pump P-101",
//     category: "Vibration",
//     severity: "High",
//     engineer: "Anil Sharma",
//     status: "Investigating",
//     time: "10:30 AM",
//   },
//   {
//     id: "ALT-1003",
//     equipment: "Hydrogen Plant",
//     category: "Gas Leak",
//     severity: "Critical",
//     engineer: "Vikram Rao",
//     status: "Emergency",
//     time: "10:20 AM",
//   },
//   {
//     id: "ALT-1004",
//     equipment: "Boiler-02",
//     category: "Pressure",
//     severity: "Medium",
//     engineer: "Kiran Reddy",
//     status: "Resolved",
//     time: "09:55 AM",
//   },
// ];

// function severityColor(level: string) {
//   switch (level) {
//     case "Critical":
//       return "bg-red-500/20 text-red-300";

//     case "High":
//       return "bg-orange-500/20 text-orange-300";

//     case "Medium":
//       return "bg-yellow-500/20 text-yellow-300";

//     default:
//       return "bg-emerald-500/20 text-emerald-300";
//   }
// }

// function statusColor(status: string) {
//   switch (status) {
//     case "Emergency":
//       return "bg-red-500/20 text-red-300";

//     case "Active":
//       return "bg-orange-500/20 text-orange-300";

//     case "Investigating":
//       return "bg-cyan-500/20 text-cyan-300";

//     default:
//       return "bg-emerald-500/20 text-emerald-300";
//   }
// }

// function CriticalAlertsTable() {
//   return (
//     <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">

//       <div className="overflow-x-auto">

//         <table className="w-full">

//           <thead className="bg-slate-800">

//             <tr>

//               <th className="text-left p-5 text-slate-300">
//                 Alert ID
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Equipment
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Category
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Severity
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Engineer
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Status
//               </th>

//               <th className="text-left p-5 text-slate-300">
//                 Time
//               </th>

//               <th className="text-center p-5 text-slate-300">
//                 Actions
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {alerts.map((alert, index) => (

//               <motion.tr
//                 key={alert.id}
//                 initial={{
//                   opacity: 0,
//                   y: 20,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 transition={{
//                   delay: index * 0.08,
//                 }}
//                 className="border-t border-slate-800 hover:bg-slate-800/50 transition"
//               >

//                 <td className="p-5 text-cyan-300 font-semibold">
//                   {alert.id}
//                 </td>

//                 <td className="p-5 text-white">
//                   {alert.equipment}
//                 </td>

//                 <td className="p-5 text-slate-300">
//                   {alert.category}
//                 </td>

//                 <td className="p-5">

//                   <span
//                     className={`px-4 py-1 rounded-full text-sm font-semibold ${severityColor(
//                       alert.severity
//                     )}`}
//                   >
//                     {alert.severity}
//                   </span>

//                 </td>

//                 <td className="p-5 text-slate-300">
//                   {alert.engineer}
//                 </td>

//                 <td className="p-5">

//                   <span
//                     className={`px-4 py-1 rounded-full text-sm font-semibold ${statusColor(
//                       alert.status
//                     )}`}
//                   >
//                     {alert.status}
//                   </span>

//                 </td>

//                 <td className="p-5 text-slate-400">
//                   {alert.time}
//                 </td>

//                 <td className="p-5">

//                   <div className="flex justify-center gap-3">

//                     <button className="bg-cyan-600 hover:bg-cyan-500 p-2 rounded-xl transition">
//                       <Eye
//                         size={18}
//                         className="text-white"
//                       />
//                     </button>

//                     <button className="bg-emerald-600 hover:bg-emerald-500 p-2 rounded-xl transition">
//                       <CheckCircle2
//                         size={18}
//                         className="text-white"
//                       />
//                     </button>

//                   </div>

//                 </td>

//               </motion.tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

// export default CriticalAlertsTable;