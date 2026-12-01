import Link from "next/link";

interface User {
  id: number;
  name: string;
}

const UsersPage = () => {
  const users: User[] = [
    { id: 1, name: "User 1" },
    { id: 2, name: "User 2" },
    { id: 3, name: "User 3" },
  ];

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p>Jokes Pagina</p>
      <div className="flex flex-col gap-2 mt-4">
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <div className="p-2 border rounded hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <p>{user.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;