import passport from 'passport';

// Middleware para verificar que el usuario esté autenticado
export const isAuthenticated = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return res.status(500).json({ 
        status: 'error', 
        message: 'Error en la autenticación' 
      });
    }
    
    if (!user) {
      return res.status(401).json({ 
        status: 'error', 
        message: 'No autorizado. Token inválido o expirado.' 
      });
    }
    
    req.user = user;
    next();
  })(req, res, next);
};

// Middleware para verificar roles específicos
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'No autorizado'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'No tienes permisos para realizar esta acción'
      });
    }

    next();
  };
};

// Middleware específico para la estrategia "current"
export const currentAuth = (req, res, next) => {
  passport.authenticate('current', { session: false }, (err, user, info) => {
    if (err) {
      return res.status(500).json({ 
        status: 'error', 
        message: 'Error al validar el token',
        error: err.message 
      });
    }
    
    if (!user) {
      return res.status(401).json({ 
        status: 'error', 
        message: info?.message || 'Token inválido o inexistente' 
      });
    }
    
    req.user = user;
    next();
  })(req, res, next);
};