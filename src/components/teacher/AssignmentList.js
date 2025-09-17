"use client"

import { useNavigate } from "react-router-dom"
import { formatDate, formatDueDate, isOverdue } from "../../utils/dateUtils"
import { Calendar, Clock, CheckCircle, AlertCircle, BookOpen, ChevronRight, User, Pencil, Eye } from "lucide-react"

const AssignmentList = ({ assignments, loading, submissions = {} }) => {
  console.log(assignments, "assignments")
  const navigate = useNavigate()

  const getAssignmentStatus = (assignment) => {
    const hasSubmission = submissions[assignment._id]
    const overdue = isOverdue(assignment.dueDate)

    if (hasSubmission) {
      return {
        status: "submitted",
        color: "text-green-600",
        bgColor: "bg-green-100",
        icon: CheckCircle,
        text: "Submitted",
      }
    } else if (overdue) {
      return {
        status: "overdue",
        color: "text-red-600",
        bgColor: "bg-red-100",
        icon: AlertCircle,
        text: "Overdue",
      }
    } else {
      return {
        status: "pending",
        color: "text-orange-600",
        bgColor: "bg-orange-100",
        icon: Clock,
        text: "Pending",
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading assignments...</span>
      </div>
    )
  }

  if (assignments.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments available</h3>
        <p className="text-gray-500">Your teacher hasn't published any assignments yet.</p>
      </div>
    )
  }

  const sortedAssignments = [...assignments]?.sort((a, b) => {
    const aHasSubmission = submissions[a._id]
    const bHasSubmission = submissions[b._id]

    if (aHasSubmission && !bHasSubmission) return 1
    if (!aHasSubmission && bHasSubmission) return -1

    return new Date(a.dueDate) - new Date(b.dueDate)
  })
  console.log(sortedAssignments, "sortedAssignments")
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Your Assignments</h2>
        <p className="text-sm text-gray-500">
          {assignments.length} assignment{assignments.length !== 1 ? "s" : ""} available
        </p>
      </div>

      {sortedAssignments.map((assignment) => {
        const statusInfo = getAssignmentStatus(assignment)
        const StatusIcon = statusInfo.icon

        return (
          <div
            key={assignment._id}
            className="card p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
           
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">{assignment.title}</h3>
                  <span  onClick={() => navigate(`/teacher/submissions/${assignment?._id}`)}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </span>
                  <span  onClick={() => navigate(`/teacher/edit/${assignment?._id}`)}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700"
                  >
                    <Pencil className="h-3 w-3 mr-1" />
                    Edit
                  </span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{assignment.description}</p>

                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Due: {formatDate(assignment.dueDate)}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span
                      className={isOverdue(assignment.dueDate) && !submissions[assignment._id] ? "text-red-600" : ""}
                    >
                      {formatDueDate(assignment.dueDate)}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>By: {assignment.createdBy?.name}</span>
                  </div>
                </div>

                {submissions[assignment._id] && (
                  <div className="mt-3 p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-800">
                      <CheckCircle className="h-4 w-4 inline mr-1" />
                      Submitted on {formatDate(submissions[assignment._id].submittedAt)}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center ml-4">
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AssignmentList
