import {useState} from 'react'
import './index.css'

const TodoItem = ({todoDetails, deleteUser, saveData, toggleTask}) => {
  const {id, title, completed} = todoDetails
  const [editStatus, setEditStatus] = useState(false)
  const [editTask, setEditTask] = useState(title)

  const onDelete = () => {
    deleteUser(id)
  }

  const onSave = () => {
    saveData(id, editTask)
    setEditStatus(false)
  }

  return (
    <li className="each-list">
      {editStatus ? (
        <div className="each-task">
          <input
            className="input-text"
            type="text"
            value={editTask}
            onChange={e => setEditTask(e.target.value)}
          />
          <button type="button" className="button" onClick={onSave}>
            Save
          </button>
        </div>
      ) : (
        <div className="each-task">
          <div className="title">
            <input
              type="checkbox"
              id={`checkbox-${id}`}
              checked={completed}
              onChange={() => toggleTask(id)}
            />
            <p
              htmlFor={`checkbox-${id}`}
              style={{
                textDecoration: completed ? 'line-through' : 'none',
                color: completed ? 'gray' : 'black',
              }}
            >
              {title}
            </p>
          </div>
          <div className="title">
            <button
              type="button"
              className="button"
              onClick={() => setEditStatus(true)}
            >
              Edit
            </button>
            <button type="button" className="button" onClick={onDelete}>
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

export default TodoItem
