"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Routes, Route } from "react-router-dom"
import { fetchAssignments } from "../../store/slices/assignmentSlice"
import { fetchStudentSubmission } from "../../store/slices/submissionSlice"
import Header from "../common/Header"
import AssignmentList from "./AssignmentList"
import AssignmentDetail from "./AssignmentDetail"
import { BookOpen, Clock, CheckCircle, AlertCircle } from "lucide-react"

const StudentDashboard = () => {
  const dispatch = useDispatch()
  const { assignments, loading } = useSelector((state) => state.assignments)
  const { studentSubmissions } = useSelector((state) => state.submissions)
console.log(studentSubmissions,"studentSubmissions")
  useEffect(() => {
    dispatch(fetchAssignments())
  }, [])

  useEffect(() => {
    if (Array.isArray(assignments)) {
      assignments.forEach((assignment) => {
        if (!studentSubmissions[assignment._id] && assignment._id) {
          dispatch(fetchStudentSubmission(assignment._id))
        }
      })
    }
  }, [])

  const getAssignmentStats = () => {
    const total = assignments.length
    const submitted = Object.keys(studentSubmissions).length
    const unsubmitted = assignments.filter((a) => !studentSubmissions[a._id]);
    const overdue = unsubmitted.filter((a) => new Date(a.dueDate) < new Date()).length;
    const pending = unsubmitted.length - overdue;

    return { total, submitted, pending, overdue }
  }

  const stats = getAssignmentStats()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
                  <p className="mt-2 text-gray-600">View and submit your assignments</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <StatCard icon={BookOpen} label="Total Assignments" value={stats.total} color="text-primary-600" />
                  <StatCard icon={CheckCircle} label="Submitted" value={stats.submitted} color="text-green-600" />
                  <StatCard icon={Clock} label="Pending" value={stats.pending} color="text-orange-600" />
                  <StatCard icon={AlertCircle} label="Overdue" value={stats.overdue} color="text-red-600" />
                </div>

                <AssignmentList assignments={assignments} loading={loading} submissions={studentSubmissions} />
              </>
            }
          />
          <Route path="assignment/:id" element={<AssignmentDetail />} />
        </Routes>
      </div>
    </div>
  )
}

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card p-6">
    <div className="flex items-center">
      <Icon className={`h-8 w-8 ${color}`} />
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
)

export default StudentDashboard
