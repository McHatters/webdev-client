"use client";

import { useState } from "react";
import { FaPlusCircle, FaTrash } from "react-icons/fa";
import * as client from "./client";

type Todo = { _id: string; title: string; completed: boolean };

export default function Todos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const findAllTodos = async () => {
        setTodos(await client.findAllTodos());
    };
    const findCompletedTodos = async () => {
        setTodos(await client.findCompletedTodos());
    };
    const createTodo = async () => {
        const newTodo = await client.createTodo({
            title: `New Todo ${new Date().toLocaleTimeString()}`,
            completed: false,
        });
        setTodos([...todos, newTodo]);
    };
    const updateTodo = async (todo: Todo) => {
        await client.updateTodo(todo);
        setTodos(todos.map((t) => (t._id === todo._id ? todo : t)));
    };
    const deleteTodo = async (todo: Todo) => {
        await client.deleteTodo(todo);
        setTodos(todos.filter((t) => t._id !== todo._id));
    };
    return (
        <div id="wd-lab6-todos">
            <h3>Lab 6 Todos (Mongoose CRUD)</h3>
            <div className="flex flex-wrap gap-2">
                <button type="button" id="wd-lab6-find-all-todos"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    onClick={findAllTodos}>
                    Find all
                </button>
                <button type="button" id="wd-lab6-find-completed-todos"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    onClick={findCompletedTodos}>
                    Find completed
                </button>
                <button type="button" id="wd-lab6-create-todo"
                    className="inline-flex items-center gap-1 rounded bg-green-600 px-3 py-1.5 text-sm text-white"
                    onClick={createTodo}>
                    <FaPlusCircle /> Create
                </button>
            </div>
            <ul id="wd-lab6-todo-list" className="my-2">
                {todos.map((todo) => (
                    <li key={todo._id}>
                        <input type="checkbox" checked={todo.completed} className="mr-2"
                            onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />
                        <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
                        <FaTrash onClick={() => deleteTodo(todo)} id="wd-lab6-delete-todo"
                            className="ml-2 inline cursor-pointer text-red-600" />
                    </li>
                ))}
            </ul>
            <hr />
        </div>
    );
}
