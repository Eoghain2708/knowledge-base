import { useState } from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-linear-65 from-cyan-400 to-pink-500">
      <div className="mx-auto min-w-full px-4">
        <div className="flex h-16 items-center justify-evenly">
          <div className="hidden md:flex items-centre gap-10">
            <span className="font-bold text-lg text-gray-900">Search</span>
            <Link to="/">
              <span className="font-bold text-lg text-gray-900">Notes</span>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-2">
              <a
                href="/search"
                className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100"
              >
                Search
              </a>
              <a
                href="/notes"
                className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100"
              >
                Notes
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
