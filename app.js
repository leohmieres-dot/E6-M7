const sequelize = require('./db');
const Usuario = require('./models/usuario');
const Publicacion = require('./models/Publicacion');

Usuario.hasMany(Publicacion, { foreignKey: 'UsuarioId' });
Publicacion.belongsTo(Usuario, { foreignKey: 'UsuarioId' });

const run = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("✅ Tablas creadas y sincronizadas.");

    const nuevoUsuario = await Usuario.create({ 
      nombre: 'Carlos', 
      email: 'carlos@example.com' 
    });

    await nuevoUsuario.createPublicacion({
      titulo: 'Mi primera publicación',
      contenido: 'Este es el contenido de mi post, creado con Sequelize.'
    });

    await nuevoUsuario.createPublicacion({
      titulo: 'Aprendiendo Relaciones',
      contenido: 'Sequelize facilita mucho el manejo de claves foráneas.'
    });

    const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
      include: Publicacion 
    });

    console.log("\n--- RESULTADO DE LA RELACIÓN ---");
    console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

  } catch (error) {
    console.error("❌ Error en la ejecución:", error);
  } finally {
    await sequelize.close();
  }
};

run();