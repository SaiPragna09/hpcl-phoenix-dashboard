import KPICard from "./KPICard";

import {
  Siren,
  TriangleAlert,
  ShieldCheck,
  Clock3,
} from "lucide-react";

function AlertsKPICards() {
  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

      <KPICard
        title="Critical Alerts"
        value={7}
        suffix=""
        change="12%"
        subText="Immediate Action Required"
        icon={
          <Siren
            size={30}
            className="text-red-400"
          />
        }
        color="bg-gradient-to-br from-[#4B1F24] via-[#2B1A1E] to-[#1E293B]"
      />

      <KPICard
        title="Active Warnings"
        value={18}
        suffix=""
        change="5%"
        subText="Under Monitoring"
        icon={
          <TriangleAlert
            size={30}
            className="text-amber-400"
          />
        }
        color="bg-gradient-to-br from-[#5A3B16] via-[#2D241A] to-[#1E293B]"
      />

      <KPICard
        title="Resolved Today"
        value={26}
        suffix=""
        change="18%"
        subText="Successfully Closed"
        icon={
          <ShieldCheck
            size={30}
            className="text-emerald-400"
          />
        }
        color="bg-gradient-to-br from-[#1E4A37] via-[#20342D] to-[#1E293B]"
      />

      <KPICard
        title="Avg Response"
        value={3.8}
        decimals={1}
        suffix=" min"
        change="7%"
        subText="Emergency Response Time"
        icon={
          <Clock3
            size={30}
            className="text-cyan-400"
          />
        }
        color="bg-gradient-to-br from-[#163E58] via-[#1C3245] to-[#1E293B]"
      />

    </div>
  );
}

export default AlertsKPICards;  