import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Badge, Alert } from 'flowbite-react'
import { courseService, enrollmentService } from '../services/api'

function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    loadCourse()
  }, [id])

  const loadCourse = async () => {
    try {
      const response = await courseService.getById(id)
      setCourse(response.data?.data || response.data)
    } catch (error) {
      console.error('Error al cargar curso:', error)
      setCourse(null)
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    const userId = user._id

    if (!userId) {
      setMessage({
        type: 'failure',
        text: 'Debes iniciar sesión para inscribirte en un curso'
      })
      setTimeout(() => navigate('/login'), 2000)
      return
    }

    setEnrolling(true)
    setMessage(null)

    try {
      await enrollmentService.create({ userId, courseId: id })
      setMessage({ type: 'success', text: '¡Te has inscrito exitosamente al curso!' })
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (error) {
      setMessage({
        type: 'failure',
        text: error.response?.data?.message || error.response?.data?.error || 'Error al inscribirse al curso'
      })
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Cargando curso...</div>
  }

  if (!course) {
    return <div className="text-center py-12">Curso no encontrado</div>
  }

  return (
    <div className="max-w-4xl mx-auto">
      {message && (
        <Alert color={message.type === 'success' ? 'success' : 'failure'} className="mb-4">
          {message.text}
        </Alert>
      )}

      <Card>
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-4xl font-bold text-gray-900">{course.name}</h1>
          <Badge color={course.status === 'active' ? 'success' : 'gray'}>
            {course.status}
          </Badge>
        </div>

        <p className="text-gray-700 text-lg mb-6">{course.description}</p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {course.instructor && (
            <div>
              <span className="font-semibold">Instructor: </span>
              <span>{course.instructor}</span>
            </div>
          )}
          {course.duration > 0 && (
            <div>
              <span className="font-semibold">Duración: </span>
              <span>{course.duration} horas</span>
            </div>
          )}
          {course.price > 0 && (
            <div>
              <span className="font-semibold">Precio: </span>
              <span>${course.price}</span>
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <Button onClick={handleEnroll} disabled={enrolling} color="blue">
            {enrolling ? 'Inscribiendo...' : 'Inscribirse al Curso'}
          </Button>
          <Button onClick={() => navigate('/courses')} color="gray" outline>
            Volver a Cursos
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default CourseDetail
