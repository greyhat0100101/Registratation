import { Router } from 'express';
import { registrarEmpleado } from '../controllers/empleado.controller.js';
import upload from '../middleware/upload.js';

const router = Router();
router.post('/', upload.single('photo'), registrarEmpleado);
export default router;
