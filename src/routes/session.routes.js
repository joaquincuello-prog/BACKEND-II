import express from 'express';
import {
  login,
  logout,
  getCurrentUser
} from '../controllers/session.controller.js';
import { currentAuth } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas de sesión
router.post('/login', login); // Login de usuario
router.post('/logout', logout); // Logout de usuario

// Ruta /current - Valida el usuario logueado y devuelve sus datos asociados al JWT
// Usa la estrategia "current" de Passport como pide la consigna
router.get('/current', currentAuth, getCurrentUser);

export default router;