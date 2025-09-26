import Consulta from '../models/Consulta.js';
import Paciente from '../models/Paciente.js';


// Listar todas las consultas (con paciente asociado)
export const listarConsultas = async (req, res) => {
  try {
    const consultas = await Consulta.findAll({
      include: Paciente,
      order: [['fecha', 'DESC']]
    });
    res.render('consultas/index', { title: 'Consultas', consultas });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al listar consultas');
  }
};

// Mostrar formulario para crear consulta
export const mostrarFormularioCrear = async (req, res) => {
  try {
    const pacientes = await Paciente.findAll();
    res.render('consultas/create', { title: 'Nueva Consulta', pacientes });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al cargar formulario');
  }
};

// Crear consulta
export const crearConsulta = async (req, res) => {
  try {
    const { pacienteId, fecha, motivo, notas } = req.body;
    await Consulta.create({ pacienteId, fecha, motivo, notas });
    res.redirect('/consultas');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al crear consulta');
  }
};

// Mostrar formulario para editar consulta
export const mostrarFormularioEditar = async (req, res) => {
  try {
    const consulta = await Consulta.findByPk(req.params.id, { include: Paciente });
    const pacientes = await Paciente.findAll();
    if (!consulta) return res.status(404).send('Consulta no encontrada');
    res.render('consultas/edit', { title: 'Editar Consulta', consulta, pacientes });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al cargar formulario');
  }
};

// Editar consulta
export const editarConsulta = async (req, res) => {
  try {
    const { pacienteId, fecha, motivo, notas } = req.body;
    await Consulta.update(
      { pacienteId, fecha, motivo, notas },
      { where: { id: req.params.id } }
    );
    res.redirect('/consultas');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al editar consulta');
  }
};

// Eliminar consulta
export const eliminarConsulta = async (req, res) => {
  try {
    await Consulta.destroy({ where: { id: req.params.id } });
    res.redirect('/consultas');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al eliminar consulta');
  }
};
