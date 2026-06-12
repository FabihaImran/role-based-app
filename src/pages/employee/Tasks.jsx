import React, { useState } from 'react';

const initialTasks = [
  { id: 1, text: 'Review Q2 report draft', done: false },
  { id: 2, text: 'Attend team standup',     done: true  },
  { id: 3, text: 'Update project tracker',  done: false },
  { id: 4, text: 'Reply to client emails',  done: false },
];

function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const toggle = (id) => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Tasks</h1>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Your task list for today.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 480 }}>
        {tasks.map(t => (
          <div
            key={t.id}
            onClick={() => toggle(t.id)}
            style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 8, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
          >
            <span style={{ fontSize: 18 }}>{t.done ? '✅' : '⬜'}</span>
            <span style={{ color: t.done ? '#64748b' : '#cbd5e1', textDecoration: t.done ? 'line-through' : 'none', fontSize: 14 }}>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;