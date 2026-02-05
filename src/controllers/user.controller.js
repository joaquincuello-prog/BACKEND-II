import User from '../models/user.model.js';
import Cart from '../models/cart.model.js';

// Crear un nuevo usuario (Registro)
export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;

    // Validar que todos los campos estén presentes
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Todos los campos son obligatorios'
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'El email ya está registrado'
      });
    }

    // Crear un carrito vacío para el usuario
    const newCart = await Cart.create({ products: [] });

    // Crear el nuevo usuario (la contraseña se encripta automáticamente en el modelo)
    const newUser = await User.create({
      first_name,
      last_name,
      email,
      age,
      password,
      cart: newCart._id,
      role: role || 'user'
    });

    // Poblar el carrito en la respuesta
    await newUser.populate('cart');

    res.status(201).json({
      status: 'success',
      message: 'Usuario creado exitosamente',
      data: newUser
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al crear el usuario',
      error: error.message
    });
  }
};

// Obtener todos los usuarios (solo admin)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate('cart');
    
    res.status(200).json({
      status: 'success',
      results: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener los usuarios',
      error: error.message
    });
  }
};

// Obtener un usuario por ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('cart');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener el usuario',
      error: error.message
    });
  }
};

// Actualizar un usuario
export const updateUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, role } = req.body;

    // No permitir actualizar la contraseña desde este endpoint
    const updateData = {};
    if (first_name) updateData.first_name = first_name;
    if (last_name) updateData.last_name = last_name;
    if (email) updateData.email = email;
    if (age) updateData.age = age;
    if (role) updateData.role = role;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('cart');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Usuario actualizado exitosamente',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar el usuario',
      error: error.message
    });
  }
};

// Eliminar un usuario
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }

    // Eliminar también el carrito del usuario
    if (user.cart) {
      await Cart.findByIdAndDelete(user.cart);
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar el usuario',
      error: error.message
    });
  }
};