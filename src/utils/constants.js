export const ASSIGNMENT_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
  COMPLETED: "completed",
}

export const USER_ROLES = {
  TEACHER: "teacher",
  STUDENT: "student",
}

export const STATUS_COLORS = {
  [ASSIGNMENT_STATUS.DRAFT]: {
    bg: "bg-gray-100",
    text: "text-gray-800",
    border: "border-gray-200",
  },
  [ASSIGNMENT_STATUS.PUBLISHED]: {
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-200",
  },
  [ASSIGNMENT_STATUS.COMPLETED]: {
    bg: "bg-green-100",
    text: "text-green-800",
    border: "border-green-200",
  },
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },
  ASSIGNMENTS: {
    BASE: "/assignments",
    STATUS: (id) => `/assignments/${id}/status`,
  },
  SUBMISSIONS: {
    BASE: "/submissions",
    BY_ASSIGNMENT: (id) => `/submissions/${id}`,
    STUDENT: (id) => `/submissions/student/${id}`,
    REVIEW: (id) => `/submissions/${id}/review`,
  },
}
