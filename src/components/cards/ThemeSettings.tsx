import { motion } from "framer-motion";
import {
  Palette,
  Moon,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { useState } from "react";

function ThemeSettings() {
  const [settings, setSettings] = useState({
    darkMode: true,
    animations: true,
    compactLayout: false,
    accentColor: "Cyan",
  });

  const toggleSetting = (
    key: "darkMode" | "animations" | "compactLayout"
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const accentColors = [
    {
      name: "Cyan",
      color: "bg-cyan-400",
      ring: "ring-cyan-400",
    },
    {
      name: "Blue",
      color: "bg-blue-400",
      ring: "ring-blue-400",
    },
    {
      name: "Emerald",
      color: "bg-emerald-400",
      ring: "ring-emerald-400",
    },
    {
      name: "Amber",
      color: "bg-amber-400",
      ring: "ring-amber-400",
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
          <Palette className="h-5 w-5 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Theme Settings
          </h2>

          <p className="text-sm text-gray-400">
            Customize appearance and interface behavior.
          </p>
        </div>
      </div>

      <div className="space-y-5 p-6">
        {/* Dark Mode */}
        <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
              <Moon className="h-5 w-5 text-indigo-400" />
            </div>

            <div>
              <h3 className="font-medium text-white">
                Dark Mode
              </h3>

              <p className="text-sm text-gray-400">
                Enable enterprise dark theme.
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting("darkMode")}
            className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
              settings.darkMode
                ? "bg-cyan-500"
                : "bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                settings.darkMode ? "left-8" : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Accent Color */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
              <Palette className="h-5 w-5 text-cyan-400" />
            </div>

            <div>
              <h3 className="font-medium text-white">
                Accent Color
              </h3>

              <p className="text-sm text-gray-400">
                Select dashboard highlight color.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            {accentColors.map((item) => (
              <button
                key={item.name}
                onClick={() =>
                  setSettings({
                    ...settings,
                    accentColor: item.name,
                  })
                }
                className={`h-10 w-10 rounded-full ${item.color}
                ${
                  settings.accentColor === item.name
                    ? `ring-4 ${item.ring}`
                    : ""
                }
                transition-all`}
              />
            ))}
          </div>
        </div>

        {/* Animations */}
        <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
              <Sparkles className="h-5 w-5 text-purple-400" />
            </div>

            <div>
              <h3 className="font-medium text-white">
                Interface Animations
              </h3>

              <p className="text-sm text-gray-400">
                Smooth transitions throughout dashboard.
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting("animations")}
            className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
              settings.animations
                ? "bg-cyan-500"
                : "bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                settings.animations
                  ? "left-8"
                  : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Compact Layout */}
        <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
              <LayoutGrid className="h-5 w-5 text-emerald-400" />
            </div>

            <div>
              <h3 className="font-medium text-white">
                Compact Layout
              </h3>

              <p className="text-sm text-gray-400">
                Reduce spacing for more information density.
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              toggleSetting("compactLayout")
            }
            className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
              settings.compactLayout
                ? "bg-cyan-500"
                : "bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                settings.compactLayout
                  ? "left-8"
                  : "left-1"
              }`}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ThemeSettings;