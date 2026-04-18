const express = require('express');
const router = express.Router();
const { hillClimbing } = require('../algorithms/hillClimbing');
const { simulatedAnnealing } = require('../algorithms/simulatedAnnealing');

// Route to run Hill Climbing algorithm
router.post('/hill-climbing', (req, res) => {
    const { cities } = req.body;
    const result = hillClimbing(cities);
    res.json({ route: result.route, distance: result.distance });
});

// Route to run Simulated Annealing algorithm
router.post('/simulated-annealing', (req, res) => {
    const { cities } = req.body;
    const result = simulatedAnnealing(cities);
    res.json({ route: result.route, distance: result.distance });
});

module.exports = router;