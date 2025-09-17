# Assignment Portal Frontend

A React.js frontend application for an assignment workflow portal with role-based dashboards for teachers and students.

## Features

- **Single Login System**: Unified login for both teachers and students with role-based redirection
- **Teacher Dashboard**: Complete assignment lifecycle management (Draft → Published → Completed)
- **Student Dashboard**: View published assignments and submit answers
- **Form Validation**: Comprehensive validation using Formik and Yup
- **State Management**: Redux Toolkit for centralized state management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Updates**: Toast notifications for user feedback

## Tech Stack

- **Framework**: React.js 18
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM v6
- **Forms**: Formik with Yup validation
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios with interceptors
- **Notifications**: React Toastify
- **Icons**: Lucide React

## Project Structure

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on http://localhost:5000

### Installation

1. **Clone and install dependencies**:
\`\`\`bash
git clone <repository-url>
cd assignment-portal-frontend
npm install
\`\`\`

2. **Environment configuration**:
\`\`\`bash
cp .env.example .env
\`\`\`

3. **Start development server**:
\`\`\`bash
npm start
\`\`\`

The application will be available at `http://localhost:3000`

## Key Features

### Authentication System
- **Single Login Form**: Handles both teacher and student authentication
- **Role-based Redirection**: Automatic routing based on user role
- **Form Validation**: Real-time validation with error messages
- **JWT Token Management**: Automatic token handling and refresh

### Teacher Features
- **Assignment Creation**: Rich form with title, description, and due date
- **Assignment Management**: Edit and delete draft assignments
- **Status Workflow**: Move assignments through Draft → Published → Completed
- **Submission Review**: View all student submissions with review capabilities
- **Filtering**: Filter assignments by status (Draft, Published, Completed)

### Student Features
- **Assignment Viewing**: See all published assignments
- **Answer Submission**: Rich text area for submitting answers
- **Submission History**: View previously submitted answers
- **Due Date Tracking**: Visual indicators for due dates and overdue assignments
- **One Submission Rule**: Prevent multiple submissions per assignment

### State Management
- **Redux Toolkit**: Modern Redux with simplified syntax
- **Async Thunks**: Handle API calls with loading and error states
- **Normalized State**: Efficient data structure for assignments and submissions
- **Optimistic Updates**: Immediate UI feedback for better UX

### Form Handling
- **Formik Integration**: Robust form state management
- **Yup Validation**: Schema-based validation with custom rules
- **Error Handling**: Comprehensive error display and recovery
- **Loading States**: Visual feedback during form submission

## API Integration

### Authentication Flow
1. User submits login credentials
2. Backend validates and returns JWT token + user info
3. Token stored in localStorage and attached to all requests
4. Automatic redirect based on user role

### Assignment Workflow
1. **Teachers**: Create → Edit (Draft only) → Publish → Complete
2. **Students**: View Published → Submit Answer → View Submission

### Error Handling
- Network errors with retry mechanisms
- Validation errors with field-specific messages
- Authentication errors with automatic logout
- User-friendly error messages via toast notifications

## Styling Guidelines

### Design System
- **Primary Color**: Blue (#3b82f6) for main actions
- **Status Colors**: Gray (Draft), Blue (Published), Green (Completed)
- **Semantic Colors**: Red (errors), Orange (warnings), Green (success)

### Component Patterns
- **Cards**: Consistent card layout for content blocks
- **Buttons**: Primary, secondary, and danger button variants
- **Forms**: Consistent input styling with validation states
- **Icons**: Lucide React icons for consistent iconography

### Responsive Design
- **Mobile-first**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid System**: CSS Grid and Flexbox for layouts
- **Typography**: Responsive text sizing and line heights

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## Environment Variables

\`\`\`env
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- **Code Splitting**: Lazy loading for route components
- **Memoization**: React.memo for expensive components
- **Bundle Optimization**: Tree shaking and minification
- **Image Optimization**: Responsive images and lazy loading

## Security Features

- **JWT Token Management**: Secure token storage and automatic refresh
- **Route Protection**: Role-based access control
- **Input Validation**: Client and server-side validation
- **XSS Protection**: Sanitized user inputs

## License

ISC
