import express from 'express';
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js';
import { isAuthenticated, authorizeRoles } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas públicas
router.post('/', createUser); // Registro de usuario

// Rutas protegidas (requieren autenticación)
router.get('/', isAuthenticated, authorizeRoles('admin'), getAllUsers); // Solo admin puede ver todos los usuarios
router.get('/:id', isAuthenticated, getUserById); // Usuario puede ver su propio perfil
router.put('/:id', isAuthenticated, updateUser); // Usuario puede actualizar su perfil
router.delete('/:id', isAuthenticated, authorizeRoles('admin'), deleteUser); // Solo admin puede eliminar usuarios

export default router;