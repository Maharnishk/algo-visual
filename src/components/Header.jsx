import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Header({ algorithm }) {
    const titles = {
        insertion: "Insertion Sort",
        bubble: "Bubble Sort",
        merge: "Merge Sort"
    };

    return (
        <header className="text-center mb-10 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 bg-white/40 blur-[50px] pointer-events-none -z-10"></div>

            <div className="inline-flex items-center justify-center gap-3 mb-3">
                <Sparkles className="text-teal-400 opacity-60 animate-pulse" size={26} />
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400 drop-shadow-sm filter">
                    {titles[algorithm] || "Sorting Algorithm"}
                </h1>
                <Sparkles className="text-blue-400 opacity-60 animate-pulse delay-150" size={26} />
            </div>

            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-normal tracking-wide min-h-[56px]">
                {algorithm === 'insertion' && (
                    <>Experience the calm visual flow of the algorithm. Watch elements <span className="text-amber-500 font-medium bg-amber-50 px-1 rounded">compare</span>, <span className="text-blue-500 font-medium bg-blue-50 px-1 rounded">shift</span>, and <span className="text-teal-600 font-medium bg-teal-50 px-1 rounded">insert</span> into perfect order.</>
                )}
                {algorithm === 'bubble' && (
                    <>Watch the largest elements gracefully <span className="text-teal-600 font-medium bg-teal-50 px-1 rounded">bubble up</span> to their correct positions. Notice how they <span className="text-amber-500 font-medium bg-amber-50 px-1 rounded">compare</span> and <span className="text-blue-500 font-medium bg-blue-50 px-1 rounded">swap</span> along the way.</>
                )}
                {algorithm === 'merge' && (
                    <>Witness the power of divide and conquer. See arrays split, <span className="text-amber-500 font-medium bg-amber-50 px-1 rounded">compare</span> sub-elements, and <span className="text-blue-500 font-medium bg-blue-50 px-1 rounded">merge</span> beautifully back together.</>
                )}
            </p>
        </header>
    );
}
