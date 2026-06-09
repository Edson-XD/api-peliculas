const express = require('express');
const router = express.Router();
const peliculasService = require('../services/peliculas.service');

router.get('/', async (req, res) => {
    try {
        const peliculas = await peliculasService.obtenerTodas();
        res.json(peliculas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const pelicula = await peliculasService.obtenerPorId(req.params.id);
        if (!pelicula) return res.status(404).json({ mensaje: 'Película no encontrada' });
        res.json(pelicula);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const nuevaPelicula = await peliculasService.crear(req.body);
        res.status(201).json(nuevaPelicula);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const peliculaActualizada = await peliculasService.actualizar(req.params.id, req.body);
        if (!peliculaActualizada) return res.status(404).json({ mensaje: 'Película no encontrada' });
        res.json(peliculaActualizada);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const eliminada = await peliculasService.eliminar(req.params.id);
        if (!eliminada) return res.status(404).json({ mensaje: 'Película no encontrada' });
        res.json({ mensaje: 'Película eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;