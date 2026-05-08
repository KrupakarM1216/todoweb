import React, { useState } from 'react';
import useHabits from '../hooks/useHabits';
import { CheckSquare, Square, Plus, Calendar } from 'lucide-react';

// Utility to get the last 7 dates (including today) in 'MM/DD' format
function getLast7Days() {
  const dates = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    dates.push({
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      key: d.toDateString()
    });
  }
  return dates;
}

const HabitTracker = ({ compact }) => {
  const { habits, addHabit, updateTodayCompletion } = useHabits();
  const [newHabit, setNewHabit] = useState('');
  const last7 = getLast7Days();

  const handleAdd = () => {
    if (!newHabit.trim()) return;
    addHabit(newHabit.trim());
    setNewHabit('');
  };

  const toggleToday = (habitId) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;
    const todayKey = new Date().toDateString();
    const todayIndex = last7.findIndex(d => d.key === todayKey);
    const current = habit.completed[todayIndex] ?? false;
    updateTodayCompletion(habitId, !current);
  };

  // Compact version for dashboard – just show streak summary
  if (compact) {
    return (
      <div className="space-y-2">
        {habits.length === 0 && <p className="text-gray-500">No habits yet.</p>}
        {habits.map(h => (
          <div key={h.id} className="flex items-center justify-between">
            <span>{h.name}</span>
            <span className="font-medium">Streak: {h.streak}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Add new habit form */}
      <div className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="New habit name"
          className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={newHabit}
          onChange={e => setNewHabit(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          <Plus size={16} /> Add
        </button>
      </div>

      {/* Habit list with 7‑day heatmap */}
      <div className="space-y-4">
        {habits.map(habit => (
          <div key={habit.id} className="bg-gray-50 dark:bg-gray-800 p-3 rounded border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">{habit.name}</h3>
              <span className="text-sm text-gray-600">Streak: {habit.streak}</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {last7.map((day, idx) => {
                const completed = habit.completed[idx] ?? false;
                const isToday = idx === last7.length - 1;
                return (
                  <button
                    key={day.key}
                    onClick={() => isToday && toggleToday(habit.id)}
                    className={`p-2 rounded ${completed ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'} ${isToday ? 'border-2 border-indigo-500' : ''}`}
                    title={day.label}
                  >
                    {completed ? <CheckSquare size={16} /> : <Square size={16} />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {habits.length === 0 && (
          <p className="text-center text-gray-500">No habits tracked – add one above.</p>
        )}
      </div>
    </div>
  );
};

export default HabitTracker;
