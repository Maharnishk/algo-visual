import React from 'react';
import { Info, ArrowRightLeft, ArrowRight, CheckCircle2, LocateFixed } from 'lucide-react';

export default function Explanation({ message }) {

    // Determine icon based on message content
    const getIconInfo = () => {
        if (!message) return { icon: <Info size={24} className="text-slate-400" />, color: 'bg-slate-100', border: 'border-slate-200' };

        if (message.toLowerCase().includes('comparing')) {
            return { icon: <ArrowRightLeft size={24} className="text-amber-500" />, color: 'bg-amber-50', border: 'border-amber-100' };
        }
        if (message.toLowerCase().includes('shifting')) {
            return { icon: <ArrowRight size={24} className="text-blue-500" />, color: 'bg-blue-50', border: 'border-blue-100' };
        }
        if (message.toLowerCase().includes('inserting')) {
            return { icon: <LocateFixed size={24} className="text-purple-500" />, color: 'bg-purple-50', border: 'border-purple-100' };
        }
        if (message.toLowerCase().includes('sorted')) {
            return { icon: <CheckCircle2 size={24} className="text-teal-600" />, color: 'bg-teal-50', border: 'border-teal-100' };
        }

        return { icon: <Info size={24} className="text-slate-500" />, color: 'bg-slate-100', border: 'border-slate-200' };
    };

    const { icon, color, border } = getIconInfo();

    return (
        <div className="glass-panel p-6 rounded-2xl w-full flex items-center gap-5 transition-all duration-500 bg-white/60">
            <div className={`flex-shrink-0 p-4 rounded-xl shadow-sm border ${color} ${border} transition-colors duration-500`}>
                {icon}
            </div>
            <div className="flex-1">
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1.5 flex items-center gap-2">
                    <span>Live Operations</span>
                    {message && (
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                        </span>
                    )}
                </h3>
                <p className="text-slate-700 font-medium text-lg leading-relaxed min-h-[1.75rem] transition-all duration-300">
                    {message || "Array ready. Press 'Start' to visualize."}
                </p>
            </div>
        </div>
    );
}
