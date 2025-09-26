import Paciente from '../models/Paciente.js';
import Consulta from '../models/Consulta.js';

export const mostrarDashboard = async (req, res) => {
  const pacientes = await Paciente.findAll({ limit: 5, order: [['createdAt', 'DESC']] });
  const consultas = await Consulta.findAll({ include: Paciente, limit: 5, order: [['fecha', 'DESC']] });

  res.render('dashboard', { pacientes, consultas, title: 'Dashboard - Consultorio' });


};
