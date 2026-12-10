import { useRef, useState } from 'react'
import { MAX_TITLE_LENGTH } from '../taskModel.js'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    const clean = title.trim()

    if (clean === '') {
      setError('Write the task first, then press Add.')
      if (inputRef.current) inputRef.current.focus()
      return
    }

    if (clean.length > MAX_TITLE_LENGTH) {
      setError('Keep the task under ' + MAX_TITLE_LENGTH + ' characters.')
      if (inputRef.current) inputRef.current.focus()
      return
    }

    onAdd(clean)
    setTitle('')
    setError('')
    if (inputRef.current) inputRef.current.focus()
  }

  function handleChange(event) {
    setTitle(event.target.value)
    if (error !== '') setError('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="new-task">
        New task
      </label>
      <input
        id="new-task"
        ref={inputRef}
        className="task-input"
        type="text"
        value={title}
        placeholder="What needs doing?"
        autoComplete="off"
        maxLength={MAX_TITLE_LENGTH + 20}
        onChange={handleChange}
        aria-invalid={error !== ''}
        aria-describedby={error !== '' ? 'new-task-error' : undefined}
      />
      <button className="btn btn-primary" type="submit">
        Add task
      </button>
      {error !== '' ? (
        <p className="form-error" id="new-task-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
