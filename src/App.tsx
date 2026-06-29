import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Production from "./pages/Production";
import Energy from "./pages/Energy";
import Equipment from "./pages/Equipment";
import Reports from "./pages/Reports";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/production" element={<Production />} />
        <Route path="/energy" element={<Energy />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Dashboard from "./pages/Dashboard";
// import Production from "./pages/Production";
// import Energy from "./pages/Energy";
// import Equipment from "./pages/Equipment";
// import Reports from "./pages/Reports";
// import Alerts from "./pages/Alerts";
// import Settings from "./pages/Settings";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />
//         <Route path="/production" element={<Production />} />
//         <Route path="/energy" element={<Energy />} />
//         <Route path="/equipment" element={<Equipment />} />
//         <Route path="/reports" element={<Reports />} />
//         <Route path="/alerts" element={<Alerts />} />
//         <Route path="/settings" element={<Settings />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
// export default App;