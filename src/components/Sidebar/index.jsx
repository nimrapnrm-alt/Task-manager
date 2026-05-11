import { useTaskContext } from '../../context/TaskContext'

const filters = [
  { key: 'all',       label: 'All Tasks',  icon: '📋' },
  { key: 'pending',   label: 'Pending',    icon: '⏳' },
  { key: 'completed', label: 'Completed',  icon: '✅' },
  { key: 'important', label: 'Important',  icon: '⭐' },
]

export default function Sidebar() {
  const { filter, setFilter, allTasks, stats } = useTaskContext()

  function getCount(key) {
    if (key === 'all')       return stats.total
    if (key === 'completed') return stats.completed
    if (key === 'pending')   return stats.pending
    if (key === 'important') return allTasks.filter(t => t.priority === 'high').length
    return 0
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-label">My Tasks</div>
        {filters.map(f => (
          <button
            key={f.key}
            className={`sidebar-item ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            <span className="sidebar-item-icon">{f.icon}</span>
            {f.label}
            <span className="sidebar-count">{getCount(f.key)}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}
