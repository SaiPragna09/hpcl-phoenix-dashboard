import { Search } from "lucide-react";
import { motion } from "framer-motion";
import {
  useState,
  useEffect,
  useRef,
} from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  const pages = [
    {
      title: "Dashboard",
      path: "/",
    },
    {
      title: "Production",
      path: "/production",
    },
    {
      title: "Energy",
      path: "/energy",
    },
    {
      title: "Equipment",
      path: "/equipment",
    },
    {
      title: "Reports",
      path: "/reports",
    },
    {
      title: "Alerts",
      path: "/alerts",
    },
    {
      title: "Settings",
      path: "/settings",
    },
  ];

  const filteredPages = pages.filter((page) =>
    page.title
      .toLowerCase()
      .includes(query.toLowerCase())
  );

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

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (
      e.key === "Enter" &&
      filteredPages.length > 0
    ) {
      navigate(filteredPages[0].path);
      setOpen(false);
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div
      className="relative"
      ref={ref}
    >
      {/* Search Box */}
      <div
        className="
        flex
        items-center
        gap-3
        w-full
        sm:w-64
        lg:w-80
        px-4
        sm:px-5
        py-2.5
        sm:py-3
        rounded-xl
        bg-[#353C48]
        border
        border-white/5
        transition-all
        duration-300
        focus-within:border-orange-400/50
        focus-within:shadow-lg
        focus-within:shadow-orange-500/10
      "
      >
        <Search
          size={18}
          className="text-gray-400"
        />

        <input
          type="text"
          value={query}
          placeholder="Search pages..."
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="
          flex-1
          bg-transparent
          outline-none
          text-white
          placeholder:text-gray-500
        "
        />
      </div>

      {/* Dropdown */}
      {open && query && (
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
          top-16
          w-full
          bg-[#353C48]
          border
          border-white/5
          rounded-2xl
          shadow-2xl
          overflow-hidden
          z-50
        "
        >
          {filteredPages.length > 0 ? (
            filteredPages.map((page) => (
              <button
                key={page.title}
                onClick={() => {
                  navigate(page.path);
                  setOpen(false);
                }}
                className="
                w-full
                text-left
                px-5
                py-4
                text-gray-300
                hover:bg-white/5
                hover:text-orange-400
                transition-all
              "
              >
                {page.title}
              </button>
            ))
          ) : (
            <div
              className="
              px-5
              py-4
              text-gray-500
            "
            >
              No results found
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export default SearchBar;