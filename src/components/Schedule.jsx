import React, { useState, useEffect } from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';

const Schedule = () => {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('schedule_events');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('schedule_events', JSON.stringify(events));
  }, [events]);

  const [newEvent, setNewEvent] = useState({ title: '', startTime: '', endTime: '' });

  const addEvent = () => {
    if (!newEvent.title.trim() || !newEvent.startTime || !newEvent.endTime) return;
    const event = {
      id: Date.now().toString(),
      ...newEvent,
    };
    setEvents([...events, event].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    setNewEvent({ title: '', startTime: '', endTime: '' });
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  // Generate time slots for visual timeline (6 AM to 11 PM)
  const timeSlots = [];
  for (let h = 6; h <= 23; h++) {
    const hour = h.toString().padStart(2, '0');
    timeSlots.push(`${hour}:00`);
    timeSlots.push(`${hour}:30`);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Today's Schedule</h2>

      {/* Add Event Form */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
        <div className="flex flex-col md:flex-row gap-2">
          <input
            type="text"
            placeholder="Event title"
            className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={newEvent.title}
            onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
          />
          <input
            type="time"
            className="px-3 py-2 border rounded"
            value={newEvent.startTime}
            onChange={e => setNewEvent({ ...newEvent, startTime: e.target.value })}
          />
          <input
            type="time"
            className="px-3 py-2 border rounded"
            value={newEvent.endTime}
            onChange={e => setNewEvent({ ...newEvent, endTime: e.target.value })}
          />
          <button
            onClick={addEvent}
            className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      {/* Timeline View */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="relative">
          {timeSlots.map((slot, idx) => {
            const isHalf = slot.endsWith('30');
            return (
              <div key={slot} className={`flex items-center ${isHalf ? 'h-6' : 'h-8'}`}>
                {!isHalf && (
                  <>
                    <div className="w-16 text-xs text-gray-500 text-right pr-2">{slot}</div>
                    <div className="w-4 border-l-2 border-gray-300 h-full"></div>
                  </>
                )}
                {isHalf && <div className="w-16"></div>}
              </div>
            );
          })}

          {/* Render events on timeline */}
          {events.map(event => {
            const startMin = parseInt(event.startTime.split(':')[0]) * 60 + parseInt(event.startTime.split(':')[1]);
            const endMin = parseInt(event.endTime.split(':')[0]) * 60 + parseInt(event.endTime.split(':')[1]);
            const top = ((startMin - 360) / (18 * 60)) * 100; // 6 AM = 360 min
            const height = ((endMin - startMin) / (18 * 60)) * 100;
            return (
              <div
                key={event.id}
                className="absolute left-20 bg-indigo-100 dark:bg-indigo-900 border-l-4 border-indigo-600 p-2 rounded text-sm cursor-pointer hover:bg-indigo-200 dark:hover:bg-indigo-800"
                style={{ top: `${top}%`, height: `${height}%`, width: 'calc(100% - 5rem)' }}
                onClick={() => deleteEvent(event.id)}
              >
                <div className="font-medium">{event.title}</div>
                <div className="text-xs text-gray-600">{event.startTime} - {event.endTime}</div>
                <button className="absolute top-1 right-1 text-red-500 hover:text-red-700">
                  <Trash2 size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {events.length === 0 && (
        <p className="text-center text-gray-500 py-8">No events scheduled for today. Add one above!</p>
      )}
    </div>
  );
};

export default Schedule;
