import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Paciente = sequelize.define('Paciente', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  apellido: { type: DataTypes.STRING, allowNull: false },
  fecha_nacimiento: { type: DataTypes.DATEONLY, allowNull: false },
  telefono: { type: DataTypes.STRING},
  correo: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { isEmail: true }
  }

}, {
  tableName: 'pacientes',
  timestamps: true,
});

export default Paciente;
