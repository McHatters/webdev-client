"use client";

import { create } from "zustand";
import type { User } from "../account/AccountContext";

type UsersStore = {
  users: User[];
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (userId: string) => void;
};

export const useUsersStore = create<UsersStore>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
  updateUser: (user) =>
    set((state) => ({
      users: state.users.map((u) => (u._id === user._id ? user : u)),
    })),
  deleteUser: (userId) =>
    set((state) => ({ users: state.users.filter((u) => u._id !== userId) })),
}));
