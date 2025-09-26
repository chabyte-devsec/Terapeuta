// controllers/citaController.js
import Cita from '../models/Cita.js';
import Paciente from '../models/Paciente.js';

// Listar todas las citas
export const listarCitas = async (req, res) => {
  try {
    const citas = await Cita.findAll({
      include: [
        {
          model: Paciente,
          as: 'paciente'
        }
      ],
      order: [['fecha', 'ASC']]
    });

    res.render('citas/index', { 
      citas, 
      title: 'Calendario de Citas' 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al obtener citas');
  }
};

// Mostrar formulario para crear cita
export const mostrarFormularioCrear = async (req, res) => {
  try {
    const pacientes = await Paciente.findAll();
    res.render('citas/create', { 
      pacientes, 
      title: 'Agregar Cita' 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al mostrar formulario');
  }
};

// Crear cita
export const crearCita = async (req, res) => {
  try {
    const { fecha, hora, motivo, paciente_id, nombre_nuevo, telefono_nuevo } = req.body;

    // Combinar fecha y hora en un solo campo Date
    const fechaHora = new Date(`${fecha}T${hora}`);

    // Si se selecciona un paciente existente, se ignoran nombre_nuevo y telefono_nuevo
    let pacienteData = {};
    if (paciente_id) {
      pacienteData = { paciente_id };
    } else {
      pacienteData = { nombre_paciente: nombre_nuevo, telefono: telefono_nuevo, paciente_id: null };
    }

    await Cita.create({
      fecha: fechaHora,
      motivo,
      ...pacienteData
    });

    res.redirect('/citas');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al crear cita');
  }
};

// Eliminar cita
export const eliminarCita = async (req, res) => {
  try {
    const id = req.params.id;
    await Cita.destroy({ where: { id } });
    res.redirect('/citas');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al eliminar cita');
  }
};

// Mostrar calendario con FullCalendar
export const mostrarCalendario = async (req, res) => {
  try {
    const citas = await Cita.findAll({
      include: [{ model: Paciente, as: 'paciente' }],
      order: [['fecha', 'ASC']]
    });

    // Transformar citas a formato FullCalendar
    const eventos = citas.map(c => ({
      title: c.paciente_id 
              ? `${c.paciente.nombre} ${c.paciente.apellido}` 
              : c.nombre_paciente,
      start: c.fecha,
      extendedProps: {
        motivo: c.motivo,
        telefono: c.telefono
      }
    }));

    res.render('citas/calendar', {
      title: 'Calendario de Citas',
      eventos: eventos // <- muy importante para EJS
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al mostrar calendario');
  }
};
