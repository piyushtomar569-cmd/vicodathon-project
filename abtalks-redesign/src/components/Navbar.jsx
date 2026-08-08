// import { Link, useLocation } from "react-router-dom";

// const Navbar = () => {
//   const location = useLocation();

//   const links = [
//     {
//       name: "Home",
//       path: "/",
//       icon: "🏠",
//     },
//     {
//       name: "Dashboard",
//       path: "/dashboard",
//       icon: "📊",
//     },
//     {
//       name: "Day 12",
//       path: "/day/12",
//       icon: "📅",
//     },
//   ];

//   return (
//     <>
//       {/* Top Navbar */}
//       <header className="bg-gray-900 text-white p-4">
//         <div className="max-w-md mx-auto flex justify-between items-center">
//           <h1 className="text-xl font-bold">ABTalks</h1>

//           <div className="flex items-center gap-3">
//             <button className="text-xl">🔔</button>

//             <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold">
//               P
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Bottom Navigation */}
//       <nav className="fixed bottom-0 left-0 w-full bg-gray-950 border-t border-gray-800">
//         <div className="max-w-md mx-auto flex justify-around py-3">
//           {links.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`flex flex-col items-center ${
//                 location.pathname === item.path
//                   ? "text-purple-500"
//                   : "text-gray-400"
//               }`}
//             >
//               <span>{item.icon}</span>
//               <span>{item.name}</span>
//             </Link>
//           ))}
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;


import { Link, useLocation } from "react-router-dom";
import { Home, LayoutDashboard, CalendarDays, Bell, Flame } from "lucide-react";
import { student } from "../data/mockData";

const links = [
  { name: "Home", path: "/", icon: Home },
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Today", path: "/day/12", icon: CalendarDays },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <>
      <header className="sticky top-0 z-40 bg-base/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto flex justify-between items-center px-4 py-3">
          <Link to="/" className="flex items-center gap-1.5">
            <Flame className="w-6 h-6 text-flame-500" fill="currentColor" />
            <span className="text-lg font-bold tracking-tight">ABTalks</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-full bg-surface2 flex items-center justify-center active:scale-90 transition">
              <Bell className="w-4 h-4 text-gray-300" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-flame-500" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-flame-500 flex items-center justify-center font-bold text-sm">
              {student.avatarInitial}
            </div>
          </div>
        </div>
      </header>

      <nav className="fixed bottom-0 left-0 w-full z-40 bg-surface/90 backdrop-blur-lg border-t border-border">
        <div className="max-w-md mx-auto flex justify-around py-2">
          {links.map(({ name, path, icon: Icon }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className="flex flex-col items-center gap-0.5 px-4 py-1.5 relative"
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    active ? "text-flame-500" : "text-gray-500"
                  }`}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span
                  className={`text-[11px] transition-colors ${
                    active ? "text-flame-500 font-semibold" : "text-gray-500"
                  }`}
                >
                  {name}
                </span>
                {active && (
                  <span className="absolute -top-2 w-1 h-1 rounded-full bg-flame-500 animate-popIn" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}