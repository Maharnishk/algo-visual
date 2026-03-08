import React from 'react';
import { Sparkles, Dices } from 'lucide-react';

export default function InputPanel({
    arraySize,
    setArraySize,
    generateArray,
    disabled
}) {
    return (
        <div className="glass-panel p-6 rounded-2xl w-full transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] bg-white/60">

            <div className="flex flex-col sm:flex-row gap-6 items-center justify-between">
                <div className="flex-1 w-full space-y-3">
                    <div className="flex justify-between items-center text-sm font-semibold text-slate-600 tracking-wide">
                        <label htmlFor="array-size-auto" className="cursor-pointer">Array Size</label>
                        <span className="bg-blue-50 text-blue-600 py-1 px-3 rounded-full text-xs font-bold tracking-wide border border-blue-100 shadow-sm">
                            {arraySize} Elements
                        </span>
                    </div>
                    <div className="relative pt-1 pb-1">
                        <input
                            id="array-size-auto"
                            type="range"
                            min="5"
                            max="50"
                            value={arraySize}
                            onChange={(e) => setArraySize(Number(e.target.value))}
                            disabled={disabled}
                            className="relative w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed z-10"
                        />
                    </div>
                </div>

                <button
                    onClick={generateArray}
                    disabled={disabled}
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 border border-blue-200 hover:from-blue-200 hover:to-purple-200 text-slate-700 font-bold rounded-xl shadow-sm hover:shadow-md focus:ring-4 focus:ring-blue-100 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform active:scale-95 disabled:hover:scale-100 pastel-button"
                >
                    <Dices size={18} className={`text-blue-500 ${disabled ? "" : "group-hover:animate-bounce"}`} />
                    <span>Randomize</span>
                </button>
            </div>
        </div>
    );
}
