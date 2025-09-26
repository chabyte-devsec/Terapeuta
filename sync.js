// sync.js
import sequelize from './config/db.js';
import Paciente from './models/Paciente.js';
import Cita from './models/Cita.js';

const syncDB = async () => {
  try {
    await Paciente.sync(); // Sincroniza pacientes
    await Cita.sync();     // Sincroniza citas
    console.log('Tablas sincronizadas correctamente.');
    process.exit(0);
  } catch (error) {
    console.error('Error sincronizando la base de datos:', error);
  }
};

syncDB();

