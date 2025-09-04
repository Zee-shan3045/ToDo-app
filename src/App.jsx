import { useState } from "react";
import { Button } from "../components/button.jsx";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const delTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const clearTask = () => {
    setTasks([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
     
      <div className="max-w-sm w-full p-6 border border-gray-300 rounded-xl bg-white shadow-md text-center">
        <h1 className="text-blue-600 text-2xl font-bold mb-4">ToDo App</h1>

        <div className="flex mb-4">
          <input
            className="w-3/4 p-2 mr-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
            type="text"
            value={task}
            placeholder="Enter the Task"
            onChange={(e) => setTask(e.target.value)}
          />

          <Button
            func={addTask}
            text="Add Task"
            className="cursor-pointer px-1 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          />
        </div>

        <ul className="list-none mt-4 text-left">
          {tasks.map((task, i) => (
            <li
              key={i}
              className="flex justify-between items-center bg-gray-100 mb-2 p-2 rounded-md"
            >
              {task}
              <Button
                text="Delete"
                func={() => delTask(i)}
                className="px-2 cursor-pointer py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              />
            </li>
          ))}
        </ul>

        {/* Clear all button */}
        {tasks.length > 0 && (
          <Button
            text="Clear All"
            func={clearTask}
            className="cursor-pointer mt-4 px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
          />
        )}
      </div>
    </div>
  );
}

export default App;
