const { DataTypes } = require('sequelize');
const sequelize = require('../db'); 

const Usuario = sequelize.define('usuario', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: { isEmail: true }
  }
});

module.exports = Usuario;