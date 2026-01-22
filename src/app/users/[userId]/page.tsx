import Link from "next/link";
import { notFound } from "next/navigation";
import { Card3d } from "../../components/ui/3d-card";

async function getUser(userId: string) {
  const res = await fetch(`https://dummyjson.com/users/${userId}`);

  if (!res.ok) {
    return null;
  }

  const user = await res.json();
  return user;
}

export default async function UserPage({
  params,
}: {
  params: { userId: string };
}) {
  const { userId } = params;
  const user = await getUser(userId);

  if (!user) {
    notFound();
  }

  return (
    <div className="flex flex-col justify-center items-center m-auto p-4">
      <Link
        href="/users"
        className="text-white bg-blue-500 border-0 py-2 px-6 focus:outline-none hover:bg-blue-600 rounded text-md"
      >
        ◀︎ Go Back
      </Link>
      <hr />
      <h1 className="text-2xl font-bold mt-6 mb-4">User Details</h1>
      <Card3d className="w-full max-w-3xl">
        <div className="bg-gray-600 text-white p-6 rounded-lg shadow-md">
          <p>
            <strong>User:</strong> {user.firstName} {user.lastName}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Studied at:</strong> {user.university}
          </p>
          <p>
            <strong>Working at:</strong> {user.company.name} as{" "}
            {user.company.title}{" "}
          </p>
          <p>
            <strong>Address:</strong> {user.address.street}, {user.address.city},{" "}
            {user.address.state}, {user.address.country}, {user.address.postalCode}
          </p>
        </div>
      </Card3d>
    </div>
  );
}
