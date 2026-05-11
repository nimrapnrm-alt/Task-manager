import { createContext, useContext, useState } from 'react'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  function addTask(task) {
    setTasks(prev => [...prev, { ...task, id: Date.now(), createdAt: new Date().toISOString() }])
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  function toggleComplete(id) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t)
    )
  }

  const filtered = tasks.filter(t => {
    if (filter === 'completed') return t.status === 'completed'
    if (filter === 'pending') return t.status === 'pending'
    if (filter === 'important') return t.priority === 'high'
    return true
  })

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
  }

  return (
    <TaskContext.Provider value={{ tasks: filtered, allTasks: tasks, stats, filter, setFilter, addTask, removeTask, toggleComplete }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider')
  return ctx
}
