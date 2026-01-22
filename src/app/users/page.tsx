import Link from "next/link";

export default async function Users() {
  const res = await fetch("https://dummyjson.com/users");
  const users = await res.json().then((data) => data.users);

  return (
    <div className="flex flex-col justify-center items-center m-auto p-4">
      <h1 className="text-2xl font-bold mt-6 mb-4">Users List</h1>
      <ul className="w-full flex flex-wrap justify-center items-center list-none">
        {users.map((user: { id: number; firstName: string; lastName: string }) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>
              <p className="card-title cursor-pointer p-3 bg-gray-500 text-white m-5 rounded-sm hover:bg-gray-300 hover:text-black duration-100 ease-in-out text-center w-75">
               {user.id}. {user.firstName} {user.lastName}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
