import React from 'react';
import { Calendar, ListTodo, Target, Timer, Droplets } from 'lucide-react';
import TaskManager from './TaskManager';
import HabitTracker from './HabitTracker';
import PomodoroTimer from './PomodoroTimer';
import WaterTracker from './WaterTracker';

const Dashboard = () => {
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  // Sample stats (will be replaced with real state later)
  const pendingTasks = 0;
  const habitsCompleted = 0;
  const focusSessions = 0;
  const waterConsumed = 0;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8" />
          <div>
            <h1 className="text-3xl font-bold">{dateStr}</h1>
            <p className="text-indigo-100 mt-1">Your Daily Overview</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <ListTodo className="w-6 h-6 text-blue-600" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending Tasks</p>
              <p className="text-2xl font-bold">{pendingTasks}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-green-600" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Habits Done</p>
              <p className="text-2xl font-bold">{habitsCompleted}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <Timer className="w-6 h-6 text-purple-600" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Focus Sessions</p>
              <p className="text-2xl font-bold">{focusSessions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3">
            <Droplets className="w-6 h-6 text-cyan-600" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Water (glasses)</p>
              <p className="text-2xl font-bold">{waterConsumed}/8</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
        <h2 className="text-xl font-bold mb-4">Today's Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Tasks</h3>
            <TaskManager compact />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Habits</h3>
            <HabitTracker compact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
