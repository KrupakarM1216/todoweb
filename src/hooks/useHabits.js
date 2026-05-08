// Hook to manage habits data
import { useState, useEffect } from 'react';

const HABITS_KEY = 'dayflow_habits';

export default function useHabits() {
  const [habits, setHabits] = useState(() => {
    try {
      const saved = window.localStorage.getItem(HABITS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.warn('Error loading habits:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    } catch (error) {
      console.warn('Error saving habits:', error);
    }
  }, [habits]);

  // Helper to add a new habit
  function addHabit(name, dailyGoal = '') {
    const newHabit = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name,
      dailyGoal,
      completed: [false, false, false, false, false, false, false], // 7 days
      streak: 0
    };
    setHabits([...habits, newHabit]);
  }

  // Helper to update completion for today
  function updateTodayCompletion(habitId, completed) {
    const todayIndex = new Date().getDay(); // 0-6 (Sun-Sat)
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const updated = { ...habit };
        updated.completed[todayIndex] = completed;
        // Calculate streak
        let streak = 0;
        for (let i = todayIndex; i >= 0; i--) {
          if (!updated.completed[i]) break;
          streak++;
        }
        updated.streak = streak;
        return updated;
      }
      return habit;
    }));
  }

  return {
    habits,
    addHabit,
    updateTodayCompletion
  };
}