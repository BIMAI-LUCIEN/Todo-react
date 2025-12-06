import { useEffect, useRef, useState } from "react";
import Todoitem from "./Todoitem";


// cd vite-project

type Todo = {
  id: number;
  text: string;
  priority: "urgent" | "normal" | "low";
};

type priority = "urgent" | "normal" | "low";

function App() {


  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Todo["priority"]>("normal");
  const saveTodos = localStorage.getItem("todos");
  const initialTodos = saveTodos ? JSON.parse(saveTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos); 
  const [filter, setFilter] = useState<priority | "Tous">("Tous")
  const [selectedTodo, setSelectedTodo] = useState<Set<number>>(new Set())


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    // Add todo logic here
    if (input.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("normal");
  };

  function toggleTodo(id: number) {
    const newSelectedTodo = new Set(selectedTodo);
    if (newSelectedTodo.has(id)) {
      newSelectedTodo.delete(id);
    } else {
      newSelectedTodo.add(id);
    }
    setSelectedTodo(newSelectedTodo);
  }


  let filteredTodo : Todo[] = []

  if (filter === "Tous") {
    filteredTodo = todos
  }else {
    filteredTodo = todos.filter(todo => todo.priority === filter);
  }
  const divRef = useRef<HTMLDivElement>(null);

  const urgentcount = todos.filter(todo => todo.priority === "urgent").length;
  const normalcount = todos.filter(todo => todo.priority === "normal").length;
  const lowcount = todos.filter(todo => todo.priority === "low").length;
  const totalcount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos)
    console.log("Todo deleted:", id)
  }

function finishedSelected () {
  const newTodos = todos.filter((todo)=>{
  if (selectedTodo.has(todo.id)) {
    return false
  }
  return true
})
  setTodos(newTodos)
  setSelectedTodo(new Set())
}



  
  return (
    <div className="flex justify-center " ref={divRef}>
      <div className="w-2/3 flex flex-col rounded-lg my-4 gap-4 p-4 bg-base-200">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Add a new todo"
            className="input w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <select
            name="prioity"
            id="priority"
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Todo["priority"])}
          >
            <option value="urgent">Urgent</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>

          <button className="btn btn-primary" onClick={addTodo}>
            Add
          </button>
        </div>

        <div className="flex justify-between items-center h-fit">
          <div className="flex flex-wrap gap-4">
            <button
              className={`btn btn-soft ${
                filter === "Tous" ? "btn-primary" : ""
              }`}
              onClick={() => setFilter("Tous")}
            >
              tous ({totalcount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "urgent" ? "btn-primary" : ""
              }`}
              onClick={() => setFilter("urgent")}
            >
              urgent ({urgentcount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "normal" ? "btn-primary" : ""
              }`}
              onClick={() => setFilter("normal")}
            >
              normal ({normalcount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "low" ? "btn-primary" : ""
              }`}
              onClick={() => setFilter("low")}
            >
              low ({lowcount})
            </button>
          </div>
          <button className="btn btn-primary"
            disabled={selectedTodo.size == 0}  
            onClick = {finishedSelected}
          >
            Delete Selected ({selectedTodo.size})
          </button>
        </div>
        {filteredTodo.length > 0 ? (
          <ul className="divide-y divide-primary/20">
            {filteredTodo.map((todo) => (
              <li key={todo.id}>
                <Todoitem todo={todo}
                 isSelected={selectedTodo.has(todo.id)}  
                 ondelete={deleteTodo}  
                 onToggleSelect={toggleTodo}
                 />
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center items-center  h-full bg-red-500 w-full text-white rounded-lg font-bold">No todos found.</div>
        )}
      </div>
    </div>
  );
}

export default App
