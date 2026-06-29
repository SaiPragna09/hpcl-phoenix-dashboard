// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
//   ReactNode,
// } from "react";

// export interface SettingsType {
//   darkMode: boolean;
//   compactLayout: boolean;
//   animations: boolean;

//   theme: string;
//   language: string;
//   timezone: string;

//   refreshInterval: string;
//   backupFrequency: string;

//   emailAlerts: boolean;
//   smsAlerts: boolean;
//   desktopAlerts: boolean;
//   emergencyAlerts: boolean;
// }

// const defaultSettings: SettingsType = {
//   darkMode: true,
//   compactLayout: false,
//   animations: true,

//   theme: "Dark",
//   language: "English",
//   timezone: "Asia/Kolkata",

//   refreshInterval: "5 Seconds",
//   backupFrequency: "Daily",

//   emailAlerts: true,
//   smsAlerts: false,
//   desktopAlerts: true,
//   emergencyAlerts: true,
// };

// interface SettingsContextType {
//   settings: SettingsType;

//   setSettings: React.Dispatch<
//     React.SetStateAction<SettingsType>
//   >;

//   resetSettings: () => void;

//   saveSettings: () => void;
// }

// const SettingsContext =
//   createContext<SettingsContextType | null>(null);

// export function SettingsProvider({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   const [settings, setSettings] =
//     useState<SettingsType>(defaultSettings);

//   useEffect(() => {
//     const saved = localStorage.getItem(
//       "hpcl-settings"
//     );

//     if (saved) {
//       setSettings(JSON.parse(saved));
//     }
//   }, []);

//   function saveSettings() {
//     localStorage.setItem(
//       "hpcl-settings",
//       JSON.stringify(settings)
//     );
//   }

//   function resetSettings() {
//     setSettings(defaultSettings);

//     localStorage.removeItem(
//       "hpcl-settings"
//     );
//   }

//   return (
//     <SettingsContext.Provider
//       value={{
//         settings,
//         setSettings,
//         resetSettings,
//         saveSettings,
//       }}
//     >
//       {children}
//     </SettingsContext.Provider>
//   );
// }

// export function useSettings() {
//   const context = useContext(SettingsContext);

//   if (!context) {
//     throw new Error(
//       "useSettings must be used inside SettingsProvider"
//     );
//   }

//   return context;
// }