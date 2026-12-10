import { useEffect, useRef, useState } from 'react'
import { MAX_TITLE_LENGTH } from '../taskModel.js'

export default function TaskItem({ task, onToggle, onRename, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const editRef = useRef(null)

  useEffect(() => {
    if (editing && editRef.current) {
      editRef.current.focus()
      editRef.current.select()
    }
  }, [editing])

  function startEditing() {
    setDraft(task.title)
    setEditing(true)
  }

  function cancelEditing() {
    setDraft(task.title)
    setEditing(false)
  }

  function saveEditing() {
    const clean = draft.trim()
    if (clean === '' || clean === task.title) {
      cancelEditing()
      return
    }
    onRename(task.id, clean)
    setEditing(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      saveEditing()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      cancelEditing()
    }
  }

  const checkboxId = 'task-check-' + task.id

  return (
    <li className={task.done ? 'task is-done' : 'task'}>
      <input
        id={checkboxId}
        className="task-check"
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={
          task.done ? 'Mark "' + task.title + '" as not done' : 'Mark "' + task.title + '" as done'
        }
      />

      {editing ? (
        <input
          ref={editRef}
          className="task-edit"
          type="text"
          value={draft}
          maxLength={MAX_TITLE_LENGTH + 20}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={saveEditing}
          aria-label={'Edit task: ' + task.title}
        />
      ) : (
        <label className="task-title" htmlFor={checkboxId}>
          {task.title}
        </label>
      )}

      <div className="task-actions">
        {editing ? null : (
          <button
            type="button"
            className="btn-icon"
            onClick={startEditing}
            aria-label={'Edit "' + task.title + '"'}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="btn-icon btn-danger"
          onClick={() => onDelete(task.id)}
          aria-label={'Delete "' + task.title + '"'}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
