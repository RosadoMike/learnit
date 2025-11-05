import { Button, Card } from 'flowbite-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <div className="text-center py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg mb-12">
        <div className="text-8xl mb-6">🎓</div>
        <h1 className="text-5xl font-bold mb-4">Bienvenido a LearnIT</h1>
        <p className="text-xl mb-8">Plataforma de cursos online donde puedes aprender a tu ritmo</p>
        <div className="flex gap-4 justify-center">
          <Button href="/courses" as={Link} size="xl" color="light">
            Explorar Cursos
          </Button>
          <Button href="/register" as={Link} size="xl" outline color="light">
            Registrarse Gratis
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">📚 Cursos Variados</h3>
          <p className="text-gray-600">
            Accede a una amplia variedad de cursos en diferentes áreas del conocimiento
          </p>
        </Card>
        <Card>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">⏱️ A Tu Ritmo</h3>
          <p className="text-gray-600">
            Aprende cuando quieras, desde donde quieras y al ritmo que mejor te convenga
          </p>
        </Card>
        <Card>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">📊 Seguimiento</h3>
          <p className="text-gray-600">
            Monitorea tu progreso y completa tus objetivos de aprendizaje
          </p>
        </Card>
      </div>
    </div>
  )
}

export default Home
