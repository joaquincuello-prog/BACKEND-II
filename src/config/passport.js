import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import dotenv from 'dotenv';
import User from '../models/user.model.js';

dotenv.config();

// Configuración para extraer el JWT de las cookies o del header Authorization
const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) {
    token = req.cookies['token'];
  }
  // Si no está en cookies, intentar extraer del header Authorization
  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }
  return token;
};

const jwtOptions = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: process.env.JWT_SECRET
};

// Estrategia JWT para autenticación
passport.use('jwt', new JwtStrategy(jwtOptions, async (jwt_payload, done) => {
  try {
    const user = await User.findById(jwt_payload.id).populate('cart');
    
    if (user) {
      return done(null, user);
    } else {
      return done(null, false);
    }
  } catch (error) {
    return done(error, false);
  }
}));

// Estrategia "current" para el endpoint /api/sessions/current
// Esta es la misma estrategia JWT pero con un nombre diferente como pide la consigna
passport.use('current', new JwtStrategy(jwtOptions, async (jwt_payload, done) => {
  try {
    const user = await User.findById(jwt_payload.id).populate('cart');
    
    if (user) {
      return done(null, user);
    } else {
      return done(null, false, { message: 'Usuario no encontrado' });
    }
  } catch (error) {
    return done(error, false, { message: 'Error al validar el token' });
  }
}));

export default passport;
