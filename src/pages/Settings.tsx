import { motion } from "framer-motion";

import MainLayout from "../components/layout/MainLayout";
// import FilterBar from "../components/header/FilterBar";

// import SettingsHero from "../components/cards/SettingsHero";
// import SettingsKPICards from "../components/cards/SettingsKPICards";
// import SettingsOverview from "../components/cards/SettingsOverview";
// import DatabaseCenter from "../components/cards/DatabaseCenter";

import SettingsHeader from "../components/cards/SettingsHeader";
import SettingsGrid from "../components/cards/SettingsGrid";
import SettingsFooter from "../components/cards/SettingsFooter";

function Settings() {
  return (
    <MainLayout>
      <motion.div
        className="space-y-8 pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* <FilterBar /> */}

        {/* <SettingsHero />

        <SettingsKPICards />

        <SettingsOverview />

        <DatabaseCenter /> */}
        <SettingsHeader />

        <SettingsGrid />

        <SettingsFooter />
      </motion.div>
    </MainLayout>
  );
}

export default Settings;