"use client"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { toast } from "react-toastify"
import { login, register, clearError } from "../../store/slices/authSlice"
import { Eye, EyeOff, User, Mail, Lock, GraduationCap, BookOpen } from "lucide-react"

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  // Validation schemas
  const loginSchema = Yup.object({
    email: Yup.string().email("Invalid email address").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  })

  const registerSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Name is required"),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
    role: Yup.string().oneOf(["teacher", "student"], "Please select a role").required("Role is required"),
  })

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      dispatch(clearError())

      if (isLogin) {
        const result = await dispatch(login({ email: values.email, password: values.password }))
        if (login.fulfilled.match(result)) {
          toast.success("Login successful!")
          const userRole = result.payload.user.role
          navigate(userRole === "teacher" ? "/teacher" : "/student")
        }
      } else {
        const { confirmPassword, ...registerData } = values
        const result = await dispatch(register(registerData))
        if (register.fulfilled.match(result)) {
          toast.success("Registration successful!")
          const userRole = result.payload.user.role
          navigate(userRole === "teacher" ? "/teacher" : "/student")
        }
      }
    } catch (err) {
      toast.error(error || "Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    dispatch(clearError())
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Assignment Portal</h2>
          <p className="text-gray-600">{isLogin ? "Sign in to your account" : "Create your account"}</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <Formik
            initialValues={
              isLogin
                ? { email: "", password: "" }
                : { name: "", email: "", password: "", confirmPassword: "", role: "" }
            }
            validationSchema={isLogin ? loginSchema : registerSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting, values, setFieldValue }) => (
              <Form className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                {/* Name field (register only) */}
                {!isLogin && (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="name"
                        name="name"
                        type="text"
                        className="input-field pl-10"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <ErrorMessage name="name" component="div" className="mt-1 text-sm text-red-600" />
                  </div>
                )}

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <Field
                      id="email"
                      name="email"
                      type="email"
                      className="input-field pl-10"
                      placeholder="Enter your email"
                    />
                  </div>
                  <ErrorMessage name="email" component="div" className="mt-1 text-sm text-red-600" />
                </div>

                {/* Role field (register only) */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Select Your Role</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div
                        className={`relative cursor-pointer rounded-lg border p-4 focus:outline-none ${
                          values.role === "teacher"
                            ? "border-primary-600 bg-primary-50"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                        onClick={() => setFieldValue("role", "teacher")}
                      >
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <GraduationCap
                              className={`h-6 w-6 ${values.role === "teacher" ? "text-primary-600" : "text-gray-400"}`}
                            />
                          </div>
                          <div className="ml-3">
                            <p
                              className={`text-sm font-medium ${
                                values.role === "teacher" ? "text-primary-900" : "text-gray-900"
                              }`}
                            >
                              Teacher
                            </p>
                            <p
                              className={`text-xs ${values.role === "teacher" ? "text-primary-700" : "text-gray-500"}`}
                            >
                              Create & manage assignments
                            </p>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`relative cursor-pointer rounded-lg border p-4 focus:outline-none ${
                          values.role === "student"
                            ? "border-primary-600 bg-primary-50"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                        onClick={() => setFieldValue("role", "student")}
                      >
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <BookOpen
                              className={`h-6 w-6 ${values.role === "student" ? "text-primary-600" : "text-gray-400"}`}
                            />
                          </div>
                          <div className="ml-3">
                            <p
                              className={`text-sm font-medium ${
                                values.role === "student" ? "text-primary-900" : "text-gray-900"
                              }`}
                            >
                              Student
                            </p>
                            <p
                              className={`text-xs ${values.role === "student" ? "text-primary-700" : "text-gray-500"}`}
                            >
                              View & submit assignments
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <ErrorMessage name="role" component="div" className="mt-1 text-sm text-red-600" />
                  </div>
                )}

                {/* Password field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <Field
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className="input-field pl-10 pr-10"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                  <ErrorMessage name="password" component="div" className="mt-1 text-sm text-red-600" />
                </div>

                {/* Confirm Password field (register only) */}
                {!isLogin && (
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        className="input-field pl-10"
                        placeholder="Confirm your password"
                      />
                    </div>
                    <ErrorMessage name="confirmPassword" component="div" className="mt-1 text-sm text-red-600" />
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting || loading}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting || loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      {isLogin ? "Signing in..." : "Creating account..."}
                    </>
                  ) : (
                    <>{isLogin ? "Sign In" : "Create Account"}</>
                  )}
                </button>

                {/* Toggle mode */}
                <div className="text-center">
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-sm text-primary-600 hover:text-primary-500 font-medium"
                  >
                    {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  )
}

export default Login
