"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import {
  updateAssignment,
  fetchAssignments,
  deleteAssignment,
  updateAssignmentStatus,
} from "../../store/slices/assignmentSlice"
import { assignmentValidationSchema } from "../../utils/validation"
import { toast } from "react-toastify"
import {
  ArrowLeft,
  Calendar,
  FileText,
  AlignLeft,
  Save,
  X,
  Trash2,
} from "lucide-react"

const EditAssignment = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { assignments, loading } = useSelector((state) => state.assignments)
  const [assignment, setAssignment] = useState(null)

  useEffect(() => {
    const currentAssignment = assignments.find((a) => a._id === id)
    if (currentAssignment) {
      setAssignment(currentAssignment)
    } else {
      dispatch(fetchAssignments())
    }
  }, [id, assignments, dispatch])

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
        if(values.status && values.status !== assignment.status){
        await dispatch(updateAssignmentStatus({ id, status: values.status})).unwrap()
        toast.success("Assignment status updated successfully!")
      }
      const payload ={
        title: values.title,
        description: values.description,
        dueDate: values.dueDate,
      }
      if(assignment.status === 'draft'){
      await dispatch(updateAssignment({ id, data: payload })).unwrap()
      toast.success("Assignment updated successfully!")
      }
      navigate("/teacher")
    } catch (error) {
      toast.error(error || "Failed to update assignment")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      try {
        await dispatch(deleteAssignment(id)).unwrap()
        toast.success("Assignment deleted successfully!")
        navigate("/teacher")
      } catch (error) {
        toast.error(error || "Failed to delete assignment")
      }
    }
  }

  const formatDateForInput = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toISOString().slice(0, 16)
  }

  if (!assignment) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading assignment...</span>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <button
          onClick={() => navigate("/teacher")}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Edit Assignment</h1>
        <p className="mt-2 text-gray-600">Make changes to your assignment</p>
      </div>
      <div className="card p-8">
        <Formik
          initialValues={{
            title: assignment.title || "",
            description: assignment.description || "",
            dueDate: formatDateForInput(assignment.dueDate) || "",
            status: assignment.status || "draft",
          }}
          validationSchema={assignmentValidationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Assignment Title
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <Field
                    id="title"
                    name="title"
                    type="text"
                    className="input-field pl-10"
                    placeholder="Enter assignment title"
                  />
                </div>
                <ErrorMessage
                  name="title"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Description
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <AlignLeft className="h-5 w-5 text-gray-400" />
                  </div>
                  <Field
                    as="textarea"
                    id="description"
                    name="description"
                    rows={6}
                    className="input-field pl-10 resize-none"
                    placeholder="Describe the assignment requirements"
                  />
                </div>
                <ErrorMessage
                  name="description"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>
              <div>
                <label
                  htmlFor="dueDate"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Due Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <Field
                    id="dueDate"
                    name="dueDate"
                    type="datetime-local"
                    className="input-field pl-10"
                  />
                </div>
                <ErrorMessage
                  name="dueDate"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Status
                </label>
                <Field as="select" id="status" name="status" className="input-field">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="completed">Completed</option>
                </Field>
                <ErrorMessage
                  name="status"
                  component="div"
                  className="mt-1 text-sm text-red-600"
                />
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn-danger flex items-center"
                  disabled={isSubmitting || loading}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>

                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate("/teacher")}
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
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default EditAssignment

