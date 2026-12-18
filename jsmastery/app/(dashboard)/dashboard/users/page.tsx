import Link from "next/link";
import { Suspense } from "react";

interface User {
  id: number;
  name: string;
  age: number;
}

const getUsers = async () => {
  const res = await fetch("http://localhost:3000/api/users");

  if (!res) {
    return new Error("Unable to fetch the users !");
  }

  return res.json();
};
const Users = () => {
  const usersPromise = getUsers();

  return (
    <div>
      <h1>Users</h1>
      <Suspense fallback={<p>Loading users...</p>}>
        {usersPromise.then((users: User[]) => (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <Link href={`/dashboard/users/${user.name}`}>{user.name}</Link>
              </li>
            ))}
          </ul>
        ))}
      </Suspense>
    </div>
  );
};

export default Users;
