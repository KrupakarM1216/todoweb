import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, CheckCircle } from 'lucide-react';

const WORK_SECONDS = 25 * 60; // 25 minutes
const BREAK_SECONDS = 5 * 60; // 5 minutes

const PomodoroTimer = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [sessionCount, setSessionCount] = useState(0);

  const intervalRef = useRef(null);

  const startTimer = () => {
    if (isRunning) return;
    setIsRunning(true);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsWorkSession(true);
    setSecondsLeft(WORK_SECONDS);
    setSessionCount(0);
  };

  // Tick every second when running
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // Session finished – switch type
            clearInterval(intervalRef.current);
            const nextIsWork = !isWorkSession;
            setIsWorkSession(nextIsWork);
            setIsRunning(false);
            setSecondsLeft(nextIsWork ? WORK_SECONDS : BREAK_SECONDS);
            setSessionCount((c) => c + 1);
            return nextIsWork ? WORK_SECONDS : BREAK_SECONDS;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isWorkSession]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Circular progress calculations
  const total = isWorkSession ? WORK_SECONDS : BREAK_SECONDS;
  const progress = ((total - secondsLeft) / total) * 100;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="max-w-sm mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-4">Pomodoro Timer</h2>
      <svg className="w-32 h-32 mx-auto mb-4" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300 ease-linear"
          strokeLinecap="round"
        />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fontSize="12"
          fill="currentColor"
          className="font-mono"
        >
          {formatTime(secondsLeft)}
        </text>
      </svg>

      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className="flex items-center gap-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 rounded hover:bg-gray-400 transition"
        >
          <Square size={16} /> Reset
        </button>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
        {isWorkSession ? 'Work Session' : 'Break Time'}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Completed Sessions: {sessionCount}
      </p>
    </div>
  );
};

export default PomodoroTimer;
