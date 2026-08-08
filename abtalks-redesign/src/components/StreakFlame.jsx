import { Flame } from "lucide-react";

export default function StreakFlame({ streak }) {
  const isZero = streak === 0;

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <div
        className={`relative w-24 h-24 rounded-full flex items-center justify-center ${
          isZero ? "bg-surface2" : "bg-gradient-to-br from-flame-400 to-flame-600 animate-pulseRing"
        }`}
      >
        <Flame
          className={`w-11 h-11 ${isZero ? "text-gray-600" : "text-white animate-flicker"}`}
          fill="currentColor"
        />
      </div>
      <p className="mt-3 text-4xl font-extrabold tabular-nums">
        {streak}
        <span className="text-base font-medium text-gray-400 ml-1">
          {streak === 1 ? "day" : "days"}
        </span>
      </p>
      <p className="text-xs text-gray-500 mt-0.5">
        {isZero ? "Start your streak today" : "current streak"}
      </p>
    </div>
  );
}