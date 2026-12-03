"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";
import {
  emptyUser,
  useAccountContext,
  type User,
} from "../../../../account/AccountContext";
import { useUsersStore } from "../../../../store/usersStore";
import * as client from "../../../../account/client";

export default function PeopleTable() {
  const { cid } = useParams<{ cid: string }>();
  const users = useUsersStore((state) => state.users);
  const setUsers = useUsersStore((state) => state.setUsers);
  const addUser = useUsersStore((state) => state.addUser);
  const updateUser = useUsersStore((state) => state.updateUser);
  const deleteUser = useUsersStore((state) => state.deleteUser);
  const { currentUser } = useAccountContext();
  const isFaculty =
    currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  const [person, setPerson] = useState<User>(emptyUser);
  const editing = person._id !== emptyUser._id;

  const load = async () => {
    setUsers(await client.findUsersForCourse(cid));
  };
  useEffect(() => {
    load();
  }, [cid]);

  const onAddPerson = async () => {
    const created = await client.createUserForCourse(cid, person);
    addUser(created);
    setPerson(emptyUser);
  };
  const onUpdatePerson = async () => {
    const saved = await client.updateUser(person);
    updateUser(saved);
    setPerson(emptyUser);
  };
  const onDeletePerson = async (userId: string) => {
    await client.deleteUser(userId);
    deleteUser(userId);
  };

  return (
    <div id="wd-people-table" className="overflow-x-auto">
      {isFaculty && (
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-person-first-name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
        />
        <input
          id="wd-person-last-name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
        />
        <select
          id="wd-person-role"
          className="rounded border border-neutral-300 bg-white px-2 py-1 text-sm"
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
        >
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button
          type="button"
          id="wd-add-person-click"
          className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white"
          onClick={onAddPerson}
        >
          Add
        </button>
        <button
          type="button"
          id="wd-update-person-click"
          className="rounded bg-yellow-400 px-3 py-1 text-sm font-medium disabled:opacity-50"
          onClick={onUpdatePerson}
          disabled={!editing}
        >
          Update
        </button>
      </div>
      )}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
            {isFaculty && <th className="p-2"></th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline align-middle text-3xl text-neutral-500" />
                <span className="wd-first-name">{user.firstName}</span>{" "}
                <span className="wd-last-name">{user.lastName}</span>
              </td>
              <td className="wd-login-id p-2">{user.loginId}</td>
              <td className="wd-section p-2">{user.section}</td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-last-activity p-2">{user.lastActivity}</td>
              <td className="wd-total-activity p-2">{user.totalActivity}</td>
              {isFaculty && (
                <td className="p-2 text-nowrap">
                  <button
                    type="button"
                    className="wd-edit-person-click me-2 rounded bg-yellow-400 px-2 py-0.5 text-xs font-medium"
                    onClick={() => setPerson(user)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="wd-delete-person-click rounded bg-red-600 px-2 py-0.5 text-xs font-medium text-white"
                    onClick={() => onDeletePerson(user._id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}