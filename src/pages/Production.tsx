
import MainLayout from "../components/layout/MainLayout";

import KPICard from "../components/cards/KPICard";
import ProductionFilterBar from "../components/header/ProductionFilterBar";
import ProductionStatusStrip from "../components/cards/ProductionStatusStrip";

import MaintenanceCountdownCard from "../components/cards/MaintenanceCountdownCard";
import TargetTrackerCard from "../components/cards/TargetTrackerCard";
import AutoRefreshCard from "../components/cards/AutoRefreshCard";

import CapacityUtilizationBars from "../components/charts/CapacityUtilizationBars";
import ProductionHeatmap from "../components/charts/ProductionHeatmap";

import UnitOverviewGrid from "../components/tables/UnitOverviewGrid";
import RealTimeEventFeed from "../components/tables/RealTimeEventFeed";

import {
  Factory,
  Package,
  Gauge,
  Shield,
} from "lucide-react";

import { motion } from "framer-motion";

import { useProduction } from "../context/ProductionContext";

import { dailyData } from "../data/dailyProductionData";
import { weeklyData } from "../data/weeklyProductionData";
import { monthlyData } from "../data/monthlyProductionData";

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: (delay: number) => ({
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      delay,
    },
  }),
};

function Production() {

  const { selectedPeriod } = useProduction();

  const currentData =
    selectedPeriod === "daily"
      ? dailyData
      : selectedPeriod === "weekly"
      ? weeklyData
      : monthlyData;

  return (
    <MainLayout>

      <ProductionFilterBar />

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="mb-6 sm:mb-10"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          Production Analytics
        </h1>

        <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
          Real-time refinery operations and unit performance
        </p>
      </motion.div>

      <motion.div
        custom={0.2}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="grid lg:grid-cols-4 md:grid-cols-2 gap-3 sm:gap-5 lg:gap-6"
      >

        <KPICard
          title="Crude Input"
          value={currentData.crudeInput}
          decimals={2}
          suffix=" M Tons"
          change="6.2%"
          icon={<Factory size={28} className="text-cyan-400" />}
          color="bg-gradient-to-br from-[#1E3A5F] to-[#1E293B]"
        />

        <KPICard
          title="Output"
          value={currentData.output}
          decimals={2}
          suffix=" M Tons"
          change="8.4%"
          icon={<Package size={28} className="text-violet-400" />}
          color="bg-gradient-to-br from-[#3F2D56] to-[#1E293B]"
        />

        <KPICard
          title="Throughput"
          value={currentData.throughput}
          decimals={1}
          suffix="%"
          change="2.1%"
          icon={<Gauge size={28} className="text-orange-400" />}
          color="bg-gradient-to-br from-[#5A4024] to-[#1E293B]"
        />

        <KPICard
          title="Availability"
          value={currentData.availability}
          decimals={1}
          suffix="%"
          change="1.4%"
          icon={<Shield size={28} className="text-emerald-400" />}
          color="bg-gradient-to-br from-[#204036] to-[#1E293B]"
        />

      </motion.div>

      <motion.div
        custom={0.4}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="mt-8"
      >
        <ProductionStatusStrip />
      </motion.div>

      <motion.div
        custom={0.6}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="grid lg:grid-cols-3 gap-4 sm:gap-8 mt-6 sm:mt-10"
      >

        <MaintenanceCountdownCard />

        <TargetTrackerCard />

        <AutoRefreshCard />

      </motion.div>

      <motion.div
        custom={0.8}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14"
      >

        <CapacityUtilizationBars />

        <ProductionHeatmap />

      </motion.div>

      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="mt-8 sm:mt-14"
      >

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 sm:mb-6">
          Unit Overview
        </h2>

        <UnitOverviewGrid />

      </motion.div>

      <motion.div
        custom={1.2}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="mt-8 sm:mt-14 mb-6 sm:mb-10"
      >

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 sm:mb-6">
          Real-Time Event Feed
        </h2>

        <RealTimeEventFeed />

      </motion.div>

    </MainLayout>
  );
}

export default Production;




















// import MainLayout from "../components/layout/MainLayout";

// import KPICard from "../components/cards/KPICard";
// import ProductionFilterBar from "../components/header/ProductionFilterBar";
// import ProductionStatusStrip from "../components/cards/ProductionStatusStrip";

// import MaintenanceCountdownCard from "../components/cards/MaintenanceCountdownCard";
// import TargetTrackerCard from "../components/cards/TargetTrackerCard";
// import AutoRefreshCard from "../components/cards/AutoRefreshCard";

// import CapacityUtilizationBars from "../components/charts/CapacityUtilizationBars";
// import ProductionHeatmap from "../components/charts/ProductionHeatmap";

// import UnitOverviewGrid from "../components/tables/UnitOverviewGrid";
// import RealTimeEventFeed from "../components/tables/RealTimeEventFeed";

// import {
//   Factory,
//   Package,
//   Gauge,
//   Shield,
// } from "lucide-react";

// import { useProduction } from "../context/ProductionContext";

// import { dailyData } from "../data/dailyProductionData";
// import { weeklyData } from "../data/weeklyProductionData";
// import { monthlyData } from "../data/monthlyProductionData";

// function Production() {

//   const { selectedPeriod } = useProduction();

//   const currentData =
//     selectedPeriod === "daily"
//       ? dailyData
//       : selectedPeriod === "weekly"
//       ? weeklyData
//       : monthlyData;

//   return (
//     <MainLayout>

//       <ProductionFilterBar />

//       {/* Header */}
//       <div className="mb-10">

//         <h1 className="text-4xl font-bold text-white">
//           Production Analytics
//         </h1>

//         <p className="text-gray-400 mt-2">
//           Real-time refinery operations and unit performance
//         </p>

//       </div>

//       {/* KPI Cards */}
//       <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

//         <KPICard
//           title="Crude Input"
//           value={currentData.crudeInput}
//           decimals={2}
//           suffix=" M Tons"
//           change="6.2%"
//           icon={<Factory size={28} className="text-cyan-400" />}
//           color="bg-gradient-to-br from-[#1E3A5F] to-[#1E293B]"
//         />

//         <KPICard
//           title="Output"
//           value={currentData.output}
//           decimals={2}
//           suffix=" M Tons"
//           change="8.4%"
//           icon={<Package size={28} className="text-violet-400" />}
//           color="bg-gradient-to-br from-[#3F2D56] to-[#1E293B]"
//         />

//         <KPICard
//           title="Throughput"
//           value={currentData.throughput}
//           decimals={1}
//           suffix="%"
//           change="2.1%"
//           icon={<Gauge size={28} className="text-orange-400" />}
//           color="bg-gradient-to-br from-[#5A4024] to-[#1E293B]"
//         />

//         <KPICard
//           title="Availability"
//           value={currentData.availability}
//           decimals={1}
//           suffix="%"
//           change="1.4%"
//           icon={<Shield size={28} className="text-emerald-400" />}
//           color="bg-gradient-to-br from-[#204036] to-[#1E293B]"
//         />

//       </div>

//       {/* Status Strip */}
//       <div className="mt-8">
//         <ProductionStatusStrip />
//       </div>

//       {/* Premium Cards */}
//       <div className="grid lg:grid-cols-3 gap-8 mt-10">

//         <MaintenanceCountdownCard />

//         <TargetTrackerCard />

//         <AutoRefreshCard />

//       </div>

//       {/* Capacity + Heatmap */}
//       <div className="grid lg:grid-cols-2 gap-8 mt-14">

//         <CapacityUtilizationBars />

//         <ProductionHeatmap />

//       </div>

//       {/* Unit Overview */}
//       <div className="mt-14">

//         <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
//           Unit Overview
//         </h2>

//         <UnitOverviewGrid />

//       </div>

//       {/* Event Feed */}
//       <div className="mt-14 mb-10">

//         <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
//           Real-Time Event Feed
//         </h2>

//         <RealTimeEventFeed />

//       </div>

//     </MainLayout>
//   );
// }

// export default Production;

