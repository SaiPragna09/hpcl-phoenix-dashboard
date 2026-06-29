import { motion } from "framer-motion";
import {
  BellRing,
  Mail,
  Smartphone,
  MonitorSmartphone,
  Siren,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const notifications = [
  {
    id: "email",
    title: "Email Notifications",
    subtitle: "Daily reports & refinery events",
    icon: Mail,
    color: "cyan",
    enabled: true,
  },
  {
    id: "sms",
    title: "SMS Alerts",
    subtitle: "Critical maintenance notifications",
    icon: Smartphone,
    color: "amber",
    enabled: false,
  },
  {
    id: "desktop",
    title: "Desktop Notifications",
    subtitle: "Real-time operational updates",
    icon: MonitorSmartphone,
    color: "purple",
    enabled: true,
  },
  {
    id: "emergency",
    title: "Emergency Broadcast",
    subtitle: "Priority-1 refinery incidents",
    icon: Siren,
    color: "red",
    enabled: true,
  },
];

const colors = {
  cyan: {
    icon: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    pill: "bg-cyan-500/10 text-cyan-300",
  },
  amber: {
    icon: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    pill: "bg-amber-500/10 text-amber-300",
  },
  purple: {
    icon: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    pill: "bg-purple-500/10 text-purple-300",
  },
  red: {
    icon: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    pill: "bg-red-500/10 text-red-300",
  },
};

function NotificationCenter() {
  const [items, setItems] = useState(notifications);

  const toggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative overflow-hidden border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-sky-500/5" />

        <div className="relative flex items-center justify-between p-6">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
              <BellRing className="h-7 w-7 text-cyan-400" />
            </div>

            <div>

              <h2 className="text-xl font-semibold text-white">
                Notification Center
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Control enterprise communication channels
              </p>

            </div>

          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
            Live
          </span>

        </div>

      </div>

      {/* Notification Rows */}
      <div className="p-6 space-y-4">

        {items.map((item, index) => {

          const Icon = item.icon;
          const style =
            colors[item.color as keyof typeof colors];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -3,
              }}
              className={`
                group
                rounded-2xl
                border
                ${style.border}
                bg-[#262B35]
                p-5
                transition-all
                duration-300
                hover:shadow-lg
              `}
            >
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div
                    className={`
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      ${style.bg}
                    `}
                  >
                    <Icon
                      className={`h-6 w-6 ${style.icon}`}
                    />
                  </div>

                  <div>

                    <div className="flex items-center gap-3">

                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${style.pill}`}
                      >
                        {item.enabled
                          ? "Enabled"
                          : "Disabled"}
                      </span>

                    </div>

                    <p className="mt-1 text-sm text-gray-400">
                      {item.subtitle}
                    </p>

                  </div>

                </div>
                                {/* Right Side */}
                <div className="flex items-center gap-4">

                  {/* Toggle */}
                  <button
                    onClick={() => toggle(item.id)}
                    className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
                      item.enabled
                        ? "bg-cyan-500"
                        : "bg-gray-600"
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white ${
                        item.enabled ? "left-8" : "left-1"
                      }`}
                    />
                  </button>

                  <ChevronRight
                    className="
                      h-5
                      w-5
                      text-gray-500
                      transition-all
                      duration-300
                      group-hover:translate-x-1
                      group-hover:text-cyan-400
                    "
                  />

                </div>

              </div>

              {/* Bottom */}
              <div className="mt-5 flex items-center justify-between border-t border-[#313643] pt-4">

                <span className="text-xs uppercase tracking-wider text-gray-500">
                  Notification Channel
                </span>

                <div className="flex items-center gap-2">

                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.enabled
                        ? "bg-green-400 animate-pulse"
                        : "bg-gray-500"
                    }`}
                  />

                  <span
                    className={`text-xs font-medium ${
                      item.enabled
                        ? "text-green-400"
                        : "text-gray-500"
                    }`}
                  >
                    {item.enabled
                      ? "Active"
                      : "Inactive"}
                  </span>

                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Footer */}
      <div className="border-t border-[#313643] bg-[#1A1E25] px-6 py-4">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm font-semibold text-white">
              Notification Summary
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Enterprise communication services are operating normally.
            </p>

          </div>

          <div className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2">

            <span className="text-xs font-semibold text-green-400">
              All Services Healthy
            </span>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default NotificationCenter;