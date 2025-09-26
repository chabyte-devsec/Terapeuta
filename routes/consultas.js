import express from 'express';
import { 
  listarConsultas, 
  mostrarFormularioCrear, 
  crearConsulta,
  mostrarFormularioEditar,
  editarConsulta,
  eliminarConsulta
} from '../controllers/consultaController.js';

const router = express.Router();

// Listar todas las consultas
router.get('/', listarConsultas);

// Crear nueva consulta
router.get('/crear', mostrarFormularioCrear);
router.post('/crear', crearConsulta);

// Editar consulta
router.get('/editar/:id', mostrarFormularioEditar);
router.post('/editar/:id', editarConsulta);

// Eliminar consulta
router.post('/eliminar/:id', eliminarConsulta);

export default router;
