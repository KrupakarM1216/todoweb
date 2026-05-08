import React, { useState, useEffect } from 'react';
import { BookOpen, Save } from 'lucide-react';

const Journal = () => {
  const [note, setNote] = useState('');
  const [lastSaved, setLastSaved] = useState(null);
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Load saved note for today
  useEffect(() => {
    const savedNote = localStorage.getItem(`journal_${today}`);
    if (savedNote) {
      setNote(savedNote);
    }
  }, [today]);

  // Auto-save note when it changes
  useEffect(() => {
    if (note !== null) {
      localStorage.setItem(`journal_${today}`, note);
      setLastSaved(new Date());
    }
  }, [note, today]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <BookOpen className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold">Daily Journal</h2>
      </div>

      <p className="text-sm text-gray-500 mb-4">{today}</p>

      <div className="relative">
        <textarea
          className="w-full h-64 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write your thoughts, reflections, or tasks for today..."
          rows="8"
        />

        <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-gray-500">
          <Save className="w-3 h-3" />
          {lastSaved ? `Saved ${lastSaved.toLocaleTimeString()}` : 'Not saved'}
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-2">Your note is automatically saved as you type.</p>
    </div>
  );
};

export default Journal;