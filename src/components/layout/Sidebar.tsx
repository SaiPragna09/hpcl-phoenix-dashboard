import {
  LayoutDashboard,
  Factory,
  Zap,
  Wrench,
  FileBarChart,
  TriangleAlert,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/",
    },
    {
      name: "Production",
      icon: <Factory size={20} />,
      path: "/production",
    },
    {
      name: "Energy",
      icon: <Zap size={20} />,
      path: "/energy",
    },
    {
      name: "Equipment",
      icon: <Wrench size={20} />,
      path: "/equipment",
    },
    {
      name: "Reports",
      icon: <FileBarChart size={20} />,
      path: "/reports",
    },
    {
      name: "Alerts",
      icon: <TriangleAlert size={20} />,
      path: "/alerts",
    },
    {
      name: "Settings",
      icon: <Settings size={20} />,
      path: "/settings",
    },
  ];

  return (
    <aside
      className="
      w-72
      min-h-screen
      bg-[#262C36]
      border-r border-white/5
      px-6
      py-8
      flex
      flex-col
    "
    >
      {/* Logo */}
      <div className="mb-14">

        <h1 className="text-4xl font-bold text-orange-400">
          HPCL
        </h1>

        <p className="text-gray-500 mt-1 text-sm">
          Operations Analytics
        </p>

      </div>

      {/* Navigation */}
      <nav className="space-y-3">

        {menuItems.map((item) => (
          <NavLink key={item.name} to={item.path}>
            {({ isActive }) => (
              <motion.div
                whileHover={{
                  x: 5,
                }}
                transition={{
                  duration: 0.2,
                }}
                className={`
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-2xl
                transition-all
                duration-300
                relative
                overflow-hidden
                ${
                  isActive
                    ? "bg-[#353C48] text-orange-400 shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-[#353C48]"
                }
                `}
              >
                {isActive && (
                  <div
                    className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-1
                    bg-orange-400
                    rounded-r-xl
                  "
                  />
                )}

                <div
                  className="
                  w-10
                  h-10
                  rounded-xl
                  bg-black/20
                  flex
                  items-center
                  justify-center
                "
                >
                  {item.icon}
                </div>

                <span className="font-medium">
                  {item.name}
                </span>

              </motion.div>
            )}
          </NavLink>
        ))}

      </nav>

      {/* Footer */}
      <div className="mt-auto pt-8 border-t border-white/5">

        <div className="bg-[#353C48] rounded-2xl p-5">

          <p className="text-white font-semibold">
            HPCL Visakh Refinery
          </p>

          <p className="text-gray-500 text-sm mt-1">
            Operations Center
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;