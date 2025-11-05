# Arquitectura de Microservicios - LearnIT

## Descripción General

LearnIT está construido siguiendo una arquitectura de microservicios donde cada servicio es independiente y se comunica mediante REST API.

## Componentes Principales

### 1. Users Service
- **Puerto**: 3001
- **Base de Datos**: MongoDB (colección `users`)
- **Responsabilidades**:
  - Gestión de usuarios
  - Autenticación y autorización
  - Registro y login

### 2. Courses Service
- **Puerto**: 3002
- **Base de Datos**: MongoDB (colección `courses`)
- **Responsabilidades**:
  - Catálogo de cursos
  - CRUD de cursos
  - Información de cursos

### 3. Enrollments Service
- **Puerto**: 3003
- **Base de Datos**: MongoDB (colección `enrollments`)
- **Responsabilidades**:
  - Gestión de inscripciones
  - Progreso de estudiantes
  - Comunicación con otros servicios

### 4. Frontend
- **Puerto**: 5173
- **Tecnologías**: React, Vite, Tailwind CSS, Flowbite
- **Responsabilidades**:
  - Interfaz de usuario
  - Consumo de APIs de microservicios
  - Experiencia de usuario

## Patrón Repository

Cada microservicio implementa el patrón Repository para aislar la lógica de acceso a datos:

```
Controller → Repository → Database
```

### Beneficios:
- **Separación de responsabilidades**: La lógica de negocio no depende directamente de MongoDB
- **Testabilidad**: Fácil de mockear en tests
- **Mantenibilidad**: Cambios en la base de datos no afectan los controladores
- **Reutilización**: Lógica de acceso a datos centralizada

## Comunicación Entre Servicios

Los microservicios se comunican mediante HTTP REST:

1. **Enrollments Service** consulta a **Users Service** para validar usuarios
2. **Enrollments Service** consulta a **Courses Service** para validar cursos
3. El Frontend consume todos los servicios independientemente

## Flujo de Datos

### Inscripción a un Curso:
1. Usuario selecciona un curso en el Frontend
2. Frontend envía POST a Enrollments Service
3. Enrollments Service valida:
   - Usuario existe (consulta Users Service)
   - Curso existe (consulta Courses Service)
   - Usuario no está ya inscrito
4. Se crea la inscripción en la base de datos
5. Se devuelve la respuesta al Frontend

## Base de Datos

Cada servicio tiene su propia base de datos MongoDB:
- `learnit_users` - Base de datos del servicio de usuarios
- `learnit_courses` - Base de datos del servicio de cursos
- `learnit_enrollments` - Base de datos del servicio de inscripciones

## Despliegue

Cada microservicio puede desplegarse de forma independiente:
- Escalado individual
- Actualizaciones sin afectar otros servicios
- Uso de diferentes tecnologías si es necesario

