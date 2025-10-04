import React, { createContext, useEffect, useState } from "react";

export interface User {
  name: string;
  age: number;
  isMarried: boolean;
}

interface UserContextType {
  users: User[] | null;
  addUser: (user: User) => void;
  UpdateUser: (id: string) => void;
  deleteUser: (id: string) => void;
}

const contextInitialValues: UserContextType = {
  users: null,
  addUser: () => {},
  UpdateUser: () => {},
  deleteUser: () => {}
};

export const UserContext = createContext<UserContextType>(contextInitialValues);

interface Props {
  children: React.ReactNode;
}

export const UserProvider = (props: Props) => {
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    setUsers([{ name: "Madhu", age: 22, isMarried: false }]);
  }, []);

  const addUser = (user: User) => {
    setUsers((prev) => (prev ? [...prev, user] : [user]));
  };

  const UpdateUser = (id: string) => {
    // update logic here
  };

  const deleteUser = (id: string) => {
    // delete logic here
  };

  return (
    <UserContext.Provider value={{ users, addUser, UpdateUser, deleteUser }}>
      {props.children}
    </UserContext.Provider>
  );
};
