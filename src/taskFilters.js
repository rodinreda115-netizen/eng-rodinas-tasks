// Filtering and searching live here so App.jsx only has to ask for a result.

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
]

export function isKnownFilter(filter) {
  return FILTERS.some((item) => item.id === filter)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.done)
  if (filter === 'done') return tasks.filter((task) => task.done)
  return tasks
}

export function searchTasks(tasks, query) {
  const needle = String(query == null ? '' : query).trim().toLowerCase()
  if (!needle) return tasks
  return tasks.filter((task) => task.title.toLowerCase().includes(needle))
}

export function selectTasks(tasks, filter, query) {
  return searchTasks(filterTasks(tasks, filter), query)
}
