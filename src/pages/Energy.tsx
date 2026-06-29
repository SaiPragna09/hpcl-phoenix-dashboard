
import MainLayout from "../components/layout/MainLayout";

import KPICard from "../components/cards/KPICard";

import EnergyTrendChart from "../components/charts/EnergyTrendChart";
import FuelGasPieChart from "../components/charts/FuelGasPieChart";
import SteamUnitBarChart from "../components/charts/SteamUnitBarChart";
import EnergyCostChart from "../components/charts/EnergyCostChart";

import EnergyPerformanceTable from "../components/tables/EnergyPerformanceTable";
import EnergyAlertFeed from "../components/tables/EnergyAlertFeed";

import {
  Zap,
  Flame,
  BatteryCharging,
  Gauge,
} from "lucide-react";

function Energy() {
  return (
    <MainLayout>

      {/* Header */}
      <div className="mb-6 sm:mb-10">

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          Energy Analytics
        </h1>

        <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
          Energy consumption and efficiency monitoring
        </p>

      </div>

      {/* KPI Cards */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-3 sm:gap-5 lg:gap-6">

        <KPICard
          title="Total Energy"
          value={24.8}
          decimals={1}
          suffix=" MW"
          change="4.8%"
          icon={<Zap size={28} className="text-cyan-400" />}
          color="bg-gradient-to-br from-[#1E3A5F] to-[#1E293B]"
        />

        <KPICard
          title="Steam Usage"
          value={13.6}
          decimals={1}
          suffix=" TPH"
          change="2.4%"
          icon={<Flame size={28} className="text-orange-400" />}
          color="bg-gradient-to-br from-[#5A4024] to-[#1E293B]"
        />

        <KPICard
          title="Power Consumption"
          value={18.2}
          decimals={1}
          suffix=" MW"
          change="1.7%"
          icon={
            <BatteryCharging
              size={28}
              className="text-violet-400"
            />
          }
          color="bg-gradient-to-br from-[#3F2D56] to-[#1E293B]"
        />

        <KPICard
          title="Efficiency"
          value={92.7}
          decimals={1}
          suffix="%"
          change="1.1%"
          icon={<Gauge size={28} className="text-emerald-400" />}
          color="bg-gradient-to-br from-[#204036] to-[#1E293B]"
        />

      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14">

        <EnergyTrendChart />

        <FuelGasPieChart />

      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14">

        <SteamUnitBarChart />

        <EnergyCostChart />

      </div>

      {/* Performance Table */}
      <div className="mt-8 sm:mt-14">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 sm:mb-6">
          Energy Performance
        </h2>

        <EnergyPerformanceTable />

      </div>

      {/* Alert Feed */}
      <div className="mt-8 sm:mt-14 mb-6 sm:mb-10">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 sm:mb-6">
          Energy Alerts
        </h2>

        <EnergyAlertFeed />

      </div>

    </MainLayout>
  );
}

export default Energy;
