import {
  CalendarDays,
  Clock3,
  Moon,
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import SearchBar from "../header/SearchBar";
import NotificationDropdown from "../header/NotificationDropdown";
import ProfileMenu from "../header/ProfileMenu";

function Header() {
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
      h-24
      bg-[#262C36]
      border-b border-white/5
      px-10
      flex
      items-center
      justify-between
    "
    >
      {/* Left */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          {titles[location.pathname]}
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          HPCL Visakh Refinery Operations Center
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <SearchBar />

        {/* Date */}
        <div
          className="
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-[#353C48]
        "
        >
          <CalendarDays
            size={18}
            className="text-orange-400"
          />

          <span className="text-gray-300 text-sm">
            {currentDate}
          </span>
        </div>

        {/* Time */}
        <div
          className="
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-[#353C48]
        "
        >
          <Clock3
            size={18}
            className="text-cyan-400"
          />

          <span className="text-gray-300 text-sm">
            {currentTime}
          </span>
        </div>

        {/* Theme */}
        <button
          className="
          flex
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
            className="text-orange-400"
          />

          <span className="text-gray-300 text-sm">
            Dark Mode
          </span>
        </button>

        <NotificationDropdown />

        <ProfileMenu />

      </div>
    </header>
  );
}

export default Header;
