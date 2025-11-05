import { useState, useEffect } from 'react'
import { Card, Badge, Button } from 'flowbite-react'
import { Link } from 'react-router-dom'
import { courseService } from '../services/api'

function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCourses()
  }, [])

  const loadCourses = async () => {
    try {
      const response = await courseService.getAll()
      setCourses(response.data?.data || response.data || [])
    } catch (error) {
      console.error('Error al cargar cursos:', error)
      setCourses([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Cargando cursos...</div>
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Catálogo de Cursos</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course._id} className="h-full">
            <h5 className="text-2xl font-bold tracking-tight text-gray-900">
              {course.name}
            </h5>
            <p className="font-normal text-gray-700 line-clamp-3">
              {course.description}
            </p>
            <div className="flex items-center justify-between">
              <Badge color={course.status === 'active' ? 'success' : 'gray'}>
                {course.status}
              </Badge>
              <Button href={`/courses/${course._id}`} as={Link} size="sm">
                Ver Detalles
              </Button>
            </div>
            {course.instructor && (
              <p className="text-sm text-gray-500 mt-2">
                Instructor: {course.instructor}
              </p>
            )}
          </Card>
        ))}
      </div>
      {courses.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No hay cursos disponibles en este momento
        </div>
      )}
    </div>
  )
}

export default Courses
