function simulatedAnnealing(initialRoute) {
    const temperature = 10000; // Initial temperature
    const coolingRate = 0.003; // Cooling rate
    let currentRoute = initialRoute.slice();
    let bestRoute = currentRoute.slice();
    let currentDistance = calculateTotalDistance(currentRoute);
    let bestDistance = currentDistance;

    while (temperature > 1) {
        // Create a new route by swapping two cities
        let newRoute = swapCities(currentRoute);
        let newDistance = calculateTotalDistance(newRoute);

        // If the new route is better, accept it
        if (newDistance < currentDistance) {
            currentRoute = newRoute;
            currentDistance = newDistance;
        } else {
            // Accept the new route with a certain probability
            const acceptanceProbability = Math.exp((currentDistance - newDistance) / temperature);
            if (Math.random() < acceptanceProbability) {
                currentRoute = newRoute;
                currentDistance = newDistance;
            }
        }

        // Update the best route found
        if (currentDistance < bestDistance) {
            bestRoute = currentRoute.slice();
            bestDistance = currentDistance;
        }

        // Cool down the temperature
        temperature *= 1 - coolingRate;
    }

    return { bestRoute, bestDistance };
}

function calculateTotalDistance(route) {
    let totalDistance = 0;
    for (let i = 0; i < route.length - 1; i++) {
        totalDistance += calculateDistance(route[i], route[i + 1]);
    }
    totalDistance += calculateDistance(route[route.length - 1], route[0]); // Return to start
    return totalDistance;
}

function swapCities(route) {
    const newRoute = route.slice();
    const indexA = Math.floor(Math.random() * newRoute.length);
    const indexB = Math.floor(Math.random() * newRoute.length);
    [newRoute[indexA], newRoute[indexB]] = [newRoute[indexB], newRoute[indexA]];
    return newRoute;
}

export { simulatedAnnealing };