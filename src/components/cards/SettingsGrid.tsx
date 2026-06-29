import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  Bell,
  ShieldCheck,
  Settings2,
  Database,
  Mail,
  Smartphone,
  Monitor,
  Moon,
  Languages,
  Clock3,
  RefreshCw,
  Lock,
  KeyRound,
  History,
  ChevronDown,
} from "lucide-react";

function SettingsGrid() {
  const [theme, setTheme] = useState("Dark");
  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [interval, setInterval] = useState("5 Seconds");
  // const [backupFrequency, setBackupFrequency] = useState("Daily");

  const [darkMode, setDarkMode] = useState(true);
  const [compactMode, setCompactMode] = useState(true);
  const [animations, setAnimations] = useState(true);

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [desktopAlerts, setDesktopAlerts] = useState(true);
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

      {/* ================= USER PROFILE ================= */}

      <Card
        title="User Profile"
        subtitle="Administrator Information"
        icon={<User size={22} className="text-cyan-400" />}
      >

        <InfoRow
          label="Name"
          value="Pradeep Kumar"
        />

        <InfoRow
          label="Employee ID"
          value="HPCL-47291"
        />

        <InfoRow
          label="Department"
          value="Information Systems"
        />

        <InfoRow
          label="Role"
          value="Operations Administrator"
        />

        <InfoRow
          label="Email"
          value="admin@hpclphoenix.com"
        />

      </Card>

      {/* ================= APPEARANCE ================= */}

      <Card
        title="Appearance"
        subtitle="Dashboard customization"
        icon={<Palette size={22} className="text-pink-400" />}
      >

        <ToggleRow
          title="Dark Mode"
          enabled={darkMode}
          setEnabled={setDarkMode}
          icon={<Moon size={17} />}
        />

        <ToggleRow
          title="Compact Layout"
          enabled={compactMode}
          setEnabled={setCompactMode}
        />

        <ToggleRow
          title="Animations"
          enabled={animations}
          setEnabled={setAnimations}
        />

        <DropdownRow
          label="Theme"
          value={theme}
          setValue={setTheme}
          options={[
            "Dark",
            "Light",
          ]}
        />

        <div className="pt-2">

          <p className="text-sm text-gray-400 mb-3">
            Accent Color
          </p>

          <div className="flex gap-3">

            <Color color="bg-cyan-500" />

            <Color color="bg-orange-500" />

            <Color color="bg-violet-500" />

            <Color color="bg-emerald-500" />

          </div>

        </div>

      </Card>
            {/* ================= NOTIFICATIONS ================= */}

      <Card
        title="Notifications"
        subtitle="Alert delivery preferences"
        icon={<Bell size={22} className="text-amber-400" />}
      >

        <ToggleRow
          title="Email Alerts"
          enabled={emailAlerts}
          setEnabled={setEmailAlerts}
          icon={<Mail size={17} />}
        />

        <ToggleRow
          title="SMS Alerts"
          enabled={smsAlerts}
          setEnabled={setSmsAlerts}
          icon={<Smartphone size={17} />}
        />

        <ToggleRow
          title="Desktop Alerts"
          enabled={desktopAlerts}
          setEnabled={setDesktopAlerts}
          icon={<Monitor size={17} />}
        />

        <ToggleRow
          title="Emergency Alerts"
          enabled={emergencyAlerts}
          setEnabled={setEmergencyAlerts}
          icon={<Bell size={17} />}
        />

      </Card>

      {/* ================= SECURITY ================= */}

      <Card
        title="Security"
        subtitle="Authentication & account protection"
        icon={<ShieldCheck size={22} className="text-emerald-400" />}
      >

        <ToggleRow
          title="Two-Factor Authentication"
          enabled={true}
          setEnabled={() => {}}
          icon={<Lock size={17} />}
        />

        <DropdownRow
          label="Password Expiry"
          value="90 Days"
          setValue={() => {}}
          options={[
            "30 Days",
            "60 Days",
            "90 Days",
            "180 Days",
          ]}
          icon={<KeyRound size={17} />}
        />

        <DropdownRow
          label="Session Timeout"
          value="30 Minutes"
          setValue={() => {}}
          options={[
            "15 Minutes",
            "30 Minutes",
            "60 Minutes",
          ]}
          icon={<Clock3 size={17} />}
        />

        <button
          className="
            mt-3
            flex
            w-full
            items-center
            justify-between
            rounded-xl
            border
            border-[#313643]
            bg-[#262B35]
            px-4
            py-3
            transition-all
            hover:border-cyan-500/40
          "
        >
          <div className="flex items-center gap-3">

            <History
              size={17}
              className="text-gray-400"
            />

            <span className="text-gray-300">
              Login History
            </span>

          </div>

          <ChevronDown
            size={18}
            className="rotate-[-90deg] text-gray-500"
          />
        </button>

      </Card>
            {/* ================= SYSTEM ================= */}

      <Card
        title="System Preferences"
        subtitle="Application configuration"
        icon={<Settings2 size={22} className="text-sky-400" />}
      >

        <ToggleRow
          title="Auto Refresh"
          enabled={autoRefresh}
          setEnabled={setAutoRefresh}
          icon={<RefreshCw size={17} />}
        />

        <DropdownRow
          label="Refresh Interval"
          value={interval}
          setValue={setInterval}
          options={[
            "5 Seconds",
            "10 Seconds",
            "30 Seconds",
            "1 Minute",
          ]}
          icon={<Clock3 size={17} />}
        />

        <DropdownRow
          label="Language"
          value={language}
          setValue={setLanguage}
          options={[
            "English",
            "Hindi",
            "Telugu",
          ]}
          icon={<Languages size={17} />}
        />

        <DropdownRow
          label="Time Zone"
          value={timezone}
          setValue={setTimezone}
          options={[
            "Asia/Kolkata",
            "UTC",
            "Asia/Dubai",
          ]}
          icon={<Clock3 size={17} />}
        />

      </Card>

      {/* ================= BACKUP ================= */}

      <Card
        title="Backup & Recovery"
        subtitle="Database protection"
        icon={<Database size={22} className="text-orange-400" />}
      >

        <ToggleRow
          title="Automatic Backup"
          enabled={autoBackup}
          setEnabled={setAutoBackup}
        />

        <DropdownRow
          label="Backup Frequency"
          value="Daily"
          setValue={() => {}}
          options={[
            "Daily",
            "Weekly",
            "Monthly",
          ]}
        />

        <InfoRow
          label="Last Backup"
          value="Today • 02:15 AM"
        />

        <InfoRow
          label="Database Size"
          value="2.84 TB"
        />

        <div className="grid grid-cols-2 gap-3 pt-3">

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              rounded-xl
              border
              border-[#313643]
              bg-[#262B35]
              py-3
              font-medium
              text-gray-300
              transition-all
              hover:border-gray-500
            "
          >
            Reset
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              rounded-xl
              bg-gradient-to-r
              from-orange-500
              to-orange-400
              py-3
              font-semibold
              text-white
              shadow-lg
            "
          >
            Save Changes
          </motion.button>

        </div>

      </Card>

    </div>
  );
}
/* ===================================================== */

type CardProps = {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
};

function Card({
  title,
  subtitle,
  icon,
  children,
}: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="
        rounded-3xl
        border
        border-[#313643]
        bg-[#1F232A]
        p-6
        shadow-lg
      "
    >
      <div className="flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#262B35]">
          {icon}
        </div>

        <div>

          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            {subtitle}
          </p>

        </div>

      </div>

      <div className="mt-6 space-y-3">
        {children}
      </div>

    </motion.div>
  );
}

/* ===================================================== */

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] px-4 py-3">

      <span className="text-sm text-gray-300">
        {label}
      </span>

      <span className="font-medium text-white">
        {value}
      </span>

    </div>
  );
}

/* ===================================================== */

type ToggleRowProps = {
  title: string;
  enabled: boolean;
  setEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  icon?: React.ReactNode;
};

function ToggleRow({
  title,
  enabled,
  setEnabled,
  icon,
}: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] px-4 py-3">

      <div className="flex items-center gap-3">

        {icon && (
          <div className="text-gray-400">
            {icon}
          </div>
        )}

        <span className="text-sm text-gray-300">
          {title}
        </span>

      </div>

      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative h-6 w-11 rounded-full transition-all duration-300 ${
          enabled ? "bg-cyan-500" : "bg-gray-600"
        }`}
      >
        <motion.div
          layout
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
          className={`absolute top-1 h-4 w-4 rounded-full bg-white ${
            enabled ? "left-6" : "left-1"
          }`}
        />
      </button>

    </div>
  );
}

/* ===================================================== */

type DropdownRowProps = {
  label: string;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  options: string[];
  icon?: React.ReactNode;
};

function DropdownRow({
  label,
  value,
  setValue,
  options,
  icon,
}: DropdownRowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] px-4 py-3">

      <div className="flex items-center gap-3">

        {icon && (
          <div className="text-gray-400">
            {icon}
          </div>
        )}

        <span className="text-sm text-gray-300">
          {label}
        </span>

      </div>

      <div className="relative">

        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="
            appearance-none
            rounded-lg
            border
            border-[#313643]
            bg-[#1F232A]
            py-2
            pl-3
            pr-9
            text-sm
            text-white
            outline-none
            transition-all
            focus:border-cyan-500
          "
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

      </div>

    </div>
  );
}

/* ===================================================== */

function Color({
  color,
}: {
  color: string;
}) {
  return (
    <button
      className={`
        h-9
        w-9
        rounded-full
        ${color}
        ring-2
        ring-transparent
        transition-all
        hover:ring-white/40
      `}
    />
  );
}

export default SettingsGrid;