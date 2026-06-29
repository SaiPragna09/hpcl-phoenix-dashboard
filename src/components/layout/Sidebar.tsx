import {
  LayoutDashboard,
  Factory,
  Zap,
  Wrench,
  FileBarChart,
  TriangleAlert,
  Settings,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

function Sidebar({ isOpen = false, onClose }: SidebarProps) {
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

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="mb-14 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-orange-400">HPCL</h1>
          <p className="text-gray-500 mt-1 text-sm">Operations Analytics</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-xl bg-[#353C48] text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="space-y-3 flex-1 overflow-y-auto scrollbar-thin">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => onClose?.()}
          >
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
                  shrink-0
                "
                >
                  {item.icon}
                </div>

                <span className="font-medium whitespace-nowrap">
                  {item.name}
                </span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-8 border-t border-white/5 shrink-0">
        <div className="bg-[#353C48] rounded-2xl p-5">
          <p className="text-white font-semibold">HPCL Visakh Refinery</p>
          <p className="text-gray-500 text-sm mt-1">Operations Center</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="
        hidden
        lg:flex
        w-72
        min-h-screen
        bg-[#262C36]
        border-r border-white/5
        px-6
        py-8
        flex-col
        shrink-0
      "
      >
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="
                fixed
                inset-y-0
                left-0
                z-50
                w-72
                h-full
                bg-[#262C36]
                border-r border-white/5
                px-6
                py-8
                flex
                flex-col
                lg:hidden
                shadow-2xl
              "
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;