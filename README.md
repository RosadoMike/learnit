# LearnIT - Plataforma de Cursos Online

Plataforma de microservicios para gestión de cursos online desarrollada con Node.js, MongoDB, React, Vite, Flowbite y Tailwind CSS.

## 📋 Descripción

LearnIT es una plataforma donde los usuarios pueden registrarse, inscribirse en cursos y hacer seguimiento de su progreso. La aplicación está dividida en microservicios independientes que se comunican mediante REST API.

## 🏗️ Arquitectura

La aplicación está dividida en los siguientes microservicios:

- **Users Service**: Gestión de usuarios y autenticación
- **Courses Service**: Catálogo y administración de cursos
- **Enrollments Service**: Inscripciones de estudiantes y seguimiento de progreso

## 📁 Estructura del Proyecto

```
examen_diego/
├── microservices/
│   ├── users-service/
│   ├── courses-service/
│   └── enrollments-service/
├── frontend/
├── docs/
└── README.md
```

## 🚀 Tecnologías

### Backend
- Node.js + Express
- MongoDB
- Patrón Repository

### Frontend
- React + Vite
- Tailwind CSS
- Flowbite

## 📦 Instalación

### Prerrequisitos
- Node.js (v18 o superior)
- MongoDB (local o Atlas)
- npm o yarn

### Instalación de Microservicios

```bash
# Users Service
cd microservices/users-service
npm install

# Courses Service
cd ../courses-service
npm install

# Enrollments Service
cd ../enrollments-service
npm install
```

### Instalación del Frontend

```bash
cd frontend
npm install
```

## 🏃 Ejecución

### Iniciar MongoDB
```bash
# Si usas MongoDB local
mongod
```

### Iniciar Microservicios

En terminales separadas:

```bash
# Terminal 1 - Users Service (puerto 3001)
cd microservices/users-service
npm start

# Terminal 2 - Courses Service (puerto 3002)
cd microservices/courses-service
npm start

# Terminal 3 - Enrollments Service (puerto 3003)
cd microservices/enrollments-service
npm start
```

### Iniciar Frontend

```bash
cd frontend
npm run dev
```

## 📚 Documentación

Ver la carpeta `docs/` para:
- Diagramas UML
- Diagramas de despliegue
- Documentación técnica detallada

## 🧪 Testing

Usar Postman o similar para probar los endpoints REST de cada microservicio.

## 📝 Licencia

Este proyecto es parte de una actividad académica.

