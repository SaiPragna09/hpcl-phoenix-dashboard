import { useState } from "react";

import MainLayout from "../components/layout/MainLayout";

import KPICard from "../components/cards/KPICard";
import MaintenanceCostCard from "../components/cards/MaintenanceCostCard";

import EquipmentHealthGauge from "../components/charts/EquipmentHealthGauge";
import VibrationTrendChart from "../components/charts/VibrationTrendChart";
import TemperatureTrendChart from "../components/charts/TemperatureTrendChart";
import RemainingUsefulLifeChart from "../components/charts/RemainingUsefulLifeChart";

import MaintenanceScheduleTable from "../components/tables/MaintenanceScheduleTable";
import EquipmentEventFeed from "../components/tables/EquipmentEventFeed";
import EquipmentHealthRanking from "../components/tables/EquipmentHealthRanking";
import CriticalEquipmentAlerts from "../components/tables/CriticalEquipmentAlerts";

import EquipmentKPIDetailsModal from "../components/modals/EquipmentKPIDetailsModal";

import {
  Activity,
  Wrench,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

function Equipment() {
  const [selectedCard, setSelectedCard] =
    useState("");

  return (
    <MainLayout>

      {/* Header */}
      <div className="mb-6 sm:mb-10">

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          Equipment Analytics
        </h1>

        <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
          Asset health monitoring and predictive maintenance
        </p>

      </div>

      {/* KPI Cards */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-3 sm:gap-5 lg:gap-6">

        <div
          onClick={() => setSelectedCard("healthy")}
          className="cursor-pointer"
        >
          <KPICard
            title="Healthy Equipment"
            value={142}
            subText="out of 150 Assets"
            suffix=""
            change="4.2%"
            icon={
              <ShieldCheck
                size={28}
                className="text-emerald-400"
              />
            }
            color="bg-gradient-to-br from-[#204036] to-[#1E293B]"
          />
        </div>

        <div
          onClick={() => setSelectedCard("maintenance")}
          className="cursor-pointer"
        >
          <KPICard
            title="Maintenance Due"
            value={5}
            subText="out of 150 Assets"
            suffix=""
            change="2.1%"
            icon={
              <Wrench
                size={28}
                className="text-orange-400"
              />
            }
            color="bg-gradient-to-br from-[#5A4024] to-[#1E293B]"
          />
        </div>

        <div
          onClick={() => setSelectedCard("critical")}
          className="cursor-pointer"
        >
          <KPICard
            title="Critical Equipment"
            value={3}
            subText="out of 150 Assets"
            suffix=""
            change="-1.5%"
            icon={
              <AlertTriangle
                size={28}
                className="text-red-400"
              />
            }
            color="bg-gradient-to-br from-[#4A1F24] to-[#1E293B]"
          />
        </div>

        <div
          onClick={() => setSelectedCard("availability")}
          className="cursor-pointer"
        >
          <KPICard
            title="Availability"
            value={98.7}
            subText="148 of 150 Available"
            decimals={1}
            suffix="%"
            change="0.8%"
            icon={
              <Activity
                size={28}
                className="text-cyan-400"
              />
            }
            color="bg-gradient-to-br from-[#1E3A5F] to-[#1E293B]"
          />
        </div>

      </div>

      {/* Maintenance Cost */}
      <div className="mt-10">
        <MaintenanceCostCard />
      </div>

      {/* Health + Vibration */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14">

        <EquipmentHealthGauge />

        <VibrationTrendChart />

      </div>

      {/* Temperature + Remaining Useful Life */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14">

        <TemperatureTrendChart />

        <RemainingUsefulLifeChart />

      </div>

      {/* Critical Equipment Alerts */}
      <div className="mt-8 sm:mt-14">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-300 mb-4 sm:mb-6">
          Critical Equipment Alerts
        </h2>

        <CriticalEquipmentAlerts />

      </div>

      {/* Equipment Health Ranking */}
      <div className="mt-8 sm:mt-14">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6">
          Equipment Health Ranking
        </h2>

        <EquipmentHealthRanking />

      </div>

      {/* Maintenance Schedule */}
      <div className="mt-8 sm:mt-14">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6">
          Maintenance Schedule
        </h2>

        <MaintenanceScheduleTable />

      </div>

      {/* Equipment Events */}
      <div className="mt-8 sm:mt-14 mb-6 sm:mb-10">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-violet-100 mb-4 sm:mb-6">
          Equipment Events
        </h2>

        <EquipmentEventFeed />

      </div>

      {/* KPI Details Modal */}
      {selectedCard && (
        <EquipmentKPIDetailsModal
          type={selectedCard}
          onClose={() =>
            setSelectedCard("")
          }
        />
      )}

    </MainLayout>
  );
}

export default Equipment;