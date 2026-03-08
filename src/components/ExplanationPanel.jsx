import React from 'react';
import { Info } from 'lucide-react';

export default function ExplanationPanel({ message }) {
    return (
        <div className="bg-gradient-to-r from-indigo-50 leading-relaxed to-blue-50 border border-indigo-100 p-5 rounded-2xl shadow-sm w-full flex items-start gap-4 transition-all duration-300">
            <div className="flex-shrink-0 bg-indigo-100 p-2 rounded-lg text-indigo-600 mt-0.5">
                <Info size={20} />
            </div>
            <div>
                <h3 className="font-semibold text-indigo-900 mb-1">Current Operation</h3>
                <p className="text-indigo-800/80 font-medium text-lg min-h-[1.75rem] transition-all">
                    {message || "Ready to sort."}
                </p>
            </div>
        </div>
    );
}
