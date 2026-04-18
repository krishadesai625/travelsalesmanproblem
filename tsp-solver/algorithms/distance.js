function calculateDistance(city1, city2) {
    const xDiff = city2.x - city1.x;
    const yDiff = city2.y - city1.y;
    return Math.sqrt(xDiff * xDiff + yDiff * yDiff);
}

module.exports = calculateDistance;