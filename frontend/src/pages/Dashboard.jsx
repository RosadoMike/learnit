import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courseService, enrollmentService } from '../services/api'

function Dashboard() {
  const [activeTab, setActiveTab] = useState('my-courses') // 'my-courses', 'catalog', 'progress'
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(null)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    if (user._id) {
      loadEnrollments(user._id)
      if (activeTab === 'catalog') {
        loadCourses()
      }
    }
  }, [user._id, activeTab])

  const loadEnrollments = async (userId) => {
    try {
      const response = await enrollmentService.getByUserId(userId)
      setEnrollments(response.data?.data || response.data || [])
    } catch (error) {
      console.error('Error al cargar inscripciones:', error)
      setEnrollments([])
    } finally {
      setLoading(false)
    }
  }

  const loadCourses = async () => {
    try {
      const response = await courseService.getAll()
      setCourses(response.data?.data || response.data || [])
    } catch (error) {
      console.error('Error al cargar cursos:', error)
      setCourses([])
    }
  }

  const handleEnroll = async (courseId) => {
    setEnrolling(courseId)
    try {
      await enrollmentService.create({ userId: user._id, courseId })
      // Recargar inscripciones
      await loadEnrollments(user._id)
      // Actualizar cursos para marcar como inscrito
      await loadCourses()
      alert('¡Te has inscrito exitosamente al curso!')
    } catch (error) {
      alert(error.response?.data?.message || 'Error al inscribirse al curso')
    } finally {
      setEnrolling(null)
    }
  }

  const isEnrolled = (courseId) => {
    return enrollments.some(e => e.courseId === courseId)
  }

  if (loading && activeTab === 'my-courses') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando tu panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
    <div>
              <h1 className="text-4xl font-bold mb-2">¡Hola, {user.name || 'Usuario'}! 👋</h1>
              <p className="text-blue-100 text-lg">Bienvenido a tu panel de control de LearnIT</p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-lg font-semibold">{enrollments.length} cursos inscritos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('my-courses')}
                className={`flex-1 py-4 px-6 text-center font-medium transition duration-150 ${
                  activeTab === 'my-courses'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                📚 Mis Cursos
              </button>
              <button
                onClick={() => {
                  setActiveTab('catalog')
                  loadCourses()
                }}
                className={`flex-1 py-4 px-6 text-center font-medium transition duration-150 ${
                  activeTab === 'catalog'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                🎓 Catálogo de Cursos
              </button>
              <button
                onClick={() => setActiveTab('progress')}
                className={`flex-1 py-4 px-6 text-center font-medium transition duration-150 ${
                  activeTab === 'progress'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                📊 Progreso y Estado
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Tab: Mis Cursos */}
            {activeTab === 'my-courses' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mis Cursos Inscritos</h2>
        {enrollments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📖</div>
                    <p className="text-gray-600 text-lg mb-4">Aún no estás inscrito en ningún curso</p>
                    <button
                      onClick={() => {
                        setActiveTab('catalog')
                        loadCourses()
                      }}
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-150 shadow-lg hover:shadow-xl"
                    >
                      Explorar Catálogo de Cursos
                    </button>
                  </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => (
                      <div key={enrollment._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200">
                {enrollment.course ? (
                  <>
                            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32 flex items-center justify-center">
                              <span className="text-5xl">🎓</span>
                            </div>
                            <div className="p-6">
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{enrollment.course.name}</h3>
                              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                {enrollment.course.description}
                              </p>
                              
                              {/* Progreso */}
                              <div className="mb-4">
                                <div className="flex justify-between text-sm mb-2">
                                  <span className="text-gray-600">Progreso</span>
                                  <span className="font-semibold text-blue-600">{enrollment.progress || 0}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${enrollment.progress || 0}%` }}
                                  ></div>
                                </div>
                              </div>

                              {/* Estado */}
                    <div className="flex items-center justify-between mb-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  enrollment.status === 'enrolled'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-gray-100 text-gray-800'
                                }`}>
                                  {enrollment.status === 'enrolled' ? '✓ Inscrito' : enrollment.status}
                                </span>
                                {enrollment.course.instructor && (
                                  <span className="text-xs text-gray-500">👨‍🏫 {enrollment.course.instructor}</span>
                                )}
                    </div>

                              <Link
                                to={`/courses/${enrollment.courseId}`}
                                className="block w-full text-center py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-150"
                    >
                      Continuar Curso
                              </Link>
                            </div>
                          </>
                        ) : (
                          <div className="p-6 text-center text-gray-500">
                            Curso no disponible
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab: Catálogo de Cursos */}
            {activeTab === 'catalog' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Catálogo de Cursos Disponibles</h2>
                {courses.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📚</div>
                    <p className="text-gray-600 text-lg">No hay cursos disponibles en este momento</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => {
                      const enrolled = isEnrolled(course._id)
                      return (
                        <div key={course._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200">
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-32 flex items-center justify-center">
                            <span className="text-5xl">📖</span>
                          </div>
                          <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{course.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                              {course.description}
                            </p>
                            
                            <div className="flex items-center justify-between mb-4 text-sm">
                              {course.instructor && (
                                <span className="text-gray-500">👨‍🏫 {course.instructor}</span>
                              )}
                              {course.duration > 0 && (
                                <span className="text-gray-500">⏱️ {course.duration}h</span>
                              )}
                            </div>

                            <div className="mb-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                course.status === 'active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {course.status === 'active' ? '✓ Activo' : course.status}
                              </span>
                            </div>

                            {enrolled ? (
                              <div className="w-full text-center py-2 px-4 bg-gray-200 text-gray-600 font-medium rounded-lg cursor-not-allowed">
                                Ya Inscrito
                              </div>
                            ) : (
                              <button
                                onClick={() => handleEnroll(course._id)}
                                disabled={enrolling === course._id}
                                className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {enrolling === course._id ? 'Inscribiendo...' : 'Inscribirse al Curso'}
                              </button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Tab: Progreso y Estado */}
            {activeTab === 'progress' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Progreso y Estado de Mis Cursos</h2>
                {enrollments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📊</div>
                    <p className="text-gray-600 text-lg mb-4">No tienes cursos inscritos aún</p>
                    <button
                      onClick={() => {
                        setActiveTab('catalog')
                        loadCourses()
                      }}
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-150 shadow-lg hover:shadow-xl"
                    >
                      Explorar Cursos
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {enrollments.map((enrollment) => (
                      <div key={enrollment._id} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                        {enrollment.course ? (
                          <>
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{enrollment.course.name}</h3>
                                <p className="text-gray-600 text-sm">{enrollment.course.description?.substring(0, 150)}...</p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ml-4 ${
                                enrollment.status === 'enrolled'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {enrollment.status === 'enrolled' ? '✓ Inscrito' : enrollment.status}
                              </span>
                            </div>
                            
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600 font-medium">Progreso del Curso</span>
                                <span className="font-bold text-blue-600">{enrollment.progress || 0}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300 flex items-center justify-end pr-2"
                                  style={{ width: `${enrollment.progress || 0}%` }}
                                >
                                  {enrollment.progress > 10 && (
                                    <span className="text-xs text-white font-semibold">{enrollment.progress}%</span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500">Inscrito el:</span>
                                <p className="font-semibold text-gray-900">
                                  {enrollment.enrolledAt ? new Date(enrollment.enrolledAt).toLocaleDateString() : 'N/A'}
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-500">Última actualización:</span>
                                <p className="font-semibold text-gray-900">
                                  {enrollment.updatedAt ? new Date(enrollment.updatedAt).toLocaleDateString() : 'N/A'}
                                </p>
                              </div>
                              {enrollment.course.duration > 0 && (
                                <div>
                                  <span className="text-gray-500">Duración:</span>
                                  <p className="font-semibold text-gray-900">{enrollment.course.duration} horas</p>
                                </div>
                              )}
                              {enrollment.course.instructor && (
                                <div>
                                  <span className="text-gray-500">Instructor:</span>
                                  <p className="font-semibold text-gray-900">{enrollment.course.instructor}</p>
                                </div>
                              )}
                            </div>
                          </>
                        ) : (
                          <p className="text-gray-500">Curso no disponible</p>
                        )}
                      </div>
            ))}
          </div>
        )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
