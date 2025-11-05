import axios from 'axios'

const API_BASE_URLS = {
  users: 'http://localhost:3001/api/users',
  courses: 'http://localhost:3002/api/courses',
  enrollments: 'http://localhost:3003/api/enrollments'
}

// Servicio de Usuarios
export const userService = {
  getAll: () => axios.get(API_BASE_URLS.users),
  getById: (id) => axios.get(`${API_BASE_URLS.users}/${id}`),
  create: (data) => axios.post(API_BASE_URLS.users, data),
  update: (id, data) => axios.put(`${API_BASE_URLS.users}/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URLS.users}/${id}`),
  login: (email, password) => axios.post(`${API_BASE_URLS.users}/auth/login`, { email, password })
}

// Servicio de Cursos
export const courseService = {
  getAll: () => axios.get(API_BASE_URLS.courses),
  getById: (id) => axios.get(`${API_BASE_URLS.courses}/${id}`),
  create: (data) => axios.post(API_BASE_URLS.courses, data),
  update: (id, data) => axios.put(`${API_BASE_URLS.courses}/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URLS.courses}/${id}`)
}

// Servicio de Inscripciones
export const enrollmentService = {
  getAll: () => axios.get(API_BASE_URLS.enrollments),
  getById: (id) => axios.get(`${API_BASE_URLS.enrollments}/${id}`),
  create: (data) => axios.post(API_BASE_URLS.enrollments, data),
  update: (id, data) => axios.put(`${API_BASE_URLS.enrollments}/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URLS.enrollments}/${id}`),
  getByUserId: (userId) => axios.get(`${API_BASE_URLS.enrollments}/user/${userId}`),
  getByCourseId: (courseId) => axios.get(`${API_BASE_URLS.enrollments}/course/${courseId}`)
}

