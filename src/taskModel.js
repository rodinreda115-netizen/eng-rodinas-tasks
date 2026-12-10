// The task data model: one plain object per task, and pure helpers that
// return a new array instead of changing the old one.

export const STORAGE_KEY = 'taskflow.tasks.v1'
export const MAX_TITLE_LENGTH = 120

export function makeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return 'task-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8)
}

export function createTask(title) {
  return {
    id: makeId(),
    title: title.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  }
}

export function addTask(tasks, title) {
  const clean = String(title == null ? '' : title).trim()
  if (!clean) return tasks
  return [createTask(clean), ...tasks]
}

export function renameTask(tasks, id, title) {
  const clean = String(title == null ? '' : title).trim()
  if (!clean) return tasks
  return tasks.map((task) =>
    task.id === id
      ? { ...task, title: clean, updatedAt: new Date().toISOString() }
      : task,
  )
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

export function clearDoneTasks(tasks) {
  return tasks.filter((task) => !task.done)
}

export function countTasks(tasks) {
  const all = tasks.length
  const done = tasks.reduce((total, task) => (task.done ? total + 1 : total), 0)
  return { all, done, active: all - done }
}

// Keeps the app working if the saved data in localStorage is old or broken.
export function normalizeTasks(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((task) => task && typeof task.title === 'string' && task.title.trim() !== '')
    .map((task) => ({
      id: typeof task.id === 'string' && task.id ? task.id : makeId(),
      title: task.title.trim(),
      done: Boolean(task.done),
      createdAt: typeof task.createdAt === 'string' ? task.createdAt : new Date().toISOString(),
    }))
}
