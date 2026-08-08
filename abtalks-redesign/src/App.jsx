// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Landing from "./pages/Landing";
// import Dashboard from "./pages/Dashboard";
// import Day from "./pages/Day";

// function App() {
//   return (
//     <>
//     <Routes>
//       <Route path="/" element={<Landing />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/day/12" element={<Day />} />
//     </Routes>
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Day from "./pages/Day";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/day/12" element={<Day />} />
    </Routes>
  );
}

export default App;