import {useState} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening', completed: false},
  {id: 2, title: 'Rent the movie for tomorrow movie night', completed: false},
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    completed: false,
  },
  {id: 4, title: 'Drop the parcel at Bloomingdale', completed: false},
  {id: 5, title: 'Order fruits on Big Basket', completed: false},
  {id: 6, title: 'Fix the production issue', completed: false},
  {id: 7, title: 'Confirm my slot for Saturday Night', completed: false},
  {id: 8, title: 'Get essentials for Sunday car wash', completed: false},
]

const SimpleTodos = () => {
  const [todoList, setTodoList] = useState(initialTodosList)
  const [inputTask, setInputTask] = useState('')

  const addTask = () => {
    if (inputTask.trim() === '') return

    const getNumber = inputTask.trim().split(' ')
    const lastIndex = getNumber.length - 1
    const lastWord = getNumber[lastIndex]
    let count = parseInt(lastWord, 10)

    let taskText = inputTask

    count = Number(count)
    if (count) {
      taskText = getNumber.slice(0, lastIndex).join(' ')
    } else {
      count = 1
    }

    const newTasks = Array.from({length: count}, (_, i) => ({
      id: Date.now() + i,
      title: taskText,
      completed: false,
    }))

    setTodoList([...todoList, ...newTasks])
    setInputTask('')
  }

  const deleteUser = id => {
    const filteredTodoData = todoList.filter(each => each.id !== id)
    setTodoList(filteredTodoData)
  }

  const saveData = (id, editTask) => {
    const updatedTodoData = todoList.map(each =>
      each.id === id ? {...each, title: editTask} : each,
    )
    setTodoList(updatedTodoData)
  }

  const toggleTask = id => {
    const updatedTodoData = todoList.map(each =>
      each.id === id ? {...each, completed: !each.completed} : each,
    )
    setTodoList(updatedTodoData)
  }

  return (
    <div className="bg-cont">
      <div className="cont">
        <h1>Simple Todos</h1>
        <div className="input-cont">
          <input
            className="input-text"
            type="text"
            placeholder="Add task..."
            value={inputTask}
            onChange={e => setInputTask(e.target.value)}
          />

          <button type="button" className="button add-button" onClick={addTask}>
            Add
          </button>
        </div>
        <ul>
          {todoList.map(todo => (
            <TodoItem
              key={todo.id}
              todoDetails={todo}
              deleteUser={deleteUser}
              saveData={saveData}
              toggleTask={toggleTask}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SimpleTodos
