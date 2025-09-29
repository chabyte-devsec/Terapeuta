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

// ---------------------------------------------------------------------
// 1. RUTAS ESTÁTICAS (DEBEN IR PRIMERO)
// ---------------------------------------------------------------------

// GET /pacientes/
router.get('/', listarPacientes);

// GET /pacientes/crear - Muestra el formulario (Coincide con tu dashboard)
router.get('/crear', mostrarFormularioCrear);

// POST /pacientes/crear - Procesa los datos del formulario 
router.post('/crear', crearPaciente);

// GET /pacientes/:id/edit - Muestra el formulario de edición
router.get('/:id/edit', mostrarFormularioEditar);

// POST /pacientes/:id/edit - Procesa la edición
router.post('/:id/edit', actualizarPaciente);

// POST /pacientes/:id/delete - Elimina un paciente
router.post('/:id/delete', eliminarPaciente);


// ---------------------------------------------------------------------
// 2. RUTA DINÁMICA (DEBE IR AL FINAL)
// ---------------------------------------------------------------------

// GET /pacientes/:id - Muestra el detalle del paciente (Esta ruta ya no capturará a '/crear')
router.get('/:id', verPaciente);

export default router;