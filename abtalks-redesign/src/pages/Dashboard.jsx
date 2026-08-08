// import { Link } from "react-router-dom";

// function Dashboard() {
//   return (
//     <div className="min-h-screen bg-gray-950 text-white p-6">

//       <h1 className="text-3xl font-bold">
//         Welcome Back 👋
//       </h1>

//       <div className="bg-purple-600 mt-8 p-6 rounded-xl">
//         <h2 className="text-xl font-semibold">
//           🔥 Current Streak
//         </h2>

//         <p className="text-5xl font-bold mt-2">
//           12 Days
//         </p>
//       </div>

//       <div className="grid grid-cols-2 gap-4 mt-6">
//         <div className="bg-gray-900 rounded-xl p-4">
//           <h3>Progress</h3>
//           <p className="text-3xl font-bold">20%</p>
//         </div>

//         <div className="bg-gray-900 rounded-xl p-4">
//           <h3>Completed</h3>
//           <p className="text-3xl font-bold">12/60</p>
//         </div>
//       </div>

//       <div className="bg-gray-900 mt-6 rounded-xl p-5">
//         <h2 className="text-xl font-bold">
//           Today's Task
//         </h2>

//         <p className="mt-2">
//           Build a Login Page using React.
//         </p>
//       </div>

//       <Link
//         to="/day/12"
//         className="block text-center bg-purple-600 py-3 rounded-xl mt-8"
//       >
//         Open Today's Challenge
//       </Link>

//     </div>
//   );
// }

// export default Dashboard;

import { Link } from "react-router-dom";
import { ChevronRight, GitBranch, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import StreakFlame from "../components/StreakFlame";
import ProgressRing from "../components/ProgressRing";
import CalendarHeatmap from "../components/CalendarHeatmap";
import StreakShieldBanner from "../components/StreakShieldBanner";
import { student, badges, dayHistory, dayContent } from "../data/mockData";

export default function Dashboard() {
  const hour = new Date().getHours();
  const greeting = hour < 5 ? "Still up? Respect. 🌙" : hour < 12 ? "Good morning ☀️" : hour < 18 ? "Good afternoon" : "Good evening 🔥";
  const progressPct = Math.round((student.completedDays / student.totalDays) * 100);
  const isNew = student.currentStreak === 0 && student.completedDays === 0;
  const today = dayContent[12];

  return (
    <div className="min-h-screen bg-base text-white pb-24">
      <Navbar />
      <div className="max-w-md mx-auto px-5 pt-6 space-y-5">
        <div className="animate-fadeUp">
          <p className="text-gray-400 text-sm">{greeting}</p>
          <h1 className="text-2xl font-extrabold mt-0.5">{student.name.split(" ")[0]}</h1>
          <p className="text-xs text-gray-500 mt-0.5">{student.track} · {student.college}</p>
        </div>

        {/* Missed day edge case */}
        {student.lastActivityMissed && (
          <div className="bg-red-500/10 border border-red-500/25 rounded-2xl px-4 py-3 text-sm animate-fadeUp">
            <p className="font-semibold text-red-400">Day 8 was missed</p>
            <p className="text-xs text-gray-400 mt-0.5">
              A Streak Shield wasn't available that day, so your streak reset once — but you've since rebuilt {student.currentStreak} days. Keep going.
            </p>
          </div>
        )}

        {/* Streak card */}
        <div className="bg-surface rounded-3xl border border-border p-5 animate-fadeUp">
          {isNew ? (
            <div className="text-center py-4">
              <StreakFlame streak={0} />
              <p className="text-sm text-gray-400 mt-3">
                You haven't submitted Day 1 yet — every long streak starts with one commit.
              </p>
              <Link to="/day/12" className="inline-block mt-4 bg-flame-500 px-5 py-2.5 rounded-xl text-sm font-semibold active:scale-95 transition">
                Do Day 1 now
              </Link>
            </div>
          ) : (
            <>
              <StreakFlame streak={student.currentStreak} />
              <div className="flex justify-around mt-4 pt-4 border-t border-border text-center">
                <div>
                  <p className="text-lg font-bold">{student.longestStreak}</p>
                  <p className="text-[11px] text-gray-500">longest streak</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{student.completedDays}/{student.totalDays}</p>
                  <p className="text-[11px] text-gray-500">days done</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{student.shields.remaining}</p>
                  <p className="text-[11px] text-gray-500">shields left</p>
                </div>
              </div>
            </>
          )}
        </div>

        {!isNew && <StreakShieldBanner shields={student.shields} />}

        {/* Progress + completion */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface rounded-2xl border border-border p-4 flex flex-col items-center animate-fadeUp">
            <ProgressRing value={progressPct} label="challenge progress" />
          </div>
          <div className="bg-surface rounded-2xl border border-border p-4 flex flex-col justify-center gap-2 animate-fadeUp">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <p className="text-2xl font-bold">{student.completedDays}<span className="text-gray-500 text-sm">/{student.totalDays}</span></p>
            <p className="text-[11px] text-gray-500">days completed overall</p>
          </div>
        </div>

        {/* Today's task */}
        <Link to="/day/12" className="block bg-gradient-to-br from-brand-600/20 to-flame-600/20 border border-brand-500/30 rounded-2xl p-5 animate-fadeUp active:scale-[0.98] transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-brand-400 font-semibold">Today · Day 12</p>
              <p className="font-bold mt-1">{today.title}</p>
              <div className="flex gap-2 mt-3">
                <span className="flex items-center gap-1 bg-surface2 text-[11px] px-2 py-1 rounded-md"><GitBranch className="w-3 h-3" /> commit</span>
                <span className="flex items-center gap-1 bg-surface2 text-[11px] px-2 py-1 rounded-md"><Link className="w-3 h-3" /> post</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
          </div>
        </Link>

        {/* Calendar heatmap */}
        <div className="bg-surface rounded-2xl border border-border p-4 animate-fadeUp">
          <p className="text-sm font-semibold mb-3">Your 60-day map</p>
          <CalendarHeatmap days={dayHistory} />
        </div>

        {/* Achievements / empty profile edge case */}
        <div className="bg-surface rounded-2xl border border-border p-4 animate-fadeUp">
          <p className="text-sm font-semibold mb-3">Achievements</p>
          {student.githubConnected ? (
            <div className="flex gap-2 flex-wrap">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border ${
                    b.unlocked ? "bg-flame-500/10 border-flame-500/30 text-white" : "bg-surface2 border-border text-gray-600"
                  }`}
                >
                  <span className={b.unlocked ? "" : "grayscale opacity-40"}>{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-sm text-gray-400">Connect GitHub to unlock badges & recruiter visibility</p>
              <button className="mt-3 bg-surface2 border border-border px-4 py-2 rounded-xl text-xs font-semibold">
                Connect GitHub
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// export default Dashboard;
