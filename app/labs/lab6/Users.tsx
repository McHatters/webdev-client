"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";

type User = {
    _id: string;
    firstName?: string;
    lastName?: string;
    role?: string;
    email?: string;
};

const ROLES = [
    { value: "", label: "All Roles" },
    { value: "STUDENT", label: "Students" },
    { value: "TA", label: "Assistants" },
    { value: "FACULTY", label: "Faculty" },
    { value: "ADMIN", label: "Administrators" },
];

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [role, setRole] = useState("");
    const fetchUsers = async (selectedRole: string) => {
        setRole(selectedRole);
        setUsers(selectedRole
            ? await client.findUsersByRole(selectedRole)
            : await client.findAllUsers());
    };
    const createUser = async () => {
        const stamp = Date.now();
        const user = await client.createUser({
            username: `user${stamp}`,
            password: "password",
            firstName: "New",
            lastName: `User ${stamp}`,
            email: `user${stamp}@example.com`,
            role: "STUDENT",
        });
        setUsers([...users, user]);
    };
    useEffect(() => {
        client.findAllUsers().then((list: User[]) => setUsers(list));
    }, []);
    return (
        <div id="wd-lab6-users">
            <h3>Users</h3>
            <div className="flex flex-wrap gap-2">
                <button type="button" id="wd-lab6-create-user"
                    className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                    onClick={createUser}>
                    <FaPlus /> Users
                </button>
                {ROLES.map((r) => (
                    <button type="button" key={r.label} id={`wd-lab6-role-${r.value || "all"}`}
                        className={`rounded border px-3 py-1.5 text-sm ${role === r.value ? "bg-blue-600 text-white" : "bg-white"}`}
                        onClick={() => fetchUsers(r.value)}>
                        {r.label}
                    </button>
                ))}
            </div>
            <table id="wd-lab6-users-table" className="my-2 w-full border-collapse text-left text-sm">
                <thead>
                    <tr className="border-b border-neutral-300">
                        <th className="px-2 py-1">Name</th>
                        <th className="px-2 py-1">Role</th>
                        <th className="px-2 py-1">Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user._id} className="border-b border-neutral-200">
                            <td className="px-2 py-1">{user.firstName} {user.lastName}</td>
                            <td className="px-2 py-1">{user.role}</td>
                            <td className="px-2 py-1">{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <hr />
        </div>
    );
}
