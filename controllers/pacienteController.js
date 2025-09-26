// controllers/pacienteController.js
import Paciente from '../models/Paciente.js';
import Consulta from '../models/Consulta.js';

// Listar pacientes
export const listarPacientes = async (req, res) => {
  try {
    const pacientes = await Paciente.findAll();

    // Formateamos fecha_nacimiento para que ya llegue lista a la vista
    const pacientesFormateados = pacientes.map(p => ({
      ...p.dataValues,
      fecha_nacimiento: p.fecha_nacimiento
        ? new Date(p.fecha_nacimiento).toISOString().split('T')[0]
        : ''
    }));

    res.render('pacientes/index', {
      pacientes: pacientesFormateados,
      title: 'Lista de Pacientes'
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al obtener pacientes');
  }
};

// Mostrar formulario para crear
export const mostrarFormularioCrear = (req, res) => {
  res.render('pacientes/create', { title: 'Agregar Paciente' });
};

// Crear paciente
export const crearPaciente = async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, telefono, correo } = req.body;
    await Paciente.create({ nombre, apellido, fecha_nacimiento, telefono, correo: correo || null });
    res.redirect('/pacientes');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al crear paciente');
  }
};

// Mostrar formulario para editar
export const mostrarFormularioEditar = async (req, res) => {
  try {
    const paciente = await Paciente.findByPk(req.params.id);
    if (!paciente) return res.status(404).send('Paciente no encontrado');

    // Preparamos la fecha para que se muestre bien en el input[type="date"]
    const pacienteData = {
      ...paciente.dataValues,
      fecha_nacimiento: paciente.fecha_nacimiento
        ? new Date(paciente.fecha_nacimiento).toISOString().split('T')[0]
        : ''
    };

    res.render('pacientes/edit', { paciente: pacienteData, title: 'Editar Paciente' });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al mostrar formulario de edición');
  }
};

// Actualizar paciente
export const actualizarPaciente = async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, telefono, correo } = req.body;
    await Paciente.update(
      { nombre, apellido, fecha_nacimiento, telefono, correo: correo || null },
      { where: { id: req.params.id } }
    );
    res.redirect('/pacientes');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al actualizar paciente');
  }
};

// Eliminar paciente
export const eliminarPaciente = async (req, res) => {
  try {
    await Paciente.destroy({ where: { id: req.params.id } });
    res.redirect('/pacientes');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al eliminar paciente');
  }
};


// Mostrar detalles de un paciente con sus consultas
export const verPaciente = async (req, res) => {
  try {
    const paciente = await Paciente.findByPk(req.params.id, {
      include: {
        model: Consulta,
        order: [['fecha', 'DESC']]
      }
    });

    if (!paciente) return res.status(404).send('Paciente no encontrado');

    // Si quieres formatear la fecha de nacimiento
    const pacienteData = {
      ...paciente.dataValues,
      fecha_nacimiento: paciente.fecha_nacimiento
        ? new Date(paciente.fecha_nacimiento).toISOString().split('T')[0]
        : ''
    };

    res.render('pacientes/show', {
      paciente: pacienteData,
      consultas: paciente.Consulta || [],
      title: `Historial de ${paciente.nombre} ${paciente.apellido}`
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al mostrar paciente');
  }
};