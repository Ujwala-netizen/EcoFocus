import { useState } from 'react'
import '../styles/TaskManager.css'

function TaskManager() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (task.trim() === '') return

    setTasks([...tasks, task])
    setTask('')
  }

  return (
    <div className="task-container">
      <h2>📚 Study Tasks</h2>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default TaskManager