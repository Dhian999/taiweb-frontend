"use client"

import { useDispatch, useSelector } from "react-redux"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { createAssignment } from "../../store/slices/assignmentSlice"
import { assignmentValidationSchema } from "../../utils/validation"
import { toast } from "react-toastify"
import { X, Calendar, FileText, AlignLeft } from "lucide-react"

const CreateAssignment = ({ isOpen, onClose }) => {
  const dispatch = useDispatch()
  const { loading } = useSelector((state) => state.assignments)

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await dispatch(createAssignment(values)).unwrap()
      toast.success("Assignment created successfully!")
      resetForm()
      onClose()
    } catch (error) {
      toast.error(error || "Failed to create assignment")
    } finally {
      setSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Create New Assignment</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 focus:outline-none">
            <X className="h-6 w-6" />
          </button>
        </div>

        <Formik
          initialValues={{
            title: "",
            description: "",
            dueDate: "",
          }}
          validationSchema={assignmentValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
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
                <ErrorMessage name="title" component="div" className="mt-1 text-sm text-red-600" />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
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
                    rows={4}
                    className="input-field pl-10 resize-none"
                    placeholder="Describe the assignment requirements and instructions"
                  />
                </div>
                <ErrorMessage name="description" component="div" className="mt-1 text-sm text-red-600" />
              </div>

              {/* Due Date */}
              <div>
                <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <Field id="dueDate" name="dueDate" type="datetime-local" className="input-field pl-10" />
                </div>
                <ErrorMessage name="dueDate" component="div" className="mt-1 text-sm text-red-600" />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                <button type="button" onClick={onClose} className="btn-secondary" disabled={isSubmitting || loading}>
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
                      Creating...
                    </>
                  ) : (
                    "Create Assignment"
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default CreateAssignment
