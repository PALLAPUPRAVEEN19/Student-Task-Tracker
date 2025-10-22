import { useState } from 'react';

// JS utility functions
const calculateCompletion = (completed, total) => {
  return total > 0 ? (completed / total) * 100 : 0;
};

const isHighPriority = (task) => task.priority === 'High';

const saveTask = async (task) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Saved task:', task);
      resolve({ success: true });
    }, 800);
  });
};

function TaskTracker() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Medium');

  const addTask = async () => {
    if (input.trim() === '') return;
    const newTask = {
      id: Date.now(),
      title: input,
      completed: false,
      priority,
    };
    await saveTask(newTask);
    setTasks([...tasks, newTask]);
    setInput('');
    setPriority('Medium');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const filteredCompleted = tasks.filter(t => t.completed);
  const completionRate = calculateCompletion(filteredCompleted.length, tasks.length);
  const priorities = new Set(tasks.map(t => t.priority));

  // Enhanced styles
  const styles = {
    pageBg: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(120deg, #6366F1 0%, #60A5FA 100%)',
    },
    container: {
      width: '100%',
      maxWidth: '480px',
      padding: '2.5rem 2rem 2rem 2rem',
      background: 'rgba(255,255,255,0.95)',
      borderRadius: '18px',
      boxShadow: '0 8px 32px rgba(44,62,80,0.14)',
      textAlign: 'center',
      margin: '40px auto',
    },
    title: {
      fontSize: '2.6rem',
      fontWeight: 'bold',
      marginBottom: '1.7rem',
      color: '#374151',
      letterSpacing: '0.02em',
    },
    inputSection: {
      display: 'flex',
      justifyContent: 'center',
      gap: '0.7rem',
      marginBottom: '1.6rem',
    },
    input: {
      flex: 1,
      padding: '0.7rem',
      border: 'none',
      borderRadius: '7px',
      fontSize: '1.05rem',
      background: '#1F2937',
      color: '#fff',
      transition: 'box-shadow 0.2s',
      boxShadow: '0 1px 7px rgba(0,0,0,0.08)',
    },
    select: {
      padding: '0.7rem',
      borderRadius: '7px',
      border: 'none',
      background: '#F3F4F6',
      color: '#374151',
      fontWeight: '500',
      fontSize: '1rem',
    },
    addBtn: {
      background: 'linear-gradient(90deg, #6366F1 0%, #60A5FA 100%)',
      color: '#fff',
      border: 'none',
      padding: '0.7rem 1rem',
      borderRadius: '7px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(99,102,241,0.16)',
      transition: 'background 0.2s',
    },
    addBtnHover: {
      background: 'linear-gradient(90deg, #4F46E5 0%, #2563EB 100%)'
    },
    progress: {
      marginTop: '0.6rem',
      marginBottom: '1.3rem',
      textAlign: 'left',
      color: '#4B5563',
      fontWeight: '500',
      fontSize: '1rem'
    },
    progressBar: {
      background: '#E5E7EB',
      borderRadius: '7px',
      height: '12px',
      width: '100%',
      marginTop: '0.2rem',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(99,102,241,0.09)',
    },
    progressFill: {
      height: '100%',
      background: 'linear-gradient(90deg, #22D3EE 0%, #6366F1 100%)',
      borderRadius: '7px',
      transition: 'width 0.3s ease',
    },
    taskList: {
      listStyle: 'none',
      padding: 0,
      marginTop: '1rem',
      marginBottom: '0.8rem',
    },
    taskItem: {
      background: '#F9FAFB',
      marginBottom: '8px',
      border: '1px solid #E5E7EB',
      borderRadius: '8px',
      padding: '0.7rem 1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      cursor: 'pointer',
      transition: 'background 0.2s',
      fontSize: '1.05rem',
      fontWeight: '500',
      boxShadow: '0 1px 6px rgba(60,70,90,0.09)',
    },
    completed: {
      textDecoration: 'line-through',
      color: '#9CA3AF',
    },
    highPriority: {
      color: '#E11D48',
    },
    priorityTag: {
      background: 'linear-gradient(90deg,#E0E7FF 0%, #F3F4F6 100%)',
      color: '#2563EB',
      padding: '0.25rem 0.7rem',
      borderRadius: '14px',
      fontWeight: 'bold',
      fontSize: '0.95rem',
      marginLeft: '11px',
    },
    priorityDisplay: {
      marginTop: '1.4rem',
      textAlign: 'center',
      fontSize: '1.04rem',
      color: '#374151',
      fontWeight: 'bold',
    },
    priorityBubble: {
      display: 'inline-block',
      margin: '0.3rem 0.22rem',
      padding: '0.42rem 1.1rem',
      background: 'linear-gradient(90deg,#6366F1 0%, #60A5FA 100%)',
      color: '#fff',
      borderRadius: '24px',
      fontSize: '0.89rem',
      fontWeight: 'bold',
      boxShadow: '0 1px 8px rgba(99,102,241,0.09)'
    }
  };

  // For button hover effect
  const [addBtnHover, setAddBtnHover] = useState(false);

  return (
    <div style={styles.pageBg}>
      <div style={styles.container}>
        <h1 style={styles.title}>Student Task Tracker</h1>

        <div style={styles.inputSection}>
          <input
            style={styles.input}
            type="text"
            placeholder="Add a new task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            style={styles.select}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <button
            style={{
              ...styles.addBtn,
              ...(addBtnHover ? styles.addBtnHover : {})
            }}
            onMouseOver={() => setAddBtnHover(true)}
            onMouseOut={() => setAddBtnHover(false)}
            onClick={addTask}
          >
            Add Task
          </button>
        </div>

        <div style={styles.progress}>
          Completion: {completionRate.toFixed(1)}%
          <div style={styles.progressBar}>
            <div
              style={{ ...styles.progressFill, width: `${completionRate}%` }}
            ></div>
          </div>
        </div>

        <ul style={styles.taskList}>
          {tasks.map(t => (
            <li
              key={t.id}
              style={{
                ...styles.taskItem,
                ...(t.completed ? styles.completed : {}),
              }}
              onClick={() => toggleTask(t.id)}
            >
              <span
                style={isHighPriority(t) ? styles.highPriority : {}}
              >
                {t.title}
              </span>
              <span style={styles.priorityTag}>{t.priority}</span>
            </li>
          ))}
        </ul>

        <div style={styles.priorityDisplay}>
          Unique Priorities:
          {[...priorities].map(p => (
            <span key={p} style={styles.priorityBubble}>{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskTracker;
