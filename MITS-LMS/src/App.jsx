import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import { AdminDataProvider } from './context/AdminDataContext'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import AdminLayout from './layouts/AdminLayout'
import FacultyLayout from './layouts/FacultyLayout'
import RootLayout from './layouts/RootLayout'
import StudentLayout from './layouts/StudentLayout'
import AdminDashboardPage from './pages/AdminDashboardPage'
import DevelopersPage from './pages/DevelopersPage'
import BorrowedComponentsPage from './pages/admin/BorrowedComponentsPage'
import BorrowingPage from './pages/admin/BorrowingPage'
import ComponentDetailsPage from './pages/admin/ComponentDetailsPage'
import ComponentsPage from './pages/admin/ComponentsPage'
import FacultyManagementPage from './pages/admin/FacultyManagementPage'
import InventoryPage from './pages/admin/InventoryPage'
import LabFilesPage from './pages/admin/LabFilesPage'
import ReportsPage from './pages/admin/ReportsPage'
import SettingsPage from './pages/admin/SettingsPage'
import StudentManagementPage from './pages/admin/StudentManagementPage'
import FacultyDashboardPage from './pages/FacultyDashboardPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import ProfilePage from './pages/ProfilePage'
import RoleSelectionPage from './pages/RoleSelectionPage'
import StudentComponentsPage from './pages/student/StudentComponentsPage'
import StudentRequestsPage from './pages/student/StudentRequestsPage'
import StudentDashboardPage from './pages/StudentDashboardPage'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminDataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/developers" element={<DevelopersPage />} />

            <Route element={<RootLayout />}>
              <Route index element={<HomePage />} />
              <Route path="roles" element={<RoleSelectionPage />} />
              <Route path="login/:role" element={<LoginPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            <Route element={<ProtectedRoute allowedRole="student" />}>
              <Route path="student" element={<StudentLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboardPage />} />
                <Route path="components" element={<StudentComponentsPage />} />
                <Route
                  path="components/:componentId"
                  element={<ComponentDetailsPage />}
                />
                <Route path="requests" element={<StudentRequestsPage />} />
                <Route path="files" element={<LabFilesPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRole="faculty" />}>
              <Route path="faculty" element={<FacultyLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<FacultyDashboardPage />} />
                <Route path="components" element={<ComponentsPage />} />
                <Route
                  path="components/:componentId"
                  element={<ComponentDetailsPage />}
                />
                <Route path="inventory" element={<InventoryPage />} />
                <Route path="borrowing" element={<BorrowingPage />} />
                <Route path="borrowed" element={<BorrowedComponentsPage />} />
                <Route path="files" element={<LabFilesPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRole="admin" />}>
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="components" element={<ComponentsPage />} />
                <Route
                  path="components/:componentId"
                  element={<ComponentDetailsPage />}
                />
                <Route path="inventory" element={<InventoryPage />} />
                <Route path="borrowing" element={<BorrowingPage />} />
                <Route path="borrowed" element={<BorrowedComponentsPage />} />
                <Route path="files" element={<LabFilesPage />} />
                <Route path="faculty" element={<FacultyManagementPage />} />
                <Route path="students" element={<StudentManagementPage />} />
                <Route path="reports" element={<ReportsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route
                  path="departments/*"
                  element={<Navigate to="/admin/dashboard" replace />}
                />
                <Route
                  path="laboratories/*"
                  element={<Navigate to="/admin/dashboard" replace />}
                />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AdminDataProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}

export default App
