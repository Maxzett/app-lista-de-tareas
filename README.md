# App Lista de Tareas

Aplicación web fullstack para la gestión de tareas. Permite crear, visualizar, actualizar y eliminar tareas, además de marcar tareas como completadas.

El proyecto está desarrollado utilizando **Node.js + Express** para el backend y **React (Vite)** para el frontend.

---

# Tecnologías utilizadas

Frontend:

* React
* Vite
* JavaScript
* CSS

Backend:

* Node.js
* Express
* Cors

Control de versiones:

* Git
* GitHub

---

# Funcionalidades

La aplicación permite:

* Crear nuevas tareas
* Visualizar tareas existentes
* Marcar tareas como completadas
* Separar tareas pendientes y completadas
* Eliminar tareas

Las tareas se almacenan temporalmente en memoria mediante un array en el servidor.

---

# Estructura del proyecto

```
app-lista-de-tareas
│
├── backend
│   ├── server.js
│   ├── package.json
│
├── frontend
│   ├── src
│   ├── index.html
│   ├── package.json
│
└── README.md
```

---

# Instalación y ejecución del proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/Maxzett/app-lista-de-tareas.git
```

Ingresar a la carpeta del proyecto:

```bash
cd app-lista-de-tareas
```

---

# Ejecutar el Backend

1. Ir a la carpeta backend

```bash
cd backend
```

2. Instalar dependencias

```bash
npm install
```

3. Iniciar el servidor

```bash
node server.js
```

El backend se ejecutará en:

```
http://localhost:3000
```

---

# Ejecutar el Frontend

Abrir una nueva terminal.

1. Ir a la carpeta frontend

```bash
cd frontend
```

2. Instalar dependencias

```bash
npm install
```

3. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

# API Endpoints

La API expone los siguientes endpoints:

**Obtener todas las tareas**

```
GET /api/tasks
```

**Crear una tarea**

```
POST /api/tasks
```

**Actualizar una tarea**

```
PUT /api/tasks/:id
```

**Eliminar una tarea**

```
DELETE /api/tasks/:id
```

---

# Modelo de datos

Las tareas utilizan la siguiente estructura:

```
interface Task {
 id: string
 title: string
 description: string
 completed: boolean
 createdAt: Date
}
```

---

# Notas

Las tareas se almacenan en memoria utilizando un array en el servidor, por lo que los datos se reinician al reiniciar el backend.
