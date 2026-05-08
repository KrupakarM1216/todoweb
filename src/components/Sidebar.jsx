import React from 'react';
import { Home, ListTodo, Target, Clock, Timer, BookOpen, Droplets } from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const sections = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'tasks', label: 'Tasks', icon: ListTodo },
    { id: 'habits', label: 'Habits', icon: Target },
    { id: 'schedule', label: 'Schedule', icon: Clock },
    { id: 'timer', label: 'Timer', icon: Timer },
    { id: 'journal', label: 'Journal', icon: BookOpen },
    { id: 'water', label: 'Water', icon: Droplets },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">DayFlow</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Daily Activity Assistant</p>
      </div>
      <nav className="mt-4 space-y-2 px-4">
        {sections.map(section => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{section.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
