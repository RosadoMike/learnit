# Guía de Instalación - LearnIT

## Prerrequisitos

- Node.js v18 o superior
- MongoDB (local o Atlas)
- npm o yarn
- Git

## Paso 1: Clonar el Repositorio

```bash
git clone <repository-url>
cd examen_diego
```

## Paso 2: Instalar Dependencias de Microservicios

### Users Service
```bash
cd microservices/users-service
npm install
```

### Courses Service
```bash
cd ../courses-service
npm install
```

### Enrollments Service
```bash
cd ../enrollments-service
npm install
```

## Paso 3: Configurar Variables de Entorno

### Users Service
Crea un archivo `.env` en `microservices/users-service/`:
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/learnit_users
JWT_SECRET=tu-secret-key-muy-seguro
NODE_ENV=development
```

### Courses Service
Crea un archivo `.env` en `microservices/courses-service/`:
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/learnit_courses
NODE_ENV=development
```

### Enrollments Service
Crea un archivo `.env` en `microservices/enrollments-service/`:
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/learnit_enrollments
USERS_SERVICE_URL=http://localhost:3001
COURSES_SERVICE_URL=http://localhost:3002
NODE_ENV=development
```

## Paso 4: Instalar Dependencias del Frontend

```bash
cd frontend
npm install
```

## Paso 5: Iniciar MongoDB

Si usas MongoDB local:
```bash
mongod
```

O asegúrate de que MongoDB esté corriendo en tu sistema.

## Paso 6: Iniciar los Microservicios

Abre 3 terminales separadas:

### Terminal 1 - Users Service
```bash
cd microservices/users-service
npm start
```

### Terminal 2 - Courses Service
```bash
cd microservices/courses-service
npm start
```

### Terminal 3 - Enrollments Service
```bash
cd microservices/enrollments-service
npm start
```

## Paso 7: Iniciar el Frontend

En una nueva terminal:
```bash
cd frontend
npm run dev
```

## Verificación

1. Users Service: http://localhost:3001/health
2. Courses Service: http://localhost:3002/health
3. Enrollments Service: http://localhost:3003/health
4. Frontend: http://localhost:5173

## Problemas Comunes

### Puerto en uso
Si un puerto está ocupado, cambia el PORT en el archivo .env correspondiente.

### Error de conexión a MongoDB
Verifica que MongoDB esté corriendo y que la URI en .env sea correcta.

### CORS errors
Asegúrate de que todos los servicios tengan CORS habilitado (ya está configurado en el código).

