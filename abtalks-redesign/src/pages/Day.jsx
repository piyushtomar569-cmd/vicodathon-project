// function Day() {
//   return (
//     <div className="min-h-screen bg-gray-950 text-white p-6">

//       <h1 className="text-3xl font-bold">
//         Day 12
//       </h1>

//       <h2 className="text-xl mt-2 text-purple-400">
//         Authentication UI
//       </h2>

//       <div className="bg-gray-900 mt-8 p-5 rounded-xl">
//         <h3 className="font-bold">
//           Today's Goal
//         </h3>

//         <ul className="list-disc ml-5 mt-3 space-y-2">
//           <li>Create Login Page</li>
//           <li>Create Signup Page</li>
//           <li>Push Code to GitHub</li>
//           <li>Share on LinkedIn</li>
//         </ul>
//       </div>

//       <div className="mt-8 space-y-4">
//         <input
//           type="text"
//           placeholder="GitHub Repository Link"
//           className="w-full p-3 rounded bg-gray-800"
//         />

//         <input
//           type="text"
//           placeholder="LinkedIn Post Link"
//           className="w-full p-3 rounded bg-gray-800"
//         />

//         <button className="w-full bg-green-600 py-3 rounded-xl">
//           Submit
//         </button>
//       </div>

//     </div>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, GitBranch, CheckCircle2, Circle, Clock, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import { dayContent, student } from "../data/mockData";

const DAY_NUM = 12;

export default function Day() {
  const content = dayContent[DAY_NUM];
  const [checked, setChecked] = useState({});
  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggle = (i) => setChecked((c) => ({ ...c, [i]: !c[i] }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!githubUrl.includes("github.com")) return setError("Please paste a valid GitHub repo/commit link.");
    if (!linkedinUrl.includes("linkedin.com")) return setError("Please paste a valid LinkedIn post link.");
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-base text-white pb-24">
      <Navbar />
      <div className="max-w-md mx-auto px-5 pt-6 space-y-5">
        {/* Day nav */}
        <div className="flex items-center justify-between animate-fadeUp">
          <button className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center text-gray-500">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-center">
            <p className="text-[11px] text-gray-500">DAY {DAY_NUM} OF 60</p>
            <div className="flex gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`w-6 h-1 rounded-full ${i < 2 ? "bg-flame-500" : "bg-surface2"}`} />
              ))}
            </div>
          </div>
          <button className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center text-gray-400">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="animate-fadeUp">
          <p className="text-brand-400 text-xs font-semibold uppercase tracking-wide">{content.track}</p>
          <h1 className="text-2xl font-extrabold mt-1">{content.title}</h1>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
            <Clock className="w-3.5 h-3.5" /> ~{content.estMinutes} min build
          </div>
        </div>

        <p className="text-sm text-gray-400 leading-relaxed animate-fadeUp">{content.description}</p>

        {/* Requirements checklist */}
        <div className="bg-surface border border-border rounded-2xl p-4 animate-fadeUp">
          <p className="text-sm font-semibold mb-3">What to build</p>
          <div className="space-y-2.5">
            {content.requirements.map((r, i) => (
              <button
                key={i}
                onClick={() => toggle(i)}
                className="w-full flex items-start gap-2.5 text-left group"
              >
                {checked[i] ? (
                  <CheckCircle2 className="w-4.5 h-4.5 text-flame-500 shrink-0 mt-0.5 animate-popIn" />
                ) : (
                  <Circle className="w-4.5 h-4.5 text-gray-600 shrink-0 mt-0.5" />
                )}
                <span className={`text-sm ${checked[i] ? "text-gray-500 line-through" : "text-gray-200"}`}>{r}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Shield notice if streak is at risk */}
        {student.shields.remaining > 0 && (
          <div className="flex items-center gap-2 text-xs text-brand-400 bg-brand-500/10 border border-brand-500/20 rounded-xl px-3 py-2.5 animate-fadeUp">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            Miss the midnight deadline tonight and a Streak Shield covers you automatically.
          </div>
        )}

        {/* Submission */}
        {submitted ? (
          <div className="bg-flame-500/10 border border-flame-500/30 rounded-2xl p-6 text-center animate-popIn">
            <div className="w-14 h-14 rounded-full bg-flame-500 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <p className="font-bold">Day {DAY_NUM} complete! 🔥</p>
            <p className="text-xs text-gray-400 mt-1">Your streak is now {student.currentStreak + 1} days. See you tomorrow.</p>
            <Link to="/dashboard" className="inline-block mt-4 bg-surface2 border border-border px-5 py-2.5 rounded-xl text-sm font-semibold">
              Back to dashboard
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl p-4 space-y-3 animate-fadeUp">
            <p className="text-sm font-semibold">Submit your proof of work</p>

            <label className="flex items-center gap-2 bg-surface2 rounded-xl px-3 border border-border focus-within:border-flame-500 transition">
              <GitBranch className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="github.com/you/repo/commit/..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-600"
              />
            </label>

            <label className="flex items-center gap-2 bg-surface2 rounded-xl px-3 border border-border focus-within:border-flame-500 transition">
              <Link className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="linkedin.com/posts/..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-600"
              />
            </label>

            {error && <p className="text-xs text-red-400">{error}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-flame-500 to-flame-600 py-3.5 rounded-xl font-semibold active:scale-95 transition shadow-lg shadow-flame-600/25"
            >
              Submit & Continue Streak
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// export default Day;