import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Paciente from './Paciente.js';

const Cita = sequelize.define('Cita', {
  fecha: {
    type: DataTypes.DATE,
    allowNull: false
  },
  motivo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  paciente_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Paciente,
      key: 'id'
    }
  },
  nombre_paciente: {
    type: DataTypes.STRING,
    allowNull: true
  },
  telefono: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'citas',
  timestamps: true
});

// Relación con Paciente
Cita.belongsTo(Paciente, { foreignKey: 'paciente_id', as: 'paciente' });

export default Cita;
