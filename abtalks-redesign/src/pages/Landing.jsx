// import { Link } from "react-router-dom";

// function Landing() {
//   return (
//     <div className="min-h-screen bg-gray-950 text-white p-6">

//       <h1 className="text-4xl font-bold mt-12">
//         Build Every Day.
//       </h1>

//       <p className="mt-4 text-gray-300">
//         Join the 60-Day Coding Challenge and build your GitHub profile one day at a time.
//       </p>

//       <button className="bg-purple-600 px-6 py-3 rounded-lg mt-8">
//         Start Challenge
//       </button>

//       <div className="mt-12 space-y-3">
//         <div className="bg-gray-900 p-4 rounded-xl">
//           🔥 60 Day Challenge
//         </div>

//         <div className="bg-gray-900 p-4 rounded-xl">
//           💻 Daily GitHub Commit
//         </div>

//         <div className="bg-gray-900 p-4 rounded-xl">
//           📢 LinkedIn Post
//         </div>
//       </div>

//       <Link
//         to="/dashboard"
//         className="block mt-10 text-center bg-green-600 py-3 rounded-lg"
//       >
//         Go Dashboard
//       </Link>

//     </div>
//   );
// }

// export default Landing;

import { Link } from "react-router-dom";
import {
  Flame,
  GitBranch,
  Link as LinkIcon,
  Users,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { stats } from "../data/mockData";

export default function Landing() {
  const hour = new Date().getHours();
  const isLateNight = hour >= 22 || hour < 5;

  return (
    <div className="min-h-screen bg-background text-white overflow-x-hidden">
      {/* Glow Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-flame-500/20 blur-[120px]" />
      </div>

      <div className="relative max-w-md mx-auto px-5 pt-10 pb-16">
        {/* Logo */}
        <div className="flex items-center gap-2 animate-fadeUp">
          <Flame
            className="w-7 h-7 text-flame-500 animate-float"
            fill="currentColor"
          />
          <span className="font-bold text-lg">ABTalks</span>
        </div>

        {/* Hero */}
        <h1
          className="text-[2.4rem] leading-[1.1] font-extrabold mt-8 animate-fadeUp"
          style={{ animationDelay: ".1s" }}
        >
          Build every day.
          <br />
          <span className="gradient-text">
            Get noticed by recruiters.
          </span>
        </h1>

        <p
          className="mt-4 text-gray-400 text-[15px] leading-relaxed animate-fadeUp"
          style={{ animationDelay: ".2s" }}
        >
          A 60-day coding challenge for Indian college students. Pick a track,
          ship something daily, and build a public proof-of-work streak
          recruiters can actually see.
        </p>

        {isLateNight && (
          <div
            className="mt-4 text-xs text-brand-400 bg-brand-500/10 border border-brand-500/20 rounded-lg px-3 py-2 inline-block animate-fadeUp"
            style={{ animationDelay: ".25s" }}
          >
            🌙 Coding this late? You're exactly who this was built for.
          </div>
        )}

        {/* CTA */}
        <div
          className="flex gap-3 mt-7 animate-fadeUp"
          style={{ animationDelay: ".3s" }}
        >
          <Link
            to="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-flame-500 to-flame-600 py-3.5 rounded-2xl font-semibold shadow-lg shadow-flame-600/30 active:scale-95 transition"
          >
            Start Challenge
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p
          className="text-[11px] text-gray-500 mt-2 animate-fadeUp"
          style={{ animationDelay: ".35s" }}
        >
          Free forever. Takes 2 minutes to set up.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mt-9">
          <StatCard
            icon={Users}
            value={stats.activeStudents}
            label="Active Students"
          />

          <StatCard
            icon={TrendingUp}
            value={stats.colleges}
            label="Colleges"
          />

          <StatCard
            icon={Flame}
            value={stats.avgStreak}
            label="Avg. Streak"
          />

          <StatCard
            icon={ShieldCheck}
            value={stats.commitsShipped}
            label="Commits"
          />
        </div>

        {/* How it works */}
        <h2 className="text-lg font-bold mt-12">
          How it works
        </h2>

        <div className="mt-4 space-y-3">
          <Step
            n="1"
            title="Pick your track"
            desc="Web Dev, DSA, ML or App Development."
          />

          <Step
            n="2"
            title="Ship daily proof"
            desc="One GitHub commit and one LinkedIn post every day."
          />

          <Step
            n="3"
            title="Keep your streak alive"
            desc="Miss a day? Streak Shields protect you."
          />
        </div>

        {/* Proof */}
        <div className="mt-10 bg-surface rounded-2xl p-5 border border-border">
          <p className="text-sm font-semibold mb-3">
            Daily proof of work
          </p>

          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-2 bg-surface2 rounded-xl px-3 py-2.5 text-xs">
              <GitBranch className="w-4 h-4 text-gray-400" />
              GitHub Commit
            </div>

            <div className="flex-1 flex items-center gap-2 bg-surface2 rounded-xl px-3 py-2.5 text-xs">
              <LinkIcon className="w-4 h-4 text-gray-400" />
              LinkedIn Post
            </div>
          </div>
        </div>

        <Link
          to="/dashboard"
          className="block text-center mt-10 bg-surface2 border border-border py-3.5 rounded-2xl font-semibold active:scale-95 transition"
        >
          I already have an account →
        </Link>

        <p className="text-center text-[11px] text-gray-600 mt-8">
          Built for students, by students. © 2026 ABTalks.
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-4">
      <Icon className="w-6 h-6 text-flame-500 mb-3" />

      <h3 className="text-xl font-bold">
        {value}
      </h3>

      <p className="text-xs text-gray-400 mt-1">
        {label}
      </p>
    </div>
  );
}

function Step({ n, title, desc }) {
  return (
    <div className="flex items-start gap-4 bg-surface border border-border rounded-2xl p-4">
      <div className="w-8 h-8 rounded-full bg-flame-500 flex items-center justify-center font-bold shrink-0">
        {n}
      </div>

      <div>
        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="text-sm text-gray-400 mt-1">
          {desc}
        </p>
      </div>
    </div>
  );
}