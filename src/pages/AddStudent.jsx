import StudentForm from "../components/StudentForm"
import { useState } from "react"

export default function AddStudent() {
  const [message, setMessage] = useState("")

  const handleAdd = async (formData) => {
    try {
      const res = await fetch("https://student-management-backend-2-syno.onrender.com/api/students", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to add student")
      }

      const newStudent = await res.json()
      setMessage(
        `✅ Student "${newStudent.firstname} ${newStudent.lastname}" added successfully!`
      )
    } catch (error) {
      setMessage(`❌ ${error.message}`)
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6 sm:p-8 mt-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center text-blue-600">
        ➕ Add New Student
      </h2>
      <StudentForm  onSubmit={handleAdd} />
      {message && <p className="mt-4 text-center text-gray-700 text-sm sm:text-base">{message}</p>}
    </div>
  )
}
