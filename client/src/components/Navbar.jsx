import { Link } from "react-router-dom";

export default function Navbar() {
  function handleLogout() {
    localStorage.removeItem("token");
    window.location.href = "/";
  }

  return (
    <nav className="border-b border-slate-700 bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          to="/dashboard"
          className="text-3xl font-bold text-blue-400"
        >
          DevTrack 🚀
        </Link>

        <div className="flex gap-4">
          <Link
            to="/dashboard"
            className="hover:text-blue-400"
          >
            Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="rounded bg-red-600 px-4 py-2 hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}