function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generateRandomCities(numCities, maxX, maxY) {
    const cities = [];
    for (let i = 0; i < numCities; i++) {
        cities.push({
            x: Math.floor(Math.random() * maxX),
            y: Math.floor(Math.random() * maxY)
        });
    }
    return cities;
}

export { shuffleArray, generateRandomCities };