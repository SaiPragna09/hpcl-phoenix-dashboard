import {
  CalendarDays,
  Clock3,
  Moon,
  Menu,
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import SearchBar from "../header/SearchBar";
import NotificationDropdown from "../header/NotificationDropdown";
import ProfileMenu from "../header/ProfileMenu";

type HeaderProps = {
  onToggleSidebar?: () => void;
};

function Header({ onToggleSidebar }: HeaderProps) {
  const location = useLocation();

  const titles: Record<string, string> = {
    "/": "Dashboard",
    "/production": "Production",
    "/energy": "Energy",
    "/equipment": "Equipment",
    "/reports": "Reports",
    "/alerts": "Alerts",
    "/settings": "Settings",
  };

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentDate = time.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const currentTime = time.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }
  );

  return (
    <header
      className="
      min-h-[5rem]
      lg:h-24
      py-3.5
      lg:py-0
      bg-[#262C36]
      border-b border-white/5
      px-4
      sm:px-6
      lg:px-10
      flex
      flex-col
      lg:flex-row
      lg:items-center
      justify-between
      gap-3
      lg:gap-4
    "
    >
      {/* Top Row on Mobile / Left Section on Desktop */}
      <div className="flex items-center justify-between w-full lg:w-auto">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2.5 rounded-xl bg-[#353C48] text-gray-300 hover:text-white shrink-0 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              <Menu size={22} />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white truncate">
              {titles[location.pathname] || "Dashboard"}
            </h1>

            <p className="text-gray-400 text-xs sm:text-sm mt-0.5 truncate">
              HPCL Visakh Refinery Operations Center
            </p>
          </div>
        </div>

        {/* Action Controls on Mobile Top Row */}
        <div className="flex items-center gap-2.5 sm:gap-3 lg:hidden shrink-0 ml-2">
          <NotificationDropdown />
          <ProfileMenu />
        </div>
      </div>

      {/* Bottom Row on Mobile / Right Section on Desktop */}
      <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 w-full lg:w-auto">
        <div className="w-full lg:w-auto">
          <SearchBar />
        </div>

        {/* Date */}
        <div
          className="
          hidden
          sm:flex
          items-center
          gap-2.5
          px-3.5
          sm:px-5
          py-2.5
          sm:py-3
          rounded-2xl
          bg-[#353C48]
        "
        >
          <CalendarDays
            size={18}
            className="text-orange-400 shrink-0"
          />

          <span className="text-gray-300 text-xs sm:text-sm whitespace-nowrap">
            {currentDate}
          </span>
        </div>

        {/* Time */}
        <div
          className="
          hidden
          md:flex
          items-center
          gap-2.5
          px-3.5
          sm:px-5
          py-2.5
          sm:py-3
          rounded-2xl
          bg-[#353C48]
        "
        >
          <Clock3
            size={18}
            className="text-cyan-400 shrink-0"
          />

          <span className="text-gray-300 text-xs sm:text-sm whitespace-nowrap">
            {currentTime}
          </span>
        </div>

        {/* Theme */}
        <button
          className="
          hidden
          xl:flex
          items-center
          gap-2
          px-5
          py-3
          rounded-2xl
          bg-[#353C48]
          border border-white/5
          hover:border-orange-400/30
          transition-all
        "
        >
          <Moon
            size={18}
            className="text-orange-400 shrink-0"
          />

          <span className="text-gray-300 text-sm whitespace-nowrap">
            Dark Mode
          </span>
        </button>

        {/* Action Controls on Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          <NotificationDropdown />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}

export default Header;
