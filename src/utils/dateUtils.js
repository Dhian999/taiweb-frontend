export const formatDate = (date) => {
  if (!date) return ""
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export const formatDateTime = (date) => {
  if (!date) return ""
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const isOverdue = (dueDate) => {
  return new Date(dueDate) < new Date()
}

export const getDaysUntilDue = (dueDate) => {
  const now = new Date()
  const due = new Date(dueDate)
  const diffTime = due - now
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const formatDueDate = (dueDate) => {
  const days = getDaysUntilDue(dueDate)

  if (days < 0) {
    return `Overdue by ${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"}`
  } else if (days === 0) {
    return "Due today"
  } else if (days === 1) {
    return "Due tomorrow"
  } else {
    return `Due in ${days} days`
  }
}
