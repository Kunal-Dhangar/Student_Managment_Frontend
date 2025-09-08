import { useState } from "react"

export default function AddCourse() {
  const [formData, setFormData] = useState({
    name: "",
    instructor: "",
    duration: ""
  })
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.instructor.trim() || !formData.duration.trim()) {
      setMessage("⚠️ All fields are required")
      return
    }

    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to add course")
      }

      const data = await res.json()
      setMessage(`✅ Course "${data.name}" added successfully!`)
      setFormData({ name: "", instructor: "", duration: "" })
    } catch (error) {
      setMessage(`❌ ${error.message}`)
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 sm:p-8 rounded-xl shadow-lg mt-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-blue-600 text-center">➕ Add New Course</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Course Name */}
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base">Course Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            placeholder="Enter course name"
          />
        </div>

        {/* Instructor */}
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base">Instructor</label>
          <input
            type="text"
            name="instructor"
            value={formData.instructor}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            placeholder="Enter instructor name"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base">Duration</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            placeholder="e.g. 3 months"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
        >
          Add Course
        </button>
      </form>

      {message && <p className="mt-4 text-center text-gray-700 text-sm sm:text-base">{message}</p>}
    </div>
  )
}
