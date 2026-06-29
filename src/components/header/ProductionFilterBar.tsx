
import { useState } from "react";
import {
  CalendarDays,
  Download,
  Search,
} from "lucide-react";

import { useProduction } from "../../context/ProductionContext";

import { dailyData } from "../../data/dailyProductionData";
import { weeklyData } from "../../data/weeklyProductionData";
import { monthlyData } from "../../data/monthlyProductionData";

import { dailyCapacityData } from "../../data/dailyCapacityData";
import { weeklyCapacityData } from "../../data/weeklyCapacityData";
import { monthlyCapacityData } from "../../data/monthlyCapacityData";

import { dailyEventsData } from "../../data/dailyEventsData";
import { weeklyEventsData } from "../../data/weeklyEventsData";
import { monthlyEventsData } from "../../data/monthlyEventsData";

function ProductionFilterBar() {
  const { selectedPeriod, setSelectedPeriod } =
    useProduction();

  const [unit, setUnit] = useState("All Units");
  const [search, setSearch] = useState("");

  const exportCSV = () => {

    const currentData =
      selectedPeriod === "daily"
        ? {
            kpi: dailyData,
            capacity: dailyCapacityData,
            events: dailyEventsData,
          }
        : selectedPeriod === "weekly"
        ? {
            kpi: weeklyData,
            capacity: weeklyCapacityData,
            events: weeklyEventsData,
          }
        : {
            kpi: monthlyData,
            capacity: monthlyCapacityData,
            events: monthlyEventsData,
          };

    const rows = [
      ["HPCL-PHOENIX PRODUCTION REPORT"],
      [],
      ["Period", selectedPeriod.toUpperCase()],
      [],
      ["KPI SUMMARY"],
      ["Metric", "Value"],

      ["Crude Input", `${currentData.kpi.crudeInput} M Tons`],
      ["Output", `${currentData.kpi.output} M Tons`],
      ["Throughput", `${currentData.kpi.throughput}%`],
      ["Availability", `${currentData.kpi.availability}%`],

      [],

      ["CAPACITY UTILIZATION"],
      ["Unit", "Utilization"],

      ...currentData.capacity.map((unit) => [
        unit.name,
        `${unit.value}%`,
      ]),

      [],

      ["EVENT LOG"],
      ["Time", "Message", "Status"],

      ...currentData.events.map((event) => [
        event.time,
        event.message,
        event.type,
      ]),

      [],
      ["Generated On", new Date().toLocaleString()],
    ];

    const csvContent = rows
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `HPCL_PHOENIX_${selectedPeriod}_report.csv`;

    link.click();
  };

  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-6
      shadow-xl
      mb-10
      flex
      flex-wrap
      items-center
      justify-between
      gap-5"
    >
      <div className="flex items-center gap-4">

        <div className="flex gap-3">

          {["daily", "weekly", "monthly"].map((item) => (

            <button
              key={item}
              onClick={() =>
                setSelectedPeriod(
                  item as "daily" | "weekly" | "monthly"
                )
              }
              className={`
              px-5
              py-3
              rounded-2xl
              transition-all
              font-medium
              ${
                selectedPeriod === item
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-black/20 text-gray-300 hover:bg-white/10"
              }
              `}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>

          ))}

        </div>

        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="
          px-5
          py-3
          rounded-2xl
          bg-black/20
          text-gray-300
          outline-none"
        >
          <option>All Units</option>
          <option>CDU</option>
          <option>VDU</option>
          <option>FCCU</option>
          <option>DHDT</option>
          <option>Utilities</option>
        </select>

      </div>

      <div className="flex items-center gap-4">

        <div
          className="
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-black/20"
        >
          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search units..."
            className="
            bg-transparent
            outline-none
            text-white
            placeholder:text-gray-500"
          />
        </div>

        <div
          className="
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-black/20"
        >
          <CalendarDays
            size={18}
            className="text-orange-400"
          />

          <span className="text-gray-300">
            Today
          </span>
        </div>

        <button
          onClick={exportCSV}
          className="
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-emerald-500
          hover:bg-emerald-400
          text-white
          shadow-lg
          transition-all"
        >
          <Download size={18} />

          Export Report
        </button>

      </div>

    </div>
  );
}

export default ProductionFilterBar;












// import { useState } from "react";
// import {
//   CalendarDays,
//   Download,
//   Search,
// } from "lucide-react";

// import { useProduction } from "../../context/ProductionContext";

// function ProductionFilterBar() {
//   const { selectedPeriod, setSelectedPeriod } =
//     useProduction();

//   const [unit, setUnit] = useState("All Units");
//   const [search, setSearch] = useState("");

//   const exportCSV = () => {
//     const rows = [
//       ["Unit", "Production"],
//       ["CDU", "120"],
//       ["VDU", "105"],
//       ["FCCU", "140"],
//       ["DHDT", "95"],
//       ["Utilities", "88"],
//     ];

//     const csvContent = rows
//       .map((row) => row.join(","))
//       .join("\n");

//     const blob = new Blob(
//       [csvContent],
//       {
//         type: "text/csv;charset=utf-8;",
//       }
//     );

//     const url = URL.createObjectURL(blob);

//     const link = document.createElement("a");

//     link.href = url;
//     link.download = "production_report.csv";

//     link.click();
//   };

//   return (
//     <div
//       className="
//       bg-[#353C48]
//       border border-white/5
//       rounded-3xl
//       p-6
//       shadow-xl
//       mb-10
//       flex
//       flex-wrap
//       items-center
//       justify-between
//       gap-5
//       "
//     >
//       {/* LEFT */}
//       <div className="flex items-center gap-4">

//         {/* Daily Weekly Monthly */}
//         <div className="flex gap-3">

//           {["daily", "weekly", "monthly"].map((item) => (
//             <button
//               key={item}
//               onClick={() =>
//                 setSelectedPeriod(
//                   item as "daily" | "weekly" | "monthly"
//                 )
//               }
//               className={`
//                 px-5
//                 py-3
//                 rounded-2xl
//                 transition-all
//                 font-medium
//                 ${
//                   selectedPeriod === item
//                     ? "bg-orange-500 text-white shadow-lg"
//                     : "bg-black/20 text-gray-300 hover:bg-white/10"
//                 }
//               `}
//             >
//               {item.charAt(0).toUpperCase() + item.slice(1)}
//             </button>
//           ))}

//         </div>

//         {/* Unit Selector */}
//         <select
//           value={unit}
//           onChange={(e) => setUnit(e.target.value)}
//           className="
//           px-5
//           py-3
//           rounded-2xl
//           bg-black/20
//           text-gray-300
//           outline-none
//           "
//         >
//           <option>All Units</option>
//           <option>CDU</option>
//           <option>VDU</option>
//           <option>FCCU</option>
//           <option>DHDT</option>
//           <option>Utilities</option>
//         </select>

//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-4">

//         {/* Search */}
//         <div
//           className="
//           flex
//           items-center
//           gap-3
//           px-5
//           py-3
//           rounded-2xl
//           bg-black/20
//           "
//         >
//           <Search
//             size={18}
//             className="text-gray-400"
//           />

//           <input
//             type="text"
//             value={search}
//             onChange={(e) =>
//               setSearch(e.target.value)
//             }
//             placeholder="Search units..."
//             className="
//             bg-transparent
//             outline-none
//             text-white
//             placeholder:text-gray-500
//             "
//           />
//         </div>

//         {/* Date */}
//         <div
//           className="
//           flex
//           items-center
//           gap-3
//           px-5
//           py-3
//           rounded-2xl
//           bg-black/20
//           "
//         >
//           <CalendarDays
//             size={18}
//             className="text-orange-400"
//           />

//           <span className="text-gray-300">
//             Today
//           </span>
//         </div>

//         {/* Export */}
//         <button
//           onClick={exportCSV}
//           className="
//           flex
//           items-center
//           gap-3
//           px-5
//           py-3
//           rounded-2xl
//           bg-emerald-500
//           hover:bg-emerald-400
//           text-white
//           shadow-lg
//           transition-all
//           "
//         >
//           <Download size={18} />

//           Export CSV
//         </button>

//       </div>
//     </div>
//   );
// }

// export default ProductionFilterBar;