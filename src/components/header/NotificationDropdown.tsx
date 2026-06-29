import {
  Bell,
  CheckCheck,
  TriangleAlert,
} from "lucide-react";

import { motion } from "framer-motion";
import {
  useState,
  useEffect,
  useRef,
} from "react";

import { useNavigate } from "react-router-dom";

function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(3);

  const navigate = useNavigate();

  const ref = useRef<HTMLDivElement>(null);

  const notifications = [
    {
      id: 1,
      message: "Pressure exceeded threshold",
      time: "10:42 AM",
      color: "bg-red-500",
    },
    {
      id: 2,
      message: "Temperature fluctuation detected",
      time: "09:55 AM",
      color: "bg-amber-500",
    },
    {
      id: 3,
      message: "Steam flow reduced",
      time: "09:20 AM",
      color: "bg-emerald-500",
    },
  ];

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
      {/* Bell */}
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        <motion.div
          whileHover={{
            scale: 1.1,
          }}
        >
          <Bell
            size={20}
            className="
            text-gray-400
            hover:text-orange-400
            transition-all
          "
          />
        </motion.div>

        {count > 0 && (
          <span
            className="
            absolute
            -top-2
            -right-2
            bg-red-500
            w-5
            h-5
            rounded-full
            text-xs
            text-white
            flex
            items-center
            justify-center
          "
          >
            {count}
          </span>
        )}
      </button>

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
          mt-5
          w-80
          sm:w-96
          max-w-[calc(100vw-2rem)]
          bg-[#353C48]
          border border-white/5
          rounded-3xl
          shadow-2xl
          overflow-hidden
          z-50
        "
        >
          {/* Header */}
          <div
            className="
            flex
            items-center
            justify-between
            px-6
            py-5
            border-b
            border-white/5
          "
          >
            <h3 className="text-lg font-semibold text-white">
              Notifications
            </h3>

            <button
              onClick={() => setCount(0)}
              className="
              flex
              items-center
              gap-2
              text-sm
              text-orange-400
              hover:text-orange-300
            "
            >
              <CheckCheck size={16} />

              Mark all read
            </button>
          </div>

          {/* Notifications */}
          <div className="p-4 space-y-3">
            {notifications.map((item) => (
              <div
                key={item.id}
                className="
                flex
                gap-4
                rounded-2xl
                px-4
                py-4
                hover:bg-white/5
                transition-all
              "
              >
                <div
                  className={`
                  w-3
                  h-3
                  rounded-full
                  mt-2
                  ${item.color}
                `}
                />

                <div className="flex-1">
                  <p className="text-gray-200 text-sm">
                    {item.message}
                  </p>

                  <p className="text-xs text-gray-500 mt-2">
                    {item.time}
                  </p>
                </div>

                <TriangleAlert
                  size={16}
                  className="text-gray-500"
                />
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/5">
            <button
              onClick={() => {
                navigate("/alerts");
                setOpen(false);
              }}
              className="
              w-full
              py-3
              rounded-2xl
              bg-orange-500
              hover:bg-orange-400
              text-white
              font-medium
              transition-all
            "
            >
              View All Alerts
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default NotificationDropdown;