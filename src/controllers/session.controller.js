import User from '../models/user.model.js';
import { generateToken } from '../utils/jwt.js';

// Login de usuario con JWT
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar que email y password estén presentes
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email y contraseña son obligatorios'
      });
    }

    // Buscar el usuario por email (aquí sí necesitamos la contraseña para comparar)
    const user = await User.findOne({ email }).select('+password').populate('cart');

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    // Verificar la contraseña
    const isPasswordValid = user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    // Generar el token JWT
    const token = generateToken(user);

    // Guardar el token en una cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    });

    // Eliminar la contraseña de la respuesta
    user.password = undefined;

    res.status(200).json({
      status: 'success',
      message: 'Login exitoso',
      token,
      data: {
        user
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al iniciar sesión',
      error: error.message
    });
  }
};

// Logout de usuario
export const logout = (req, res) => {
  try {
    // Limpiar la cookie del token
    res.clearCookie('token');

    res.status(200).json({
      status: 'success',
      message: 'Logout exitoso'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al cerrar sesión',
      error: error.message
    });
  }
};

// Obtener el usuario actual basado en el JWT (ruta /current)
export const getCurrentUser = async (req, res) => {
  try {
    // El usuario ya viene del middleware de autenticación
    const user = await User.findById(req.user._id).populate('cart');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Usuario validado exitosamente',
      data: {
        user: {
          id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
          age: user.age,
          role: user.role,
          cart: user.cart,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener el usuario actual',
      error: error.message
    });
  }
};