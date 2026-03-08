import React from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import classNames from 'classnames';

export default function InsertionSortControls({
    sortingState, // 'idle', 'running', 'paused', 'finished'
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

    const speedMs = 2150 - speed; // speed is 150 to 2000, invert it so higher is faster if needed

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 w-full flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto">
                {(isIdle || isFinished) && (
                    <button
                        onClick={startSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md shadow-indigo-200 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                    >
                        <Play size={18} fill="currentColor" />
                        Start Sorting
                    </button>
                )}

                {isRunning && (
                    <button
                        onClick={pauseSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-amber-500 text-white font-bold rounded-xl shadow-md shadow-amber-200 hover:bg-amber-600 focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                    >
                        <Pause size={18} fill="currentColor" />
                        Pause
                    </button>
                )}

                {isPaused && (
                    <button
                        onClick={resumeSort}
                        className="flex-1 md:flex-none px-6 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-md shadow-emerald-200 hover:bg-emerald-600 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                    >
                        <Play size={18} fill="currentColor" />
                        Resume
                    </button>
                )}

                <button
                    onClick={resetSort}
                    disabled={isIdle}
                    className={classNames(
                        "flex-1 md:flex-none px-6 py-3 font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 transform active:scale-95",
                        isIdle
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-transparent hover:border-rose-200"
                    )}
                >
                    <RotateCcw size={18} />
                    Reset
                </button>
            </div>

            <div className="flex-1 w-full space-y-2 md:pl-8 md:border-l border-slate-100">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label htmlFor="speed-control" className="flex items-center gap-2 cursor-pointer">
                        <FastForward size={16} className="text-slate-400" />
                        Animation Speed
                    </label>
                    <span className="text-xs font-bold text-slate-500 tracking-wide">
                        {speedMs}ms / step
                    </span>
                </div>
                <input
                    id="speed-control"
                    type="range"
                    min="150"
                    max="2000"
                    step="50"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    style={{ direction: 'rtl' }} /* Inverse so right is faster (lower ms) */
                />
                <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400 mt-1 px-1">
                    <span>Fast</span>
                    <span>Slow</span>
                </div>
            </div>
        </div>
    );
}
