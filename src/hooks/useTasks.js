import { useState } from 'react'

export function useTasks() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks((prev) => [...prev, { ...task, id: Date.now() }])
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function updateTask(id, updates) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)))
  }

  return { tasks, addTask, removeTask, updateTask }
}
