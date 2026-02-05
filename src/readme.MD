# 🛒 Ecommerce Backend - Sistema de Autenticación JWT

Proyecto de backend para un ecommerce con sistema completo de autenticación y autorización usando JWT y Passport.

## 📋 Características

- ✅ CRUD completo de usuarios
- ✅ Sistema de autenticación con JWT
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Estrategias de Passport (jwt y current)
- ✅ Sistema de roles (user y admin)
- ✅ Rutas protegidas con middlewares
- ✅ Endpoint `/api/sessions/current` para validar usuario logueado
- ✅ Gestión de carritos de compra vinculados a usuarios

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - JSON Web Tokens para autenticación
- **Passport** - Middleware de autenticación
- **bcrypt** - Encriptación de contraseñas

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd ecommerce-backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Edita el archivo `.env` con tus configuraciones:

```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=tu_clave_secreta_super_segura_cambiala_en_produccion
JWT_EXPIRATION=24h
COOKIE_SECRET=tu_secret_para_cookies
```

### 4. Asegúrate de tener MongoDB corriendo

```bash
# Si tienes MongoDB instalado localmente
mongod
```

### 5. Iniciar el servidor

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará corriendo en `http://localhost:8080`

## 📚 Estructura del Proyecto

```
ecommerce-backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Configuración de MongoDB
│   │   └── passport.js          # Configuración de Passport (estrategias jwt y current)
│   ├── controllers/
│   │   ├── user.controller.js   # Controladores CRUD de usuarios
│   │   └── session.controller.js # Controladores de sesión (login, logout, current)
│   ├── middlewares/
│   │   └── auth.middleware.js   # Middlewares de autenticación y autorización
│   ├── models/
│   │   ├── user.model.js        # Modelo de Usuario con encriptación bcrypt
│   │   └── cart.model.js        # Modelo de Carrito
│   ├── routes/
│   │   ├── user.routes.js       # Rutas de usuarios
│   │   └── session.routes.js    # Rutas de sesión
│   ├── utils/
│   │   └── jwt.js               # Utilidades para JWT
│   └── app.js                   # Archivo principal
├── .env                         # Variables de entorno
├── .gitignore                   # Archivos ignorados por git
├── package.json                 # Dependencias del proyecto
└── README.md                    # Documentación
```

## 🔌 Endpoints de la API

### 🔐 Sesiones (`/api/sessions`)

#### Login
```http
POST /api/sessions/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "contraseña123"
}
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": {
      "_id": "...",
      "first_name": "Juan",
      "last_name": "Pérez",
      "email": "usuario@example.com",
      "age": 25,
      "role": "user",
      "cart": {...}
    }
  }
}
```

#### Current (Obtener usuario logueado)
```http
GET /api/sessions/current
Authorization: Bearer <token>
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "message": "Usuario validado exitosamente",
  "data": {
    "user": {
      "id": "...",
      "first_name": "Juan",
      "last_name": "Pérez",
      "email": "usuario@example.com",
      "age": 25,
      "role": "user",
      "cart": {...}
    }
  }
}
```

#### Logout
```http
POST /api/sessions/logout
```

### 👤 Usuarios (`/api/users`)

#### Crear usuario (Registro)
```http
POST /api/users
Content-Type: application/json

{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@example.com",
  "age": 25,
  "password": "contraseña123",
  "role": "user"
}
```

#### Obtener todos los usuarios (solo admin)
```http
GET /api/users
Authorization: Bearer <token>
```

#### Obtener usuario por ID
```http
GET /api/users/:id
Authorization: Bearer <token>
```

#### Actualizar usuario
```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "first_name": "Juan Carlos",
  "age": 26
}
```

#### Eliminar usuario (solo admin)
```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

## 🔑 Sistema de Autenticación

### Estrategias de Passport

El proyecto implementa dos estrategias de Passport como requiere la consigna:

1. **Estrategia "jwt"**: Para autenticación general en rutas protegidas
2. **Estrategia "current"**: Específicamente para el endpoint `/api/sessions/current`

### Encriptación de Contraseñas

Las contraseñas se encriptan automáticamente usando `bcrypt.hashSync` antes de guardarse en la base de datos, cumpliendo con el requisito de la consigna.

### JWT Token

El token JWT se puede enviar de dos formas:
1. **Cookie**: Automáticamente cuando haces login
2. **Header Authorization**: `Authorization: Bearer <token>`

## 🧪 Pruebas con Postman/Thunder Client

### 1. Registrar un usuario
```
POST http://localhost:8080/api/users
Body (JSON):
{
  "first_name": "Test",
  "last_name": "User",
  "email": "test@test.com",
  "age": 25,
  "password": "123456"
}
```

### 2. Login
```
POST http://localhost:8080/api/sessions/login
Body (JSON):
{
  "email": "test@test.com",
  "password": "123456"
}
```

Copia el `token` de la respuesta.

### 3. Obtener usuario actual
```
GET http://localhost:8080/api/sessions/current
Headers:
Authorization: Bearer <token-copiado>
```

## 📝 Notas Importantes

- Las contraseñas se encriptan con `bcrypt.hashSync` cumpliendo la consigna
- El modelo User incluye todos los campos requeridos
- El endpoint `/api/sessions/current` usa la estrategia "current" de Passport
- Se implementa validación de tokens JWT
- Sistema de roles funcional (user y admin)
- Cada usuario tiene un carrito asociado automáticamente

## 👨‍💻 Autor

Tu nombre - Coderhouse Backend

## 📄 Licencia

ISC