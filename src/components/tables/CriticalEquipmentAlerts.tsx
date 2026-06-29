const alerts = [
    {
        equipment: "Pump P205",
        issue: "High vibration detected",
    },
    {
        equipment: "Compressor C301",
        issue: "Bearing temperature high",
    },
    {
        equipment: "Boiler B110",
        issue: "Pressure deviation",
    },
];

function CriticalEquipmentAlerts() {
    return (
        <div
            className="
     bg-[#3B4351]
border border-slate-500/20
border-red-500/20
      border border-red-700/30
      rounded-3xl
      p-8
      shadow-2xl"
        >
            <h2 className="text-2xl font-bold text-red-300 mb-8">
                Critical Equipment Alerts
            </h2>

            <div className="space-y-5">
                {alerts.map((alert) => (
                    <div
                        key={alert.equipment}
                        className="bg-black/20 rounded-2xl p-5"
                    >
                        <h3 className="text-red-400 font-bold mb-2">
                            🔴 {alert.equipment}
                        </h3>

                        <p className="text-slate-200">
                            {alert.issue}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CriticalEquipmentAlerts;