import Link from "next/link";
import "./globals.css";
import StoreProvider from "./store/StoreProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className=" bg-gray-800 text-white min-h-screen">
        <StoreProvider>
          <nav className="bg-gray-900 p-4 space-x-4 flex justify-center items-center">
            <Link
              href="/"
              className="text-gray-300 hover:bg-gray-700 hover:text-white mx-4 px-3 py-2 rounded-md text-sm font-medium hover:border-l-indigo-400 hover:border-r-indigo-400 hover:border-l-4 hover:border-r-4 ease-in-out duration-100"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-300 hover:bg-gray-700 hover:text-white mx-4 px-3 py-2 rounded-md text-sm font-medium hover:border-l-indigo-400 hover:border-r-indigo-400 hover:border-l-4 hover:border-r-4 ease-in-out duration-100"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-300 hover:bg-gray-700 hover:text-white mx-4 px-3 py-2 rounded-md text-sm font-medium hover:border-l-indigo-400 hover:border-r-indigo-400 hover:border-l-4 hover:border-r-4 ease-in-out duration-100"
            >
              Contact
            </Link>
            <Link
              href="/users"
              className="text-gray-300 hover:bg-gray-700 hover:text-white mx-4 px-3 py-2 rounded-md text-sm font-medium hover:border-l-indigo-400 hover:border-r-indigo-400 hover:border-l-4 hover:border-r-4 ease-in-out duration- 100"
            >
              Users
            </Link>
            <Link
              href="/todo"
              className="text-gray-300 hover:bg-gray-700 hover:text-white mx-4 px-3 py-2 rounded-md text-sm font-medium hover:border-l-indigo-400 hover:border-r-indigo-400 hover:border-l-4 hover:border-r-4 ease-in-out duration-100"
            >
              Todo
            </Link>
          </nav>
          <div className="w-full">
            {children}
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
