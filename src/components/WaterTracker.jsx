import React, { useState, useEffect } from 'react';
import { Droplets, CheckCircle } from 'lucide-react';

const WaterTracker = () => {
  const [waterCount, setWaterCount] = useState(0);
  const GOAL = 8;

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('waterCount');
    if (saved !== null) {
      setWaterCount(parseInt(saved, 10));
    }
  }, []);

  // Save to localStorage whenever count changes
  useEffect(() => {
    localStorage.setItem('waterCount', waterCount.toString());
  }, [waterCount]);

  const increment = () => {
    if (waterCount < GOAL) setWaterCount(waterCount + 1);
  };

  const decrement = () => {
    if (waterCount > 0) setWaterCount(waterCount - 1);
  };

  const reset = () => {
    setWaterCount(0);
  };

  const progress = Math.min((waterCount / GOAL) * 100, 100);

  return (
    <div className="space-y-6 max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Droplets className="w-12 h-12 text-blue-500 mb-2" />
          <h2 className="text-3xl font-bold">Water Tracker</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          Track your daily hydration. Goal: {GOAL} glasses
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-6">
        <div
          className={`bg-blue-600 h-4 rounded-full transition-all duration-500 ease-out w-[${progress}%]`}
          role="progressbar"
          aria-valuenow={waterCount}
          aria-valuemin={0}
          aria-valuemax={GOAL}
        >
          <span className="sr-only">{waterCount} / {GOAL} glasses</span>
        </div>
      </div>

      {/* Count Display */}
      <div className="flex items-center justify-center space-x-4 mb-6">
        <button
          onClick={decrement}
          className="p-2 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          disabled={waterCount === 0}
        >
          <Droplets className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div className="text-4xl font-bold text-blue-600 min-w-[3ch] text-center">{waterCount}</div>
        <button
          onClick={increment}
          className="p-2 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          disabled={waterCount >= GOAL}
        >
          <Droplets className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Status Message */}
      <div className="text-center py-4">
        {waterCount >= GOAL ? (
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="font-medium text-green-600">Goal reached! 💧</span>
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-300">
            {GOAL - waterCount} more glasses to reach your goal
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-3">
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-700 text-white rounded hover:bg-gray-400"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default WaterTracker;