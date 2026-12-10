import { useMemo, useState } from 'react'
import FilterBar from './components/FilterBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import {
  STORAGE_KEY,
  addTask,
  clearDoneTasks,
  countTasks,
  deleteTask,
  normalizeTasks,
  renameTask,
  toggleTask,
} from './taskModel.js'
import { selectTasks } from './taskFilters.js'
import './App.css'

export default function App() {
  const [stored, setStored] = useLocalStorage(STORAGE_KEY, [])
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [announcement, setAnnouncement] = useState('')

  const tasks = useMemo(() => normalizeTasks(stored), [stored])
  const counts = useMemo(() => countTasks(tasks), [tasks])
  const visible = useMemo(() => selectTasks(tasks, filter, query), [tasks, filter, query])

  const progress = counts.all === 0 ? 0 : Math.round((counts.done / counts.all) * 100)

  function handleAdd(title) {
    setStored(addTask(tasks, title))
    setAnnouncement('Task added: ' + title)
  }

  function handleToggle(id) {
    const task = tasks.find((item) => item.id === id)
    setStored(toggleTask(tasks, id))
    if (task) {
      setAnnouncement(task.done ? 'Marked as not done: ' + task.title : 'Marked as done: ' + task.title)
    }
  }

  function handleRename(id, title) {
    setStored(renameTask(tasks, id, title))
    setAnnouncement('Task renamed to: ' + title)
  }

  function handleDelete(id) {
    const task = tasks.find((item) => item.id === id)
    setStored(deleteTask(tasks, id))
    if (task) setAnnouncement('Task deleted: ' + task.title)
  }

  function handleClearDone() {
    const removed = counts.done
    setStored(clearDoneTasks(tasks))
    setAnnouncement(removed === 1 ? 'One completed task removed' : removed + ' completed tasks removed')
  }

  let emptyMessage = 'No tasks to show.'
  if (counts.all === 0) {
    emptyMessage = 'Nothing here yet. Add your first task above.'
  } else if (query.trim() !== '') {
    emptyMessage = 'No task matches "' + query.trim() + '".'
  } else if (filter === 'active') {
    emptyMessage = 'No active tasks left. Everything is done.'
  } else if (filter === 'done') {
    emptyMessage = 'No finished tasks yet. Tick one off to see it here.'
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <h1>Eng. Rodina's Tasks</h1>
          <p className="tagline">Small steps, kept in order.</p>
        </div>
        <div className="progress">
          <span className="progress-text">
            {counts.done} of {counts.all} done
          </span>
          <div className="progress-bar" aria-hidden="true">
            <div className="progress-fill" style={{ width: progress + '%' }} />
          </div>
        </div>
      </header>

      <main className="stack">
        <section className="card" aria-label="Add a task">
          <TaskForm onAdd={handleAdd} />
        </section>

        <section className="card" aria-label="Task list">
          <FilterBar
            filter={filter}
            counts={counts}
            query={query}
            onFilterChange={setFilter}
            onQueryChange={setQuery}
          />

          {visible.length > 0 ? (
            <ul className="tasks">
              {visible.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onRename={handleRename}
                  onDelete={handleDelete}
                />
              ))}
            </ul>
          ) : (
            <p className="empty">{emptyMessage}</p>
          )}

          <div className="list-footer">
            <span className="summary">
              {visible.length} of {counts.all} shown
            </span>
            {counts.done > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={handleClearDone}>
                Clear completed
              </button>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        Everything is saved in this browser, so your list is still here when you come back.
      </footer>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
