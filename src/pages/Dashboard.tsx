import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable";

import ProductionTrendChart from "../components/charts/ProductionTrendChart";
import DepartmentBarChart from "../components/charts/DepartmentBarChart";
import EnergyPieChart from "../components/charts/EnergyPieChart";
import EfficiencyGauge from "../components/charts/EfficiencyGauge";
import SafetyGauge from "../components/charts/SafetyGauge";

import RecentAlertsTable from "../components/tables/RecentAlertsTable";

import MainLayout from "../components/layout/MainLayout";
import KPICard from "../components/cards/KPICard";
import StatusStrip from "../components/cards/StatusStrip";
import FilterBar from "../components/header/FilterBar";
import ActivityTimeline from "../components/cards/ActivityTimeline";


import {
  Factory,
  Gauge,
  Clock3,
  Zap,
  Shield,
  IndianRupee,
} from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const exportReport = () => {
  alert("Export button clicked");

  try {
    const doc = new jsPDF();

    doc.text(
      "Hello HPCL",
      20,
      20
    );

    doc.save("test.pdf");

    alert("PDF saved!");
  }
  catch (error) {
    console.log(error);
    alert("ERROR");
  }
};


function Dashboard() {
  return (
    <MainLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* OVERVIEW */}
        <motion.section variants={itemVariants}>
          <FilterBar />

          <div className="mb-6 sm:mb-10">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Refinery Overview
            </h1>

            <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
              HPCL Visakh Refinery Operations Analytics
            </p>
          </div>

          {/* KPI CARDS */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-3 sm:gap-5 lg:gap-6">
            <KPICard
              title="Production"
              value={1.25}
              decimals={2}
              suffix="M Tons"
              change="8.4%"
              icon={<Factory size={28} className="text-cyan-400" />}
              color="bg-[#283748]"
            />

            <KPICard
              title="Efficiency"
              value={94.6}
              decimals={1}
              suffix="%"
              change="2.1%"
              icon={<Gauge size={28} className="text-violet-400" />}
              color="bg-[#3A3346]"
            />

            <KPICard
              title="Downtime"
              value={15}
              suffix=" hrs"
              change="1.8%"
              icon={<Clock3 size={28} className="text-red-400" />}
              color="bg-[#412F36]"
            />

            <KPICard
              title="Energy"
              value={24}
              suffix=" MW"
              change="4.3%"
              icon={<Zap size={28} className="text-amber-400" />}
              color="bg-[#42372C]"
            />

            <KPICard
              title="Safety Score"
              value={99.2}
              decimals={1}
              suffix="%"
              change="1.1%"
              icon={<Shield size={28} className="text-emerald-400" />}
              color="bg-[#2E4137]"
            />

            <KPICard
              title="Revenue"
              value={45}
              prefix="₹"
              suffix=" Cr"
              change="5.7%"
              icon={<IndianRupee size={28} className="text-orange-300" />}
              color="bg-[#40333D]"
            />
          </div>

          <StatusStrip />
        </motion.section>

        {/* PRODUCTION TREND */}
        <motion.section
          variants={itemVariants}
          className="mt-8 sm:mt-14"
        >
          <div className="mb-4 sm:mb-7">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white">
              Production Analytics
            </h2>

            <p className="text-gray-400 text-xs sm:text-sm mt-0.5 sm:mt-1">
              Production trends and departmental performance
            </p>
          </div>

          <ProductionTrendChart />
        </motion.section>

        {/* GAUGES */}
        <motion.section
          variants={itemVariants}
          className="grid lg:grid-cols-2 grid-cols-1 gap-4 sm:gap-8 mt-8 sm:mt-14"
        >
          <EfficiencyGauge />
          <SafetyGauge />
        </motion.section>

        {/* BAR + PIE */}
        <motion.section
          variants={itemVariants}
          className="grid lg:grid-cols-2 grid-cols-1 gap-4 sm:gap-8 mt-8 sm:mt-14"
        >
          <DepartmentBarChart />
          <EnergyPieChart />
        </motion.section>

        {/* ALERTS + TIMELINE */}
        <motion.section
          variants={itemVariants}
          className="grid lg:grid-cols-2 grid-cols-1 gap-4 sm:gap-8 mt-8 sm:mt-14"
        >
          <RecentAlertsTable />
          <ActivityTimeline />
        </motion.section>

        {/* EXPORT REPORT */}
        <motion.section
          variants={itemVariants}
          className="mt-8 sm:mt-14 mb-6 sm:mb-10 flex justify-center"
        >
          <button
            onClick={exportReport}
            className="
            px-8
            py-4
            rounded-3xl
            bg-orange-500
            hover:bg-orange-400
            text-white
            font-semibold
            shadow-xl
            transition-all
            duration-300
          "
          >
            Export Full Report
          </button>
        </motion.section>
      </motion.div>
    </MainLayout>
  );
}

export default Dashboard;
