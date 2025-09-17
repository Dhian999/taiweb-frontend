import * as Yup from "yup"

// Common validation schemas
export const assignmentValidationSchema = Yup.object({
  title: Yup.string()
    .min(1, "Title is required")
    .max(100, "Title must be less than 100 characters")
    .required("Title is required"),
  description: Yup.string()
    .min(1, "Description is required")
    .max(1000, "Description must be less than 1000 characters")
    .required("Description is required"),
  dueDate: Yup.date().min(new Date(), "Due date must be in the future").required("Due date is required"),
})

export const submissionValidationSchema = Yup.object({
  answer: Yup.string()
    .min(1, "Answer is required")
    .max(2000, "Answer must be less than 2000 characters")
    .required("Answer is required"),
})

export const loginValidationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
})

export const registerValidationSchema = Yup.object({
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
