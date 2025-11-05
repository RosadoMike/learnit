# Ejemplos de Uso con Postman - LearnIT

## Importar Colección

Puedes usar estos ejemplos para crear una colección en Postman.

## Users Service

### 1. Crear Usuario
```
POST http://localhost:3001/api/users
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "role": "student"
}
```

### 2. Obtener Todos los Usuarios
```
GET http://localhost:3001/api/users
```

### 3. Obtener Usuario por ID
```
GET http://localhost:3001/api/users/{userId}
```

### 4. Login
```
POST http://localhost:3001/api/users/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

### 5. Actualizar Usuario
```
PUT http://localhost:3001/api/users/{userId}
Content-Type: application/json

{
  "name": "Juan Pérez Actualizado"
}
```

## Courses Service

### 1. Crear Curso
```
POST http://localhost:3002/api/courses
Content-Type: application/json

{
  "name": "Introducción a Node.js",
  "description": "Aprende Node.js desde cero",
  "instructor": "Prof. García",
  "status": "active",
  "duration": 40,
  "price": 99.99
}
```

### 2. Obtener Todos los Cursos
```
GET http://localhost:3002/api/courses
```

### 3. Obtener Curso por ID
```
GET http://localhost:3002/api/courses/{courseId}
```

## Enrollments Service

### 1. Crear Inscripción
```
POST http://localhost:3003/api/enrollments
Content-Type: application/json

{
  "userId": "{userId}",
  "courseId": "{courseId}",
  "status": "enrolled"
}
```

### 2. Obtener Inscripciones por Usuario
```
GET http://localhost:3003/api/enrollments/user/{userId}
```

### 3. Obtener Inscripciones por Curso
```
GET http://localhost:3003/api/enrollments/course/{courseId}
```

### 4. Actualizar Progreso
```
PUT http://localhost:3003/api/enrollments/{enrollmentId}
Content-Type: application/json

{
  "progress": 50,
  "status": "in-progress"
}
```

## Health Checks

### Verificar que los servicios estén corriendo:
```
GET http://localhost:3001/health
GET http://localhost:3002/health
GET http://localhost:3003/health
```

## Flujo Completo de Prueba

1. Crear un usuario (Users Service)
2. Crear un curso (Courses Service)
3. Hacer login (Users Service) - Guarda el userId del paso 1 y el courseId del paso 2
4. Crear una inscripción (Enrollments Service) usando el userId y courseId
5. Consultar inscripciones del usuario (Enrollments Service)

