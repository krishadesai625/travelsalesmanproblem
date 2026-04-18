document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const generateButton = document.getElementById('generate-cities');
    const hillClimbingButton = document.getElementById('run-hill-climbing');
    const saButton = document.getElementById('run-simulated-annealing');
    const resultSection = document.getElementById('results');

    let cities = [];

    generateButton.addEventListener('click', () => {
        const cityCount = parseInt(cityInput.value);
        cities = generateCities(cityCount);
        updateCityDisplay(cities);
    });

    hillClimbingButton.addEventListener('click', async () => {
        const result = await runAlgorithm('hillClimbing', cities);
        displayResult(result);
    });

    saButton.addEventListener('click', async () => {
        const result = await runAlgorithm('simulatedAnnealing', cities);
        displayResult(result);
    });

    function generateCities(count) {
        const generatedCities = [];
        for (let i = 0; i < count; i++) {
            generatedCities.push({
                x: Math.floor(Math.random() * 800),
                y: Math.floor(Math.random() * 600)
            });
        }
        return generatedCities;
    }

    function updateCityDisplay(cities) {
        // Code to visually display cities on the UI can be added here
    }

    async function runAlgorithm(algorithm, cities) {
        const response = await fetch(`/api/tsp/${algorithm}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cities })
        });
        return await response.json();
    }

    function displayResult(result) {
        resultSection.innerHTML = `
            <h3>Best Route: ${result.route.join(' -> ')}</h3>
            <p>Total Distance: ${result.distance}</p>
        `;
    }
});