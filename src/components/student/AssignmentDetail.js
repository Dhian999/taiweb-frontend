"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { fetchAssignments } from "../../store/slices/assignmentSlice"
import { submitAnswer, fetchStudentSubmission } from "../../store/slices/submissionSlice"
import { submissionValidationSchema } from "../../utils/validation"
import { formatDateTime, isOverdue } from "../../utils/dateUtils"
import { toast } from "react-toastify"
import { ArrowLeft, Calendar, Clock, User, CheckCircle, AlertCircle, Send, FileText } from "lucide-react"

const AssignmentDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { assignments } = useSelector((state) => state.assignments)
  const { studentSubmissions, loading } = useSelector((state) => state.submissions)
  const [assignment, setAssignment] = useState(null)
  const [showSubmissionForm, setShowSubmissionForm] = useState(false)

  useEffect(() => {
    const currentAssignment = assignments.find((a) => a._id === id)
    if (currentAssignment) {
      setAssignment(currentAssignment)
    } else {
      dispatch(fetchAssignments())
    }

    dispatch(fetchStudentSubmission(id))
  }, [id, assignments, dispatch])

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await dispatch(submitAnswer({ assignmentId: id, answer: values.answer })).unwrap()
      toast.success("Answer submitted successfully!")
      resetForm()
      setShowSubmissionForm(false)
      navigate("/student")
    } catch (error) {
      toast.error(error || "Failed to submit answer")
    } finally {
      setSubmitting(false)
    }
  }

  if (!assignment) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading assignment...</span>
      </div>
    )
  }

  const submission = studentSubmissions[id]
  const overdue = isOverdue(assignment.dueDate)
  const canSubmit = !submission && !overdue

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/student")}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{assignment.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                <span>By: {assignment.createdBy?.name}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                <span>Due: {formatDateTime(assignment.dueDate)}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 sm:mt-0">
            {submission ? (
              <span className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <CheckCircle className="h-4 w-4 mr-2" />
                Submitted
              </span>
            ) : overdue ? (
              <span className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-red-100 text-red-800">
                <AlertCircle className="h-4 w-4 mr-2" />
                Overdue
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                <Clock className="h-4 w-4 mr-2" />
                Pending
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Assignment Description */}
      <div className="card p-8 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Assignment Description</h2>
        <div className="prose max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{assignment.description}</p>
        </div>
      </div>

      {/* Due Date Warning */}
      {!submission && (
        <div className={`card p-6 mb-8 ${overdue ? "border-red-200 bg-red-50" : "border-orange-200 bg-orange-50"}`}>
          <div className="flex items-center">
            {overdue ? (
              <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
            ) : (
              <Clock className="h-6 w-6 text-orange-600 mr-3" />
            )}
            <div>
              <h3 className={`font-medium ${overdue ? "text-red-900" : "text-orange-900"}`}>
                {overdue ? "Assignment Overdue" : "Assignment Due Soon"}
              </h3>
              <p className={`text-sm ${overdue ? "text-red-700" : "text-orange-700"}`}>
                {overdue
                  ? `This assignment was due on ${formatDateTime(assignment.dueDate)}. You can no longer submit answers.`
                  : `This assignment is due on ${formatDateTime(assignment.dueDate)}. Don't forget to submit your answer!`}
              </p>
            </div>
          </div>
        </div>
      )}

      {submission ? (
        <div className="card p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Your Submission</h2>
            <span className="text-sm text-gray-500">Submitted on {formatDateTime(submission.submittedAt)}</span>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">{submission.answer}</p>
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <CheckCircle className="h-4 w-4 inline mr-1" />
              Your answer has been submitted successfully. You cannot edit your submission.
            </p>
          </div>
        </div>
      ) : canSubmit ? (
        <div className="card p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Submit Your Answer</h2>
            {!showSubmissionForm && (
              <button onClick={() => setShowSubmissionForm(true)} className="btn-primary flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Start Writing
              </button>
            )}
          </div>

          {showSubmissionForm ? (
            <Formik
              initialValues={{ answer: "" }}
              validationSchema={submissionValidationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, values }) => (
                <Form className="space-y-6">
                  <div>
                    <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Answer
                    </label>
                    <Field
                      as="textarea"
                      id="answer"
                      name="answer"
                      rows={12}
                      className="input-field resize-none"
                      placeholder="Type your answer here..."
                    />
                    <ErrorMessage name="answer" component="div" className="mt-1 text-sm text-red-600" />
                    <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                      <span>Maximum 2000 characters</span>
                      <span>{values.answer.length}/2000</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => setShowSubmissionForm(false)}
                      className="btn-secondary"
                      disabled={isSubmitting || loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || loading}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isSubmitting || loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Submit Answer
                        </>
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <div className="text-center py-8">
              <div className="mx-auto h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to submit your answer?</h3>
              <p className="text-gray-500 mb-6">Click "Start Writing" to begin composing your response.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="card p-8">
          <div className="text-center py-8">
            <div className="mx-auto h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Submission Closed</h3>
            <p className="text-gray-500">
              The due date for this assignment has passed. You can no longer submit answers.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AssignmentDetail
