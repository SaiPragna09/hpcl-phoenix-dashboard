import { motion } from "framer-motion";
import {
  Palette,
  Moon,
  Sparkles,
  LayoutDashboard,
  Check,
} from "lucide-react";
import { useState } from "react";

function AppearancePanel() {
  const [darkMode, setDarkMode] = useState(true);
  const [animations, setAnimations] = useState(true);
  const [compact, setCompact] = useState(false);
  const [accent, setAccent] = useState("Cyan");

  const colors = [
    {
      name: "Cyan",
      class: "bg-cyan-400",
      ring: "ring-cyan-400",
    },
    {
      name: "Blue",
      class: "bg-blue-500",
      ring: "ring-blue-500",
    },
    {
      name: "Emerald",
      class: "bg-emerald-500",
      ring: "ring-emerald-500",
    },
    {
      name: "Amber",
      class: "bg-amber-500",
      ring: "ring-amber-500",
    },
  ];

  const Toggle = ({
    enabled,
    onClick,
  }: {
    enabled: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
        enabled ? "bg-cyan-500" : "bg-gray-600"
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
          enabled ? "left-8" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative border-b border-[#313643]">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative flex items-center gap-4 p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
            <Palette className="h-7 w-7 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Appearance
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Customize the dashboard experience
            </p>
          </div>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-4 p-6">

        {[
          {
            icon: Moon,
            title: "Dark Mode",
            subtitle: "Enterprise dark interface",
            value: darkMode,
            action: () => setDarkMode(!darkMode),
          },
          {
            icon: Sparkles,
            title: "Animations",
            subtitle: "Smooth UI transitions",
            value: animations,
            action: () => setAnimations(!animations),
          },
          {
            icon: LayoutDashboard,
            title: "Compact Layout",
            subtitle: "Reduce dashboard spacing",
            value: compact,
            action: () => setCompact(!compact),
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              whileHover={{ x: 3 }}
              className="flex items-center justify-between rounded-2xl border border-[#313643] bg-[#262B35] p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">
                  <Icon className="h-5 w-5 text-cyan-400" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <Toggle
                enabled={item.value}
                onClick={item.action}
              />
            </motion.div>
          );
        })}

        {/* Accent Colors */}

        <div className="rounded-2xl border border-[#313643] bg-[#262B35] p-5">

          <h3 className="text-sm font-semibold text-white">
            Accent Color
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Choose your preferred accent.
          </p>

          <div className="mt-5 flex gap-4">

            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setAccent(color.name)}
                className={`
                  relative
                  h-10
                  w-10
                  rounded-full
                  ${color.class}
                  ${
                    accent === color.name
                      ? `ring-4 ${color.ring}`
                      : ""
                  }
                  transition-all
                `}
              >
                {accent === color.name && (
                  <Check className="absolute inset-0 m-auto h-5 w-5 text-white" />
                )}
              </button>
            ))}

          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default AppearancePanel;