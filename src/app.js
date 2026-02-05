import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import passport from 'passport';

import connectDB from './config/database.js';

// Importar rutas
import userRoutes from './routes/user.routes.js';
import sessionRoutes from './routes/session.routes.js';

// Configurar variables de entorno
dotenv.config();

// Crear la aplicación de Express
const app = express();

// Conectar a la base de datos
connectDB();

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Inicializar Passport
app.use(passport.initialize());

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: 'API de Ecommerce - Sistema de Autenticación',
    endpoints: {
      users: '/api/users',
      sessions: '/api/sessions'
    }
  });
});

// Rutas de la API
app.use('/api/users', userRoutes);
app.use('/api/sessions', sessionRoutes);

// Manejo de rutas no encontradas (CORRECTO, sin '*')
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada'
  });
});

// Manejo global de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Iniciar el servidor
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});

export default app;
