import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import SearchBar from "../components/SearchBar"

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("All")
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState(["All"])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchStudents() {
      try {
        setLoading(true)
        const res = await fetch("https://student-management-backend-2-syno.onrender.com/api/students")
        if (!res.ok) throw new Error("Failed to fetch students")
        const data = await res.json()
        setStudents(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStudents()
  }, [])

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch("https://student-management-backend-2-syno.onrender.com/api/courses")
        if (!res.ok) throw new Error("Failed to fetch courses")
        const data = await res.json()
        setCourses(["All", ...data.map((c) => c.name)])
      } catch (err) {
        console.error(err)
      }
    }
    fetchCourses()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return

    try {
      const res = await fetch(`https://student-management-backend-2-syno.onrender.com/api/students/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete student")
      setStudents(students.filter((student) => student._id !== id))
    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  const filteredStudents = students.filter((student) => {
    const fullName = `${student.firstname} ${student.middlename || ""} ${student.lastname}`.toLowerCase()
    const studentCourse = student.course?.toLowerCase() || ""

    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      studentCourse.includes(searchTerm.toLowerCase())

    const matchesCourse =
      selectedCourse === "All" || student.course === selectedCourse

    return matchesSearch && matchesCourse
  })

  if (loading) return <p className="text-center py-6">Loading students...</p>
  if (error) return <p className="text-red-500 text-center py-6">{error}</p>

  return (
    <div className="px-4 sm:px-6 lg:px-8 mt-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">📋 Student List</h2>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="🔍 Search by name, email or course..."
          />
        </div>

        <div className="md:w-48">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 text-sm sm:text-base"
          >
            {courses.map((course, idx) => (
              <option key={idx} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Student Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => {
            const fullName = `${student.firstname} ${student.middlename || ""} ${student.lastname}`

            return (
              <div
                key={student._id}
                className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition"
              >
                <img
                  src={student.profileImage}
                  alt={fullName}
                  className="w-20 h-20 rounded-full shadow-md object-cover"
                />
                <h3 className="mt-3 font-semibold text-lg">{fullName}</h3>
                <p className="text-gray-500 text-sm">{student.email}</p>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full mt-2 text-xs sm:text-sm">
                  {student.course || "No course"}
                </span>

                <div className="flex gap-3 mt-4 flex-wrap justify-center">
                  <Link
                    to={`/edit-student/${student._id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(student._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          })
        ) : (
          <p className="text-gray-500 col-span-3 text-center py-6">
            No students found.
          </p>
        )}
      </div>
    </div>
  )
}
