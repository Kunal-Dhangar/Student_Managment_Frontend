import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import StudentForm from "../components/StudentForm"

export default function StudentEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState("")

  // Fetch student details
  useEffect(() => {
    async function fetchStudent() {
      try {
        const res = await fetch(`https://student-management-backend-2-syno.onrender.com/api/students/${id}`)
        if (!res.ok) throw new Error("Failed to fetch student")
        const data = await res.json()
        setStudent(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStudent()
  }, [id])

  // Handle edit submit → receives FormData directly
  const handleEdit = async (formData) => {
    try {
      const res = await fetch(
        `https://student-management-backend-2-syno.onrender.com/api/students/${id}`,
        { method: "PUT", body: formData }
      )

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to update student")
      }

      const updatedStudent = await res.json()
      setMessage(`✅ Student "${updatedStudent.firstname} ${updatedStudent.lastname}" updated successfully!`)

      // Navigate back after a short delay
      setTimeout(() => navigate("/"), 1500)
    } catch (err) {
      setMessage(`❌ ${err.message}`)
    }
  }

  if (loading) return <p>Loading student...</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">✏️ Edit Student</h2>
      <StudentForm initialData={student} onSubmit={handleEdit} />
      {message && <p className="mt-4 text-center text-gray-700">{message}</p>}
    </div>
  )
}
