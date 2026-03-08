import React from 'react';
import { Play, Pause, RotateCcw, FastForward, StepForward } from 'lucide-react';

export default function Controls({
    sortingState,
    startSort,
    pauseSort,
    resumeSort,
    resetSort,
    speed,
    setSpeed,
}) {
    const isRunning = sortingState === 'running';
    const isIdle = sortingState === 'idle';
    const isPaused = sortingState === 'paused';
    const isFinished = sortingState === 'finished';

    const speedMs = 2150 - speed;

    return (
        <div className="glass-panel p-6 rounded-2xl w-full flex flex-col md:flex-row gap-8 items-center justify-between transition-all duration-300 bg-white/60">

            <div className="flex flex-wrap items-center justify-center gap-4 w-full md:w-auto">
                {(isIdle || isFinished) && (
                    <button
                        onClick={startSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-white/80 border border-teal-200 text-teal-700 font-bold rounded-xl shadow-sm hover:shadow-md hover:bg-teal-50 focus:ring-4 focus:ring-teal-100 transition-all flex items-center justify-center gap-2 pastel-button"
                    >
                        <Play size={18} className="fill-current" />
                        <span>Start</span>
                    </button>
                )}

                {isRunning && (
                    <button
                        onClick={pauseSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-white/80 border border-amber-200 text-amber-600 font-bold rounded-xl shadow-sm hover:shadow-md hover:bg-amber-50 focus:ring-4 focus:ring-amber-100 transition-all flex items-center justify-center gap-2 pastel-button"
                    >
                        <Pause size={18} className="fill-current" />
                        <span>Pause</span>
                    </button>
                )}

                {isPaused && (
                    <button
                        onClick={resumeSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-white/80 border border-blue-200 text-blue-600 font-bold rounded-xl shadow-sm hover:shadow-md hover:bg-blue-50 focus:ring-4 focus:ring-blue-100 transition-all flex items-center justify-center gap-2 pastel-button"
                    >
                        <StepForward size={18} className="fill-current" />
                        <span>Resume</span>
                    </button>
                )}

                <button
                    onClick={resetSort}
                    disabled={isIdle}
                    className={`flex-1 md:flex-none px-6 py-3 font-bold rounded-xl transition-all flex items-center justify-center gap-2 pastel-button ${isIdle
                            ? "bg-slate-50/50 text-slate-400 cursor-not-allowed border border-slate-200"
                            : "bg-white/80 text-rose-500 hover:bg-rose-50 hover:text-rose-600 border border-rose-200 shadow-sm hover:shadow-md focus:ring-4 focus:ring-rose-100"
                        }`}
                >
                    <RotateCcw size={18} />
                    <span>Reset</span>
                </button>
            </div>

            <div className="flex-1 w-full space-y-3 md:pl-8 md:border-l border-slate-200/60 p-1">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-600">
                    <label htmlFor="speed-control" className="flex items-center gap-2 cursor-pointer uppercase tracking-wider text-xs">
                        <FastForward size={16} className="text-teal-500" />
                        Playback Speed
                    </label>
                    <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                        {speedMs}ms / step
                    </span>
                </div>
                <div className="relative pt-1 pb-2">
                    <input
                        id="speed-control"
                        type="range"
                        min="150"
                        max="2000"
                        step="50"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        className="relative w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:ring-offset-2 focus:ring-offset-white"
                        style={{ direction: 'rtl' }}
                    />
                </div>
                <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400 px-1">
                    <span>Fast</span>
                    <span>Slow</span>
                </div>
            </div>
        </div>
    );
}
