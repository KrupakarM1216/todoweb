import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { Plus, CheckCircle, XCircle, Edit2 } from 'lucide-react';

// Helper to generate simple IDs (timestamp based)
const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 5);

const PRIORITY_OPTIONS = [
  { value: 'high', label: 'High', color: 'bg-red-600' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-600' },
  { value: 'low', label: 'Low', color: 'bg-green-600' },
];

const TaskManager = ({ compact }) => {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueTime, setDueTime] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = {
      id: generateId(),
      text: newTask.trim(),
      priority,
      dueTime,
      completed: false,
    };
    setTasks([...tasks, task]);
    setNewTask('');
    setPriority('medium');
    setDueTime('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Simple edit functionality (inline editing)
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editText.trim() } : t));
    setEditingId(null);
    setEditText('');
  };

  // Render compact view: just list tasks without form
  if (compact) {
    return (
      <div className="space-y-2">
        {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
        {tasks.map(task => (
          <div key={task.id} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded">
            <span className={`${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</span>
            <span className={`px-2 py-0.5 text-xs rounded ${PRIORITY_OPTIONS.find(p => p.value === task.priority).color} text-white`}>{task.priority}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Add Task Form */}
      <div className="flex flex-col md:flex-row gap-2 items-start md:items-end bg-white dark:bg-gray-800 p-4 rounded shadow">
        <input
          type="text"
          placeholder="New task description"
          className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <select
          className="px-2 py-1 border rounded"
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          {PRIORITY_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <input
          type="time"
          className="px-2 py-1 border rounded"
          value={dueTime}
          onChange={e => setDueTime(e.target.value)}
        />
        <button
          onClick={addTask}
          className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {tasks.length === 0 && (
          <p className="text-center text-gray-500">No tasks yet — add your first one!</p>
        )}
        {tasks.map(task => (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded border"
          >
            <div className="flex items-center gap-3">
              <button onClick={() => toggleComplete(task.id)}>
                {task.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {editingId === task.id ? (
                <input
                  type="text"
                  className="border rounded px-2 py-1"
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                />
              ) : (
                <span className={`${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</span>
              )}
              <span className={`px-2 py-0.5 text-xs rounded ${PRIORITY_OPTIONS.find(p => p.value === task.priority).color} text-white`}> {task.priority} </span>
              {task.dueTime && <span className="text-sm text-gray-600">Due: {task.dueTime}</span>}
            </div>
            <div className="flex items-center gap-2">
              {editingId === task.id ? (
                <button
                  onClick={() => saveEdit(task.id)}
                  className="text-sm text-green-600"
                >Save</button>
              ) : (
                <button onClick={() => startEdit(task)} className="text-sm text-blue-600">
                  <Edit2 size={16} />
                </button>
              )}
              <button onClick={() => deleteTask(task.id)} className="text-sm text-red-600">
                <XCircle size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManager;
