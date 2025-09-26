// server.js
import express from 'express';

// Sirve para almacenar el directorio del proyecto
import path from 'path';
import { fileURLToPath } from 'url';

//sirve para cargar en las variables globales informacion
import dotenv from 'dotenv';

// es un middleware para Express.js que te permite usar layouts o plantillas maestras con el motor de plantillas EJS.
import expressLayouts from 'express-ejs-layouts';

// Rutas 
import pacientesRoutes from './routes/pacientes.js';
import consultasRoutes from './routes/consultas.js';
import indexRoutes from './routes/index.js'; // aquí estará tu dashboard
import citasRoutes from './routes/citas.js';

// ------------------------------------------------------------------------------------------------------------------------------

// Llama a la funcion de variables de entorno y lo ejecuta
dotenv.config();

// Llama a la libreria del path para meter en las constantes y enrutar donde esta el proyecto
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Llama a express y lo ejecuta
const app = express();
// variable de entorno puerto
const PORT = process.env.PORT || 3000;
// -------------------------------------------------------------------------------------------------------------------
// Middlewares de parsing y archivos estáticos

// crea un objeto para que pueda leer el body osea los formularios para el req.body
app.use(express.urlencoded({ extended: true }));

// Sirve para que node entienda formatos JSON
app.use(express.json());

// sirve archivos estaticos directamente desde el public
app.use(express.static(path.join(__dirname, 'public')));

// -------------------------------------------------------------------------------------------------------------------
// Configuración de EJS y Layouts
app.use(expressLayouts);
app.set('layout', 'layouts/main'); // layout principal
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// -----------------------------------------------------------------------------------------------------------------------------------


// Rutas
app.use('/', indexRoutes);          // rutas generales / dashboard
app.use('/pacientes', pacientesRoutes);
app.use('/consultas', consultasRoutes);
app.use('/citas', citasRoutes);
// -------------------------------------------------------------------------------------------------------------------------------------------


// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
