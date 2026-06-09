const express = require('express');
const { sequelize } = require('./modules/database');
const peliculasRoutes = require('./routes/peliculas.routes');
const authRoutes = require('./routes/auth.routes'); // <-- NUEVO

const logger = require('./middlewares/logger');
const validarApiKey = require('./middlewares/validarApiKey');
const validarJWT = require('./middlewares/validarJWT'); // <-- NUEVO

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(logger); 

app.use('/auth', authRoutes); // Aquí estará /auth/login

app.use('/peliculas', validarApiKey, validarJWT, peliculasRoutes); 

sequelize.sync({ force: false })
    .then(() => {
        console.log('Base de datos SQLite sincronizada.');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error('Error al conectar con la base de datos:', error);
    });