import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [todoValue, setTodoValue] = useState('')
  const [todoList, setTodoList] = useState(() => {
    const savedList = localStorage.getItem("savedTodolist")
    return savedList ? JSON.parse(savedList) : []
  })
  const [isEditing, setIsEditing] = useState(false)
  const [startEdit, setStartEdit] = useState(null)
  const inputRef = useRef(null)

  const handleTodoAdd = () => {
    if (!todoValue) return;
    const todo = todoValue.trim()
    console.log(Date.now())
    const newTodo = { todo: todo, id: Date.now() }
    setTodoList((prev) => [...prev, newTodo])
    setTodoValue('')

  }
  const handleEdit = () => {
    setTodoList((prev) =>
      prev.map((item, ind) => {
        return (item.id === startEdit.id ? { ...item, todo: startEdit.todo } : item)
      })
    )
    setIsEditing(false)
    setStartEdit(null)


  }
  const handleDelete = (todos) => {
    setTodoList(prev => prev.filter((todo, inx) => todo.id != todos.id))
  }
  useEffect(() => {
    inputRef.current?.focus()

  }, [])
  useEffect(() => {
    console.log(todoList)

    localStorage.setItem('savedTodolist', JSON.stringify(todoList))
  }, [todoList])
  return (
    <div className='mainContainer'>
    <h2>Todo List App</h2>
    <div className="todo-container">
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter Todo"
          value={todoValue}
          ref={inputRef}
          onChange={(e) => setTodoValue(e.target.value)}
        />
        <button onClick={handleTodoAdd}>
          Add
        </button>
      </div>

      <ul className="todo-list">
        {todoList?.map(todos => (
          <li key={todos.id} className="todo-item">
            {startEdit?.id === todos.id ?
              <>
                <input
                  type="text"
                  placeholder="Enter Todo"
                  className="editInput"
                  value={startEdit?.todo}
                  onChange={(e) => setStartEdit((prev) => ({ ...prev, todo: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleEdit()
                    }
                  }}
                  onBlur={() => handleEdit()}
                />
              </>
              :
              <span onDoubleClick={() => { setStartEdit(todos) }} >{todos.todo}</span>
            }
            <div className="todo-actions">
              <button className="delete" onClick={() => handleDelete(todos)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
</div>
  )
}

export default App
