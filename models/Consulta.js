import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Paciente from './Paciente.js';

const Consulta = sequelize.define('Consulta', {
  fecha: { type: DataTypes.DATEONLY, allowNull: false },
  motivo: { type: DataTypes.STRING, allowNull: false },
  notas: { type: DataTypes.TEXT },
}, {
  tableName: 'consultas',
  timestamps: true,
});

// Relación: cada consulta pertenece a un paciente
Consulta.belongsTo(Paciente, { foreignKey: 'pacienteId', onDelete: 'CASCADE' });
Paciente.hasMany(Consulta, { foreignKey: 'pacienteId' });

export default Consulta;
