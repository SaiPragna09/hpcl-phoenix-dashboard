import KPICard from "./KPICard";

import {
FileText,
Clock3,
CheckCircle2,
AlertTriangle,
} from "lucide-react";

function ReportsKPICards() {
return ( <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
  <KPICard
    title="Total Reports"
    value={128}
    subText="Generated this year"
    suffix=""
    change="12.4%"
    icon={
      <FileText
        size={28}
        className="text-cyan-400"
      />
    }
    color="bg-gradient-to-br from-[#1E3A5F] to-[#1E293B]"
  />

  <KPICard
    title="Draft Reports"
    value={18}
    subText="Pending completion"
    suffix=""
    change="3.1%"
    icon={
      <Clock3
        size={28}
        className="text-orange-400"
      />
    }
    color="bg-gradient-to-br from-[#5A4024] to-[#1E293B]"
  />

  <KPICard
    title="Approved Reports"
    value={94}
    subText="Successfully approved"
    suffix=""
    change="8.2%"
    icon={
      <CheckCircle2
        size={28}
        className="text-emerald-400"
      />
    }
    color="bg-gradient-to-br from-[#204036] to-[#1E293B]"
  />

  <KPICard
    title="Rejected Reports"
    value={5}
    subText="Require revision"
    suffix=""
    change="-1.3%"
    icon={
      <AlertTriangle
        size={28}
        className="text-red-400"
      />
    }
    color="bg-gradient-to-br from-[#4A1F24] to-[#1E293B]"
  />

</div>
);
}

export default ReportsKPICards;
