"use client";

import { useEffect, useState } from "react";
import { FaPencilAlt, FaPlusCircle, FaTrash } from "react-icons/fa";
import * as client from "./client";
import { TiDelete } from "react-icons/ti";
import axios from "axios";

export default function WorkingWithRemoteArraysAsynchronously() {
    const [todos, setTodos] = useState([{
        id: 1, title: "Task 1",
        description: "Create a NodeJS server with ExpressJS", completed: false,
        editing: false,
    }]);
    const fetchTodos = async () => {
        setTodos(await client.fetchTodos());
    };
    const removeTodo = async (todo: { id: number }) => {
        setTodos(await client.removeTodo(todo));
    };
    const createNewTodo = async () => {
        setTodos(await client.createNewTodo());
    };
    const postNewTodo = async () => {
        const newTodo = await client.postNewTodo({
            title: "New Posted Todo",
            completed: false,
        });
        setTodos([...todos, newTodo]);
    };
    const [errorMessage, setErrorMessage] = useState(null);
    const deleteTodo = async (todo: { id: number }) => {
        try {
            await client.deleteTodo(todo);
            setTodos(todos.filter((t) => t.id !== todo.id));
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMessage(error.response?.data?.message ?? error.message);
            }
        }
    };
    const editTodo = (todo: (typeof todos)[number]) => {
        setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
    };
    const updateTodo = async (todo: (typeof todos)[number]) => {
        try {
            await client.updateTodo(todo);
            setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMessage(error.response?.data?.message ?? error.message);
            }
        }
    };

    useEffect(() => { fetchTodos(); }, []);
    return (
        <div>
            <h3>Working with Remote Arrays on a Server Asynchronously</h3>
            <h4>Todos</h4>
            <FaPlusCircle onClick={createNewTodo} id="wd-create-todo"
                className="ml-2 cursor-pointer text-green-600" />
            <label>Create Todo (GET)</label>
            <br />
            <FaPlusCircle onClick={postNewTodo} id="wd-post-todo"
                className="ml-2 cursor-pointer text-blue-600" />
            <label>Create Todo (POST)</label>
            {errorMessage && (
                <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
                    {errorMessage}
                </p>
            )}
            <hr/>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <FaPencilAlt onClick={() => editTodo(todo)} id="wd-edit-todo"
                            className="mr-2 inline cursor-pointer text-blue-600" />
                        <input type="checkbox" checked={todo.completed} className="mr-2"
                            onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />
                        {todo.editing ? (
                            <input value={todo.title} autoFocus className="border px-1"
                                onChange={(e) => setTodos(todos.map((t) =>
                                    t.id === todo.id ? { ...todo, title: e.target.value } : t))}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") updateTodo({ ...todo, editing: false });
                                }} />
                        ) : (
                            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
                        )}
                        <FaTrash onClick={() => removeTodo(todo)} id="wd-remove-todo"
                            className="ml-2 inline cursor-pointer text-red-600" />
                        <TiDelete onClick={() => deleteTodo(todo)} id="wd-delete-todo"
                            className="inline cursor-pointer text-2xl text-red-600" />
                    </li>
                ))}
            </ul>
            <hr />
        </div>
    );
}
