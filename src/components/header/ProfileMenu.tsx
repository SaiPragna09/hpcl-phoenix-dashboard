import {
  ChevronDown,
  User,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

import { motion } from "framer-motion";
import {
  useState,
  useEffect,
  useRef,
} from "react";

import { useNavigate } from "react-router-dom";

function ProfileMenu() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(
      e: MouseEvent
    ) {
      if (
        ref.current &&
        !ref.current.contains(
          e.target as Node
        )
      ) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
  }, []);

  return (
    <div
      className="relative"
      ref={ref}
    >
      {/* Profile Card */}
      <motion.div
        whileHover={{
          scale: 1.02,
        }}
        onClick={() => setOpen(!open)}
        className="
        flex
        items-center
        gap-4
        px-4
        py-3
        rounded-2xl
        bg-[#353C48]
        border border-white/5
        cursor-pointer
        shadow-lg
      "
      >
        {/* Avatar */}
        <div className="relative">
          <div
            className="
            w-12
            h-12
            rounded-2xl
            bg-orange-400
            flex
            items-center
            justify-center
            text-black
            font-bold
            text-lg
          "
          >
            A
          </div>

          <div
            className="
            absolute
            bottom-0
            right-0
            w-3
            h-3
            rounded-full
            bg-emerald-400
            border-2
            border-[#353C48]
          "
          />
        </div>

        {/* User Info */}
        <div>
          <h3 className="text-white text-sm font-semibold">
            Admin
          </h3>

          <p className="text-xs text-gray-400">
            Operations Manager
          </p>
        </div>

        <ChevronDown
          size={18}
          className={`
            text-gray-500
            transition-all
            duration-300
            ${open ? "rotate-180" : ""}
          `}
        />
      </motion.div>

      {/* Dropdown */}
      {open && (
        <motion.div
          initial={{
            opacity: 0,
            y: -10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          className="
          absolute
          right-0
          mt-4
          w-64
          bg-[#353C48]
          border border-white/5
          rounded-3xl
          shadow-2xl
          overflow-hidden
          z-50
        "
        >
          <button
            className="
            w-full
            flex
            items-center
            gap-3
            px-5
            py-4
            text-gray-300
            hover:bg-white/5
            transition-all
          "
          >
            <User size={18} />

            Profile
          </button>

          <button
            className="
            w-full
            flex
            items-center
            gap-3
            px-5
            py-4
            text-gray-300
            hover:bg-white/5
            transition-all
          "
          >
            <Bell size={18} />

            Notifications
          </button>

          <button
            onClick={() => {
              navigate("/settings");
              setOpen(false);
            }}
            className="
            w-full
            flex
            items-center
            gap-3
            px-5
            py-4
            text-gray-300
            hover:bg-white/5
            transition-all
          "
          >
            <Settings size={18} />

            Settings
          </button>

          <div className="border-t border-white/5" />

          <button
            className="
            w-full
            flex
            items-center
            gap-3
            px-5
            py-4
            text-red-400
            hover:bg-red-500/10
            transition-all
          "
          >
            <LogOut size={18} />

            Logout
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default ProfileMenu;