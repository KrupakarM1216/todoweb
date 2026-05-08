import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskManager from './components/TaskManager';
import HabitTracker from './components/HabitTracker';
import Schedule from './components/Schedule';
import PomodoroTimer from './components/PomodoroTimer';
import Journal from './components/Journal';
import WaterTracker from './components/WaterTracker';
import { useState } from 'react';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <div className="flex-1 p-6 overflow-y-auto">
        {activeSection === 'dashboard' && <Dashboard />}
        {activeSection === 'tasks' && <TaskManager />}
        {activeSection === 'habits' && <HabitTracker />}
        {activeSection === 'schedule' && <Schedule />}
        {activeSection === 'timer' && <PomodoroTimer />}
        {activeSection === 'journal' && <Journal />}
        {activeSection === 'water' && <WaterTracker />}
      </div>
    </div>
  );
}

export default App;
