import MainLayout from "../components/layout/MainLayout";

import AlertsKPICards from "../components/cards/AlertsKPICards";

import LiveAlertFeed from "../components/tables/LiveAlertFeed";
import CriticalAlertsTable from "../components/tables/CriticalAlertsTable";

import AlertTrendChart from "../components/charts/AlertTrendChart";

import EmergencyTimeline from "../components/cards/EmergencyTimeline";
import AlertConfigurationCard from "../components/cards/AlertConfigurationCard";

import OperationsStatusHeader from "../components/cards/OperationsStatusHeader";
import RefineryStatusGrid from "../components/cards/RefineryStatusGrid";

function Alerts() {
  return (
    <MainLayout>

      {/* Header */}
      <div className="mb-6 sm:mb-10">

        <OperationsStatusHeader />

      </div>
      {/* <div className="mt-10">

        <h2 className="text-2xl font-bold text-cyan-100 mb-6">
          Refinery Unit Status
        </h2>

        <RefineryStatusGrid />

      </div> */}

      {/* KPI Cards */}
      <AlertsKPICards />

{/* Live Feed + Trend */}
<div className="grid lg:grid-cols-7 grid-cols-1 gap-4 sm:gap-8 mt-8 sm:mt-14">

  {/* Live Feed */}
  <div className="lg:col-span-4">

    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-300 mb-4 sm:mb-6">
      Live Alert Feed
    </h2>

    <LiveAlertFeed />

  </div>

  {/* Alert Trend */}
  <div className="lg:col-span-3">

    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-200 mb-4 sm:mb-6">
      Alert Trends
    </h2>

    <AlertTrendChart />

  </div>

</div>
      <div className="mt-6 sm:mt-10">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6">
          Refinery Unit Status
        </h2>

        <RefineryStatusGrid />

      </div>
      {/* Critical Alerts */}
      <div className="mt-8 sm:mt-14">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-300 mb-4 sm:mb-6">
          Critical Alerts
        </h2>

        <CriticalAlertsTable />

      </div>

      {/* Bottom Cards */}

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 mt-8 sm:mt-14 mb-6 sm:mb-10">

        <div>

          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-200 mb-4 sm:mb-6">
            Emergency Response Timeline
          </h2>

          <EmergencyTimeline />

        </div>

        <div>

          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-300 mb-4 sm:mb-6">
            Alert Configuration
          </h2>

          <AlertConfigurationCard />

        </div>

      </div>

    </MainLayout>
  );
}

export default Alerts;