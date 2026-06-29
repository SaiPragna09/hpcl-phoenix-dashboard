import { motion } from "framer-motion";
import { Bell, Mail, MessageSquare, Monitor, TriangleAlert } from "lucide-react";
import { useState } from "react";

function NotificationSettings() {
  const [settings, setSettings] = useState({
    email: true,
    sms: false,
    desktop: true,
    emergency: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const items = [
    {
      key: "email",
      title: "Email Notifications",
      description: "Receive refinery alerts and reports via email.",
      icon: Mail,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      key: "sms",
      title: "SMS Alerts",
      description: "Critical operational alerts sent by SMS.",
      icon: MessageSquare,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      key: "desktop",
      title: "Desktop Notifications",
      description: "Real-time notifications on this workstation.",
      icon: Monitor,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      key: "emergency",
      title: "Emergency Alerts",
      description: "Immediate alerts for safety-critical incidents.",
      icon: TriangleAlert,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#313643] px-6 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">
          <Bell className="h-5 w-5 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Notification Settings
          </h2>
          <p className="text-sm text-gray-400">
            Manage refinery notification preferences.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 p-6">
        {items.map((item) => {
          const Icon = item.icon;
          const enabled = settings[item.key as keyof typeof settings];

          return (
            <motion.div
              key={item.key}
              whileHover={{ y: -2 }}
              className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>

                <div>
                  <h3 className="font-medium text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Toggle */}
              <button
                onClick={() =>
                  toggleSetting(item.key as keyof typeof settings)
                }
                className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
                  enabled ? "bg-cyan-500" : "bg-gray-600"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-300 ${
                    enabled ? "left-8" : "left-1"
                  }`}
                />
              </button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default NotificationSettings;