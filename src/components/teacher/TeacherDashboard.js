"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Routes, Route } from "react-router-dom"
import { fetchAssignments, setFilters } from "../../store/slices/assignmentSlice"
import Header from "../common/Header"
import AssignmentList from "./AssignmentList"
import CreateAssignment from "./CreateAssignment"
import EditAssignment from "./EditAssignment"
import ViewSubmissions from "./ViewSubmission"
import { Plus, Filter, BookOpen, Users, CheckCircle } from "lucide-react"

const TeacherDashboard = () => {
  const dispatch = useDispatch()
  const { assignments, loading, filters } = useSelector((state) => state.assignments)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    dispatch(fetchAssignments(filters))
  }, [dispatch, filters])

  const handleFilterChange = (status) => {
    dispatch(setFilters({ status }))
  }

  const getStatusCounts = () => {
    return {
      total: assignments.length,
      draft: assignments.filter((a) => a.status === "draft").length,
      published: assignments.filter((a) => a.status === "published").length,
      completed: assignments.filter((a) => a.status === "completed").length,
    }
  }

  const statusCounts = getStatusCounts()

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
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
                      <p className="mt-2 text-gray-600">Manage your assignments and track student submissions</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                      <button onClick={() => setShowCreateModal(true)} className="btn-primary flex items-center">
                        <Plus className="h-5 w-5 mr-2" />
                        Create Assignment
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="card p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-primary-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Total Assignments</p>
                        <p className="text-2xl font-bold text-gray-900">{statusCounts.total}</p>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-gray-600">D</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Draft</p>
                        <p className="text-2xl font-bold text-gray-900">{statusCounts.draft}</p>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Users className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Published</p>
                        <p className="text-2xl font-bold text-gray-900">{statusCounts.published}</p>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Completed</p>
                        <p className="text-2xl font-bold text-gray-900">{statusCounts.completed}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Filter className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-700">Filter by status:</span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleFilterChange("")}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          filters.status === ""
                            ? "bg-primary-100 text-primary-800"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => handleFilterChange("draft")}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          filters.status === "draft"
                            ? "bg-gray-200 text-gray-800"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Draft
                      </button>
                      <button
                        onClick={() => handleFilterChange("published")}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          filters.status === "published"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Published
                      </button>
                      <button
                        onClick={() => handleFilterChange("completed")}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          filters.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        Completed
                      </button>
                    </div>
                  </div>
                </div>

                <AssignmentList assignments={assignments} loading={loading} />

                {showCreateModal && (
                  <CreateAssignment isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
                )}
              </>
            }
          />
          <Route path="/edit/:id" element={<EditAssignment />} />
          <Route path="/submissions/:id" element={<ViewSubmissions />} />
        </Routes>
      </div>
    </div>
  )
}

export default TeacherDashboard
