"use client";

import { useParams, notFound } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

// --- CLIENT-SIDE VERSION ---
const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${id}`);
        if (!res.ok) {
          setIsNotFound(true);
          return;
        }
        const data: User = await res.json();
        setUser(data);
      } catch {
        setIsNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  if (isNotFound) {
    notFound();
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>User Detail</h1>
      <p>ID: {user?.id}</p>
      <p>Name: {user?.name}</p>
    </div>
  );
};

// --- SERVER-SIDE VERSION ---
// import { notFound } from "next/navigation";
//
// interface User {
//   id: number;
//   name: string;
// }
//
// const UserDetail = async (props: PageProps<"/users/[id]">) => {
//   const { id } = await props.params;
//   let user: User | null = null;
//
//   try {
//     const res = await fetch(`https://example.com/api/users/${id}`)
//     if (!res.ok) {
//       notFound();
//     }
//     user = await res.json();
//   } catch {
//     notFound();
//   }
//
//   return (
//     <div>
//       <h1>User Detail</h1>
//       <p>ID: {user?.id}</p>
//       <p>Name: {user?.name}</p>
//     </div>
//   );
// };

export default UserDetail;