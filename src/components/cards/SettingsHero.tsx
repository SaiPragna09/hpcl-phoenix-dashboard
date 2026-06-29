import { motion } from "framer-motion";
import {
  Settings2,
  Activity,
  ShieldCheck,
  Database,
  Users,
  Sparkles,
} from "lucide-react";

const statusCards = [
  {
    title: "System Health",
    value: "99.8%",
    subtitle: "Operational",
    icon: Activity,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    title: "Active Users",
    value: "128",
    subtitle: "Online",
    icon: Users,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    title: "Database",
    value: "Healthy",
    subtitle: "Primary Cluster",
    icon: Database,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    title: "Security",
    value: "Protected",
    subtitle: "2FA Enabled",
    icon: ShieldCheck,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
];

function SettingsHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-[#313643]
        bg-[#1F232A]
        shadow-2xl
      "
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />

      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative p-8 lg:p-10">
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-center">

          {/* LEFT SIDE */}
          <div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-cyan-500/20
                bg-cyan-500/10
                px-4
                py-2
              "
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />

              <span className="text-sm font-medium text-cyan-300">
                Enterprise Control Center
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="
                mt-6
                text-4xl
                lg:text-5xl
                font-bold
                text-white
                leading-tight
              "
            >
              System
              <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                {" "}
                Control{" "}
              </span>
              Center
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="
                mt-5
                max-w-2xl
                text-gray-400
                leading-8
                text-base
              "
            >
              Configure refinery infrastructure, user management,
              authentication, notification services, backups and
              enterprise-wide operational preferences from one
              centralized administration console.
            </motion.p>

            {/* Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />

                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400">
                    Status
                  </p>

                  <p className="text-sm font-semibold text-green-400">
                    All Systems Operational
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#313643] bg-[#262B35] px-5 py-3">
                <Settings2 className="h-5 w-5 text-cyan-400" />

                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Environment
                  </p>

                  <p className="text-sm font-semibold text-white">
                    Production
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
                    {/* RIGHT SIDE */}
          <div className="grid grid-cols-2 gap-4">
            {statusCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.25 + index * 0.1,
                    duration: 0.45,
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  className={`
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    ${card.border}
                    bg-[#262B35]/90
                    backdrop-blur-sm
                    p-5
                    transition-all
                    duration-300
                  `}
                >
                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-500">
                        {card.title}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold text-white">
                        {card.value}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {card.subtitle}
                      </p>
                    </div>

                    <div
                      className={`
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        ${card.bg}
                      `}
                    >
                      <Icon className={`h-6 w-6 ${card.color}`} />
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#111827]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "88%" }}
                        transition={{
                          duration: 1.2,
                          delay: 0.5 + index * 0.1,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-cyan-500"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Decoration */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [0, 6, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 right-10 h-28 w-28 rounded-full border border-cyan-500/10 bg-cyan-500/5 blur-sm"
      />

      <motion.div
        animate={{
          y: [8, -8, 8],
          rotate: [0, -8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 h-16 w-16 rounded-full border border-purple-500/10 bg-purple-500/5 blur-sm"
      />
    </motion.section>
  );
}

export default SettingsHero;