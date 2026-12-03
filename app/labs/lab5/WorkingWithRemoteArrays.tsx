"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const API = `${HTTP_SERVER}/lab5/todos`;

export default function WorkingWithRemoteArrays() {
    const [todo, setTodo] = useState({
        id: "1", title: "Task 1",
        description: "Create a NodeJS server with ExpressJS", completed: false,
    });
    return (
        <div>
            <h3>Working With Arrays</h3>
            <h4>Retrieving Arrays</h4>
            <a id="wd-retrieve-todos"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={API}>
                Get Todos
            </a>
            <h4>Retrieving an Item from an Array by ID</h4>
            <a id="wd-retrieve-todo-by-id"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}`}>
                Get Todo by ID
            </a>
            <input id="wd-todo-id" value={todo.id}
                className="mx-2 py-1.5"
                onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
            <h4>Filtering Array Items</h4>
            <a id="wd-retrieve-completed-todos"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}?completed=true`}>
                Get Completed Todos
            </a>
            <h4>Creating new Items in an Array</h4>
            <a id="wd-create-todo"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/create`}>
                Create Todo
            </a>
            <h4>Removing from an Array</h4>
            <a id="wd-remove-todo"
                className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}/delete`}>
                Remove Todo with ID = {todo.id}
            </a>
            <h4>Updating an Item in an Array</h4>
            <a id="wd-update-todo-title"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}/title/${todo.title}`}>
                Update Todo
            </a>
            <input value={todo.id}
                className="mx-2 w-16 py-1.5"
                onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
            <input value={todo.title}
                className="mx-2 py-1.5"
                onChange={(e) => setTodo({ ...todo, title: e.target.value })} />
            <br /><br />
            <a id="wd-update-todo-completed"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}/completed/${todo.completed}`}>
                Complete Todo ID = {todo.id}
            </a>
            <input id="wd-todo-completed" type="checkbox"
                checked={todo.completed}
                className="mx-2"
                onChange={(e) => setTodo({ ...todo, completed: e.target.checked })} />
            <label htmlFor="wd-todo-completed">Completed</label>
            <br /> <br />
            <a id="wd-update-todo-description"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}/description/${todo.description}`}>
                Describe Todo ID = {todo.id}
            </a>
            <input id="wd-todo-description" value={todo.description}
                className="mx-2 py-1.5"
                onChange={(e) => setTodo({ ...todo, description: e.target.value })} />
            <br /><br />
        </div>
    );
}
