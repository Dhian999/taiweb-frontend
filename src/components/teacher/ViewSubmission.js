"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import { fetchSubmissions, markAsReviewed } from "../../store/slices/submissionSlice"
import { fetchAssignments } from "../../store/slices/assignmentSlice"
import { toast } from "react-toastify"
import { formatDateTime } from "../../utils/dateUtils"
import { ArrowLeft, User, Calendar, CheckCircle, Clock, FileText, Eye, X } from "lucide-react"

const ViewSubmissions = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { submissions, loading } = useSelector((state) => state.submissions)
  const { assignments } = useSelector((state) => state.assignments)
  const [assignment, setAssignment] = useState(null)
  const [selectedSubmission, setSelectedSubmission] = useState(null)

  useEffect(() => {
    dispatch(fetchSubmissions(id))
    const currentAssignment = assignments.find((a) => a._id === id)
    if (currentAssignment) {
      setAssignment(currentAssignment)
    } else {
      dispatch(fetchAssignments())
    }
  }, [id, dispatch, assignments])

  const handleMarkAsReviewed = async (submissionId) => {
    try {
      await dispatch(markAsReviewed(submissionId)).unwrap()
      toast.success("Submission marked as reviewed")
    } catch (error) {
      toast.error(error || "Failed to mark as reviewed")
    }
  }

  const getSubmissionStats = () => {
    const total = submissions.length
    const reviewed = submissions.filter((s) => s.reviewed).length
    const pending = total - reviewed
    return { total, reviewed, pending }
  }

  const stats = getSubmissionStats()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading submissions...</span>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <button
          onClick={() => navigate("/teacher")}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{assignment?.title || "Assignment"} - Submissions</h1>
            <p className="mt-2 text-gray-600">Review and manage student submissions</p>
          </div>
        </div>
      </div>
      {assignment && (
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Assignment Title</h3>
              <p className="mt-1 text-lg font-semibold text-gray-900">{assignment.title}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Due Date</h3>
              <p className="mt-1 text-lg text-gray-900">{formatDateTime(assignment.dueDate)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Status</h3>
              <span
                className={`mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${
                  assignment.status === "published"
                    ? "bg-blue-100 text-blue-800"
                    : assignment.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                }`}
              >
                {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Submissions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Reviewed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.reviewed}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Review</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
          <p className="text-gray-500">Students haven't submitted their answers yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((submission) => (
            <div key={submission._id} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="flex items-center">
                      <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-primary-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{submission.studentId?.name}</p>
                        <p className="text-xs text-gray-500">{submission.studentId?.email}</p>
                      </div>
                    </div>
                    {submission.reviewed && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Reviewed
                      </span>
                    )}
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-500 mb-2">Submitted Answer:</p>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-900 whitespace-pre-wrap">{submission.answer}</p>
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Submitted: {formatDateTime(submission.submittedAt)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => setSelectedSubmission(submission)}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </button>

                  {!submission.reviewed && (
                    <button
                      onClick={() => handleMarkAsReviewed(submission._id)}
                      className="inline-flex items-center px-3 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Reviewed
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedSubmission && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-4xl bg-white rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Submission Details</h3>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Student</h4>
                  <p className="mt-1 text-lg font-semibold text-gray-900">{selectedSubmission.studentId?.name}</p>
                  <p className="text-sm text-gray-500">{selectedSubmission.studentId?.email}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Submitted</h4>
                  <p className="mt-1 text-lg text-gray-900">{formatDateTime(selectedSubmission.submittedAt)}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Answer</h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">{selectedSubmission.answer}</p>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                <button onClick={() => setSelectedSubmission(null)} className="btn-secondary">
                  Close
                </button>
                {!selectedSubmission.reviewed && (
                  <button
                    onClick={() => {
                      handleMarkAsReviewed(selectedSubmission._id)
                      setSelectedSubmission(null)
                    }}
                    className="btn-primary bg-green-600 hover:bg-green-700 focus:ring-green-500"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Mark as Reviewed
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewSubmissions
