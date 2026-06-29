interface Props {
  type: string;
  onClose: () => void;
}

function EquipmentKPIDetailsModal({
  type,
  onClose,
}: Props) {
  const getContent = () => {
    switch (type) {
      case "healthy":
        return {
          title: "Healthy Equipment",
          content: (
            <>
              <p className="text-slate-300 mb-4">
                Total Healthy Equipment: 142
              </p>

              <div className="space-y-3">
                <div>Pumps: 48</div>
                <div>Compressors: 26</div>
                <div>Heat Exchangers: 31</div>
                <div>Boilers: 12</div>
                <div>Turbines: 25</div>
              </div>

              <div className="mt-6">
                <p className="text-emerald-400">
                  Health Score: 91%
                </p>

                <p className="text-slate-400 mt-2">
                  Last Updated:
                  24 Jun 2026 10:45 AM
                </p>
              </div>
            </>
          ),
        };

      case "maintenance":
        return {
          title: "Maintenance Due",
          content: (
            <div className="space-y-4">

              <div>
                <h3 className="text-orange-400">
                  Pump P101
                </h3>
                <p>22 Jul 2026</p>
              </div>

              <div>
                <h3 className="text-orange-400">
                  Compressor C202
                </h3>
                <p>28 Jul 2026</p>
              </div>

              <div>
                <h3 className="text-orange-400">
                  HX304
                </h3>
                <p>05 Aug 2026</p>
              </div>

              <div>
                <h3 className="text-orange-400">
                  Boiler B110
                </h3>
                <p>12 Aug 2026</p>
              </div>

            </div>
          ),
        };

      case "critical":
        return {
          title: "Critical Equipment",
          content: (
            <div className="space-y-4">

              <div>
                <h3 className="text-red-400">
                  Pump P205
                </h3>
                <p>High vibration detected</p>
              </div>

              <div>
                <h3 className="text-red-400">
                  Compressor C301
                </h3>
                <p>Bearing temperature high</p>
              </div>

              <div>
                <h3 className="text-red-400">
                  Boiler B110
                </h3>
                <p>Pressure deviation</p>
              </div>

            </div>
          ),
        };

      case "availability":
        return {
          title: "Availability",
          content: (
            <div className="space-y-3">

              <p>
                Available Equipment: 151
              </p>

              <p>
                Total Equipment: 153
              </p>

              <p>
                Unavailable Equipment: 2
              </p>

              <div className="mt-5">

                <p className="text-cyan-400">
                  Availability = Available /
                  Total × 100
                </p>

                <p className="text-white font-bold mt-2">
                  98.4%
                </p>

              </div>

            </div>
          ),
        };

      default:
        return null;
    }
  };

  const data = getContent();

  if (!data) return null;

  return (
    <div
      className="
      fixed
      inset-0
      bg-black/70
      flex
      items-center
      justify-center
      z-50"
    >
      <div
        className="
        bg-[#353C48]
        border border-slate-600
        rounded-3xl
        p-8
        w-[600px]
        max-w-[90%]
        shadow-2xl"
      >
        <div className="flex justify-between mb-6">

          <h2 className="text-2xl font-bold text-white">
            {data.title}
          </h2>

          <button
            onClick={onClose}
            className="
            text-slate-400
            hover:text-white"
          >
            ✕
          </button>

        </div>

        <div className="text-slate-200">
          {data.content}
        </div>

      </div>
    </div>
  );
}

export default EquipmentKPIDetailsModal;