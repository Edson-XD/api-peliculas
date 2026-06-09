const express = require('express');
const router = express.Router();
const authService = require('../services/auth.service');

router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const token = await authService.login(username, password);
        
        if (!token) {
            return res.status(400).json({ mensaje: 'Usuario o contraseña incorrectos.' });
        }

        res.json({ 
            mensaje: 'Login exitoso',
            token: token 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;