/**
 * Frontend-only mock user records for demo authentication.
 * These credentials are for UI demonstration only and do not represent real auth.
 */
export const mockUsers = {
  admin: [
    {
      id: 'ADMIN01',
      password: 'admin123',
      name: 'Dr. R. Sharma',
      department: 'Department of Internet of Things (IoT)',
      role: 'admin',
    },
  ],
  faculty: [
    {
      id: 'FAC101',
      password: 'faculty123',
      name: 'Prof. A. Verma',
      department: 'Department of Internet of Things (IoT)',
      role: 'faculty',
    },
  ],
  student: [
    {
      id: '0901CS231001',
      password: 'student123',
      name: 'Ananya Tiwari',
      department: 'B.Tech IoT (5th Sem)',
      role: 'student',
    },
  ],
}
