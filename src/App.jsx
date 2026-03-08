import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ArrayInput from './components/ArrayInput';
import Bars from './components/Bars';
import Explanation from './components/Explanation';
import Controls from './components/Controls';
import { insertionSortSteps } from './algorithms/insertionSort';

function App() {
  const [arraySize, setArraySize] = useState(15);
  const [array, setArray] = useState([]);
  const [speed, setSpeed] = useState(1000);
  const [sortingState, setSortingState] = useState('idle');

  const [stepData, setStepData] = useState({
    keyIndex: -1,
    comparedIndices: [],
    shiftedIndices: [],
    sortedUntil: -1,
    message: ''
  });

  const generatorRef = useRef(null);
  const timerRef = useRef(null);

  const generateRandomArray = useCallback((size) => {
    const newArr = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArr);
    setStepData({
      keyIndex: -1,
      comparedIndices: [],
      shiftedIndices: [],
      sortedUntil: -1,
      message: 'Generated new array. Ready to sort.'
    });
    setSortingState('idle');
    if (generatorRef.current) generatorRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const setManualArray = useCallback((newArr) => {
    setArray(newArr);
    setArraySize(newArr.length);
    setStepData({
      keyIndex: -1,
      comparedIndices: [],
      shiftedIndices: [],
      sortedUntil: -1,
      message: 'Manually set array. Ready to sort.'
    });
    setSortingState('idle');
    if (generatorRef.current) generatorRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    generateRandomArray(arraySize);
  }, [arraySize, generateRandomArray]);

  const processNextStep = useCallback(() => {
    if (!generatorRef.current) return;

    const { value, done } = generatorRef.current.next();

    if (done) {
      setSortingState('finished');
      generatorRef.current = null;
      return;
    }

    setArray(value.array);
    setStepData({
      keyIndex: value.keyIndex,
      comparedIndices: value.comparedIndices,
      shiftedIndices: value.shiftedIndices,
      sortedUntil: value.sortedUntil,
      message: value.message
    });

    const currentSpeedMs = 2150 - speed;
    timerRef.current = setTimeout(processNextStep, currentSpeedMs);
  }, [speed]);

  useEffect(() => {
    if (sortingState === 'running') {
      const currentSpeedMs = 2150 - speed;
      timerRef.current = setTimeout(processNextStep, currentSpeedMs);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sortingState, speed, processNextStep]);

  const startSort = () => {
    if (sortingState === 'idle') {
      generatorRef.current = insertionSortSteps(array);
    }
    setSortingState('running');
  };

  const pauseSort = () => {
    setSortingState('paused');
  };

  const resumeSort = () => {
    setSortingState('running');
  };

  const resetSort = () => {
    generateRandomArray(arraySize);
  };

  return (
    <div className="min-h-screen relative overflow-hidden text-slate-700 py-10 px-4 sm:px-6 lg:px-8 font-sans selection:bg-teal-100 selection:text-teal-900 pb-20">

      {/* Soft aesthetic background blobs */}
      <div className="absolute top-[-5%] left-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-[100px] pointer-events-none z-0 opacity-60"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-100 rounded-full blur-[100px] pointer-events-none z-0 opacity-60"></div>
      <div className="absolute top-[30%] left-[80%] w-[30%] h-[30%] bg-teal-50 rounded-full blur-[80px] pointer-events-none z-0 opacity-70"></div>

      <div className="max-w-4xl mx-auto space-y-7 relative z-10">

        <Header />

        {/* Configurations Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ArrayInput
            onSetArray={setManualArray}
            disabled={sortingState === 'running' || sortingState === 'paused'}
          />
          <InputPanel
            arraySize={arraySize}
            setArraySize={setArraySize}
            generateArray={() => generateRandomArray(arraySize)}
            disabled={sortingState === 'running' || sortingState === 'paused'}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-500 tracking-wider mix-blend-multiply opacity-80 mt-2 mb-2">
          <LegendItem color="bg-[var(--color-default)]" label="UNSORTED" />
          <LegendItem color="bg-[var(--color-key)]" label="KEY ELEMENT" />
          <LegendItem color="bg-[var(--color-compare)]" label="COMPARING" />
          <LegendItem color="bg-[var(--color-shift)]" label="SHIFTING" />
          <LegendItem color="bg-[var(--color-sorted)]" label="SORTED" />
        </div>

        {/* Main Visualization */}
        <div className="relative transform transition-all duration-500">
          <Bars
            array={array}
            keyIndex={stepData.keyIndex}
            comparedIndices={stepData.comparedIndices}
            shiftedIndices={stepData.shiftedIndices}
            sortedUntil={stepData.sortedUntil}
            speedMs={2150 - speed}
          />
        </div>

        <Explanation message={stepData.message} />

        <Controls
          sortingState={sortingState}
          startSort={startSort}
          pauseSort={pauseSort}
          resumeSort={resumeSort}
          resetSort={resetSort}
          speed={speed}
          setSpeed={setSpeed}
        />

      </div>
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-white/60 bg-white/40 shadow-sm transition-colors">
      <div className={`w-3.5 h-3.5 rounded-full ${color} shadow-sm border border-black/5`}></div>
      <span className="text-[10px] text-slate-600 font-bold">{label}</span>
    </div>
  );
}

export default App;
