import React, { useState } from 'react';
import { PencilLine } from 'lucide-react';

export default function ArrayInput({ onSetArray, disabled }) {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');

    const handleSetArray = () => {
        if (!inputValue.trim()) {
            setError('Input cannot be empty.');
            return;
        }

        const parts = inputValue.split(',').map(s => s.trim()).filter(s => s !== '');
        if (parts.length === 0) {
            setError('Please enter some numbers.');
            return;
        }

        const newArray = [];
        for (const part of parts) {
            const num = Number(part);
            if (isNaN(num)) {
                setError(`Invalid entry: "${part}". Please enter numbers.`);
                return;
            }
            newArray.push(num);
        }

        setError('');
        onSetArray(newArray);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSetArray();
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl w-full transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] bg-white/60">
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                <div className="flex-1 w-full space-y-2">
                    <label htmlFor="manual-array-input" className="block text-sm font-semibold text-slate-600 tracking-wide">
                        Custom Array
                    </label>
                    <div className="relative group">
                        <input
                            id="manual-array-input"
                            type="text"
                            value={inputValue}
                            onChange={(e) => {
                                setInputValue(e.target.value);
                                if (error) setError('');
                            }}
                            onKeyDown={handleKeyDown}
                            disabled={disabled}
                            placeholder="Enter values (e.g. 4, 2, 7, 1, 9)"
                            className={`relative w-full px-5 py-3 rounded-xl glass-input placeholder-slate-400 transition-all font-mono text-lg z-10 ${error
                                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-200'
                                    : 'focus:border-teal-300 focus:ring-teal-100 hover:border-slate-300'
                                }`}
                        />
                    </div>
                    <div className="flex justify-between items-start mt-2 min-h-[1.25rem]">
                        <span className="text-xs text-slate-500 font-medium">
                            Hint: use commas to separate numbers
                        </span>
                        {error && (
                            <span className="text-xs text-rose-500 font-semibold ml-2">
                                {error}
                            </span>
                        )}
                    </div>
                </div>

                <button
                    onClick={handleSetArray}
                    disabled={disabled}
                    className="w-full sm:w-auto px-6 py-3 sm:mt-0 bg-white/80 border border-slate-200 text-teal-700 font-bold rounded-xl shadow-sm hover:bg-teal-50 hover:border-teal-200 hover:text-teal-800 focus:ring-4 focus:ring-teal-100 focus:outline-none transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform disabled:hover:scale-100 pastel-button"
                    style={{ alignSelf: 'center' }}
                >
                    <PencilLine size={18} />
                    <span>Apply Array</span>
                </button>
            </div>
        </div>
    );
}
