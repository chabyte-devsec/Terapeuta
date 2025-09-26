import express from 'express';

import {
  listarPacientes,
  mostrarFormularioCrear,
  crearPaciente,
  mostrarFormularioEditar,
  actualizarPaciente,
  eliminarPaciente,
  verPaciente
} from '../controllers/pacienteController.js';

const router = express.Router();

router.get('/', listarPacientes);
router.get('/create', mostrarFormularioCrear);
router.post('/create', crearPaciente);
router.get('/:id/edit', mostrarFormularioEditar);
router.post('/:id/edit', actualizarPaciente);
router.post('/:id/delete', eliminarPaciente);

// 👇 nueva ruta
router.get('/:id', verPaciente);

export default router;
