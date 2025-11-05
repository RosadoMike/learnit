# 🚀 Guía para Ejecutar el Programa LearnIT

Esta guía te explica paso a paso cómo correr toda la aplicación LearnIT.

## 📋 Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

- ✅ **Node.js** (versión 18 o superior)
- ✅ **MongoDB** (local o Atlas)
- ✅ **npm** (viene con Node.js)

## 🗄️ Paso 1: Iniciar MongoDB

Primero necesitas tener MongoDB corriendo. Tienes dos opciones:

### Opción A: MongoDB Local
Si tienes MongoDB instalado localmente, abre una terminal y ejecuta:
```bash
mongod
```

### Opción B: MongoDB Atlas (Cloud)
Si usas MongoDB Atlas, actualiza la `MONGODB_URI` en los archivos `.env` de cada microservicio con tu cadena de conexión de Atlas.

## 🔧 Paso 2: Verificar Instalación de Dependencias

Asegúrate de que todas las dependencias estén instaladas. Si no lo están, ejecuta:

```bash
# En la raíz del proyecto
cd microservices/users-service
npm install

cd ../courses-service
npm install

cd ../enrollments-service
npm install

cd ../../frontend
npm install
```

## 🌐 Paso 3: Iniciar los Microservicios

Necesitas abrir **4 terminales diferentes** (una para cada servicio):

### Terminal 1: Users Service (Puerto 3001)
```bash
cd microservices/users-service
npm start
```
Deberías ver: `🚀 Users Service corriendo en http://localhost:3001`

### Terminal 2: Courses Service (Puerto 3002)
```bash
cd microservices/courses-service
npm start
```
Deberías ver: `🚀 Courses Service corriendo en http://localhost:3002`

### Terminal 3: Enrollments Service (Puerto 3003)
```bash
cd microservices/enrollments-service
npm start
```
Deberías ver: `🚀 Enrollments Service corriendo en http://localhost:3003`

### Terminal 4: Frontend (Puerto 5173)
```bash
cd frontend
npm run dev
```
Deberías ver algo como: `Local: http://localhost:5173`

## ✅ Paso 4: Verificar que Todo Esté Funcionando

Abre tu navegador y verifica que los servicios estén corriendo:

1. **Users Service**: http://localhost:3001/health
2. **Courses Service**: http://localhost:3002/health
3. **Enrollments Service**: http://localhost:3003/health
4. **Frontend**: http://localhost:5173

Cada endpoint `/health` debería mostrar un JSON con `{ "status": "OK", "service": "..." }`

## 🎯 Resumen de Puertos

- **Users Service**: Puerto 3001
- **Courses Service**: Puerto 3002
- **Enrollments Service**: Puerto 3003
- **Frontend**: Puerto 5173 (Vite)
- **MongoDB**: Puerto 27017 (por defecto)

## 🔍 Solución de Problemas Comunes

### ❌ Error: "Puerto ya en uso"
Si un puerto está ocupado, edita el archivo `.env` del servicio correspondiente y cambia el `PORT`.

### ❌ Error: "No se puede conectar a MongoDB"
- Verifica que MongoDB esté corriendo (`mongod` o servicio de Windows)
- Revisa que la `MONGODB_URI` en el archivo `.env` sea correcta
- Si usas MongoDB Atlas, asegúrate de que la IP esté en la whitelist

### ❌ Error: "Cannot find module"
Ejecuta `npm install` en la carpeta del servicio que da error.

### ❌ Error de CORS en el navegador
Todos los servicios ya tienen CORS configurado. Si persiste, verifica que todos los servicios estén corriendo.

## 📝 Notas Importantes

- Los microservicios deben iniciarse **antes** que el frontend
- Cada servicio necesita su propia terminal
- Los archivos `.env` ya están creados con la configuración básica
- Si cambias los puertos de los servicios, actualiza también `frontend/src/services/api.js`

## 🎉 ¡Listo!

Una vez que todos los servicios estén corriendo, puedes acceder a la aplicación en:
**http://localhost:5173**

¡Disfruta usando LearnIT! 🚀

