import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import AddStudent from "./pages/AddStudent"
import StudentEdit from "./pages/StudentEdit"
import AddCourse from "./pages/AddCourse"

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar is fixed, so we give space below it */}
        <Navbar />

        <main className="pt-20 px-4 sm:px-6 lg:px-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/edit-student/:id" element={<StudentEdit />} />
            <Route path="/add-course" element={<AddCourse />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
