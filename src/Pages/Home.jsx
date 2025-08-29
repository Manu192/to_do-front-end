import React, { useState, useEffect } from "react";
import { addtodos, deteletodo, gettodos, updatetodo } from "../Services/Allapi";

function Home() {
  const [todos, setTodos] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
  try {
    const response = await gettodos();
    setTodoList(response.data || []);
  } catch (error) {
    console.error("Error fetching todos:", error);
    setTodoList([]);
  }
};

  // Add Todo
  const handleAdd = async () => {
    if (!todos.trim()) return;

    const newTodo = {
      text: todos,
      completed: false,
    };

    try {
      await addtodos(newTodo);
      setTodos("");
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Delete Todo
  const handleDelete = async (id) => {
    try {
      await deteletodo(id);
      setTodoList(todoList.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // Start Editing
  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  // Save Edited Todo
  const handleSave = async (id) => {
    try {
      const updatedTodo = { text: editingText };
      await updatetodo(id, updatedTodo);
      setTodoList(
        todoList.map((todo) =>
          todo.id === id ? { ...todo, text: editingText } : todo
        )
      );
      setEditingId(null);
      setEditingText("");
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      <div className="max-w-xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-wide mb-2">
            📝 My Todo List
          </h1>
        </header>

        <section className="flex gap-2">
          <input
            type="text"
            value={todos}
            onChange={(e) => setTodos(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded font-semibold"
          >
            Add
          </button>
        </section>

        {/* Todo List */}
        <section className="space-y-4">
          {todoList &&
            todoList.map((todo) => (
              <div
                key={todo.id}
                className={`flex justify-between items-center px-4 py-3 rounded shadow-md ${
                  todo.completed ? "bg-green-700 line-through" : "bg-gray-800"
                }`}
              >
                {editingId === todo.id ? (
                  <>
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="flex-1 px-2 py-1 rounded bg-gray-600 text-white focus:outline-none"
                    />
                    <button
                      onClick={() => handleSave(todo.id)}
                      className="ml-2 text-green-400 hover:text-green-600"
                    >
                      ✅
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="ml-2 text-yellow-400 hover:text-yellow-600"
                    >
                      ❌
                    </button>
                  </>
                ) : (
                  <>
                    <span
                      className="flex-1 cursor-pointer"
                      onDoubleClick={() => handleEdit(todo)}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => handleEdit(todo)}
                      className="ml-2 text-blue-400 hover:text-blue-600"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="ml-2 text-red-400 hover:text-red-600"
                    >
                      ❌
                    </button>
                  </>
                )}
              </div>
            ))}
        </section>
      </div>
    </div>
  );
}

export default Home;
