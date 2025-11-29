import express from 'express';
import controller from '../controllers/UsuarioController.js';

const router = express.Router();

// Rutas de Autenticación
router.post('/registrar', controller.registrar);
router.post('/login', controller.login);

// Rutas CRUD
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.post('/', controller.create);
router.put('/', controller.update);
router.delete('/:id', controller.remove);

// Ruta de cambio de contraseña
router.put('/:id/password', controller.changePassword);

export default router;