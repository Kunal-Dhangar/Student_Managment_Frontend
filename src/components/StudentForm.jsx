import { useState, useEffect } from "react"
import axios from "axios"

export default function StudentForm({ initialData = {}, onSubmit }) {
  const [formData, setFormData] = useState({
    firstname: initialData.firstname || "",
    middlename: initialData.middlename || "",
    lastname: initialData.lastname || "",
    email: initialData.email || "",
    course: initialData.course?._id || "",
    profileImage: null,
    previewImage: initialData.profileImage || ""
  })

  const [errors, setErrors] = useState({})
  const [courses, setCourses] = useState([])

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await axios.get("https://student-management-backend-2-syno.onrender.com/api/courses")
        setCourses(res.data)
      } catch (err) {
        console.error("Failed to fetch courses:", err)
      }
    }
    fetchCourses()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData((prev) => ({
        ...prev,
        profileImage: file,
        previewImage: URL.createObjectURL(file)
      }))
    }
  }

  const validate = () => {
    let tempErrors = {}
    if (!formData.firstname) tempErrors.firstname = "First name is required"
    if (!formData.lastname) tempErrors.lastname = "Last name is required"
    if (!formData.email) tempErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Invalid email format"
    if (!formData.course) tempErrors.course = "Course is required"
    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // Build FormData here (only once!)
    const data = new FormData()
    data.append("firstname", formData.firstname)
    data.append("middlename", formData.middlename)
    data.append("lastname", formData.lastname)
    data.append("email", formData.email)
    data.append("course", formData.course)
    if (formData.profileImage) data.append("profileImage", formData.profileImage)

    onSubmit && onSubmit(data) // pass directly to parent
  }

  const inputClasses =
    "w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300 focus:ring-opacity-50 focus:shadow-md transition duration-200 ease-in-out"

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-6 sm:p-8 lg:p-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Name Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <input
              type="text"
              name="firstname"
              placeholder="First Name"
              value={formData.firstname}
              onChange={handleChange}
              className={inputClasses}
            />
            {errors.firstname && <p className="text-red-500 text-sm mt-1">{errors.firstname}</p>}
          </div>

          <div className="flex flex-col">
            <input
              type="text"
              name="middlename"
              placeholder="Middle Name"
              value={formData.middlename}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col sm:col-span-2">
            <input
              type="text"
              name="lastname"
              placeholder="Last Name"
              value={formData.lastname}
              onChange={handleChange}
              className={inputClasses}
            />
            {errors.lastname && <p className="text-red-500 text-sm mt-1">{errors.lastname}</p>}
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Course Dropdown */}
        <div className="flex flex-col">
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="">Choose Course</option>
            {courses.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.course && <p className="text-red-500 text-sm mt-1">{errors.course}</p>}
        </div>

        {/* Profile Image */}
        <div className="flex flex-col">
          <input
            type="file"
            onChange={handleFileChange}
            className={inputClasses + " cursor-pointer"}
          />
          {formData.previewImage && (
            <img
              src={formData.previewImage}
              alt="Preview"
              className="w-24 h-24 rounded-full mt-2 object-cover self-center shadow-md"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full sm:w-auto self-center shadow-md hover:shadow-lg"
        >
          Save Student
        </button>
      </form>
    </div>
  )
}
