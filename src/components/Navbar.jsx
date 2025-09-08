import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShowMenu(true)
    } else {
      const timer = setTimeout(() => setShowMenu(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  return (
    <nav className="bg-blue-600 text-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-lg sm:text-xl font-bold">🎓 Student Dashboard</h1>

        {/* Hamburger (Mobile only) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center gap-6">
          <Link to="/" className="hover:underline hover:text-gray-200 transition">
            Dashboard
          </Link>
          <Link to="/add-student" className="hover:underline hover:text-gray-200 transition">
            Add Student
          </Link>
          <Link to="/add-course" className="hover:underline hover:text-gray-200 transition">
            Add Course
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <>
          {/* Overlay */}
          <div
            className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setIsOpen(false)}
          />

          {/* Slide-down */}
          <div
            className={`fixed top-0 left-0 w-full bg-blue-600 z-50 transform transition-transform duration-300 ease-in-out ${
              isOpen ? "translate-y-0" : "-translate-y-full"
            }`}
          >
            <div className="flex flex-col pt-16 pb-6 px-6 gap-4 text-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-white text-lg hover:underline">
                Dashboard
              </Link>
              <Link to="/add-student" onClick={() => setIsOpen(false)} className="text-white text-lg hover:underline">
                Add Student
              </Link>
              <Link to="/add-course" onClick={() => setIsOpen(false)} className="text-white text-lg hover:underline">
                Add Course
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  )
}
