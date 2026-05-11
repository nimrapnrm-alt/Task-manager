import { motion } from 'framer-motion'
import { useTaskContext } from '../../context/TaskContext'

export default function TaskCard({ task }) {
  const { removeTask, toggleComplete } = useTaskContext()

  const priorityLabel = { high: 'High', medium: 'Medium', low: 'Low' }
  const statusLabel = { pending: 'Pending', completed: 'Completed' }

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null

  return (
    <motion.div
      className={`task-card priority-${task.priority}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      layout
    >
      <div className="task-card-header">
        <p className={`task-title ${task.status === 'completed' ? 'done' : ''}`}>
          {task.title}
        </p>
        <div className="task-actions">
          <button
            className="btn-icon complete"
            onClick={() => toggleComplete(task.id)}
            title={task.status === 'completed' ? 'Mark pending' : 'Mark complete'}
          >
            {task.status === 'completed' ? '↩' : '✓'}
          </button>
          <button
            className="btn-icon delete"
            onClick={() => removeTask(task.id)}
            title="Delete task"
          >
            ✕
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-card-footer">
        <span className={`badge badge-${task.priority}`}>
          {priorityLabel[task.priority]}
        </span>
        <span className={`badge badge-${task.status}`}>
          {statusLabel[task.status]}
        </span>
        {formattedDate && (
          <span className="task-due">
            📅 {formattedDate}
          </span>
        )}
      </div>
    </motion.div>
  )
}
