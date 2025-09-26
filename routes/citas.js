// routes/citas.js
import { Router } from 'express';
import { listarCitas, mostrarFormularioCrear, crearCita, eliminarCita, mostrarCalendario } from '../controllers/citaController.js';

const router = Router();

router.get('/', listarCitas);
router.get('/create', mostrarFormularioCrear);
router.post('/create', crearCita);
router.post('/delete/:id', eliminarCita);

// Ruta del calendario
router.get('/calendar', mostrarCalendario);

export default router;
