import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TaskCard from '../../components/TaskCard'
import TaskForm from '../../components/TaskForm'
import { useTaskContext } from '../../context/TaskContext'

const statCards = [
  { key: 'total',     label: 'Total Tasks',     icon: '📋', cls: 'total'   },
  { key: 'completed', label: 'Completed',        icon: '✅', cls: 'done'    },
  { key: 'pending',   label: 'Pending',          icon: '⏳', cls: 'pending' },
]

export default function Dashboard() {
  const { tasks, stats, addTask, filter } = useTaskContext()
  const [showForm, setShowForm] = useState(false)

  const filterLabel = { all: 'All Tasks', pending: 'Pending', completed: 'Completed', important: 'Important' }

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>{filterLabel[filter]} · {tasks.length} task{tasks.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Add Task
        </button>
      </div>

      <div className="stats-grid">
        {statCards.map((s, i) => (
          <motion.div
            key={s.key}
            className="stat-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-value">{stats[s.key]}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="tasks-grid">
        <AnimatePresence>
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <p>No tasks here. Add one to get started!</p>
            </div>
          ) : (
            tasks.map(task => <TaskCard key={task.id} task={task} />)
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showForm && (
          <TaskForm onSubmit={addTask} onClose={() => setShowForm(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
