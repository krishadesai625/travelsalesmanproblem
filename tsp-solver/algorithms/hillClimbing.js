function hillClimbing(initialRoute) {
    let currentRoute = initialRoute;
    let currentDistance = calculateTotalDistance(currentRoute);
    let improved = true;

    while (improved) {
        improved = false;

        for (let i = 0; i < currentRoute.length - 1; i++) {
            for (let j = i + 1; j < currentRoute.length; j++) {
                // Swap cities to create a new route
                let newRoute = [...currentRoute];
                [newRoute[i], newRoute[j]] = [newRoute[j], newRoute[i]];

                let newDistance = calculateTotalDistance(newRoute);

                // If the new route is better, accept it
                if (newDistance < currentDistance) {
                    currentRoute = newRoute;
                    currentDistance = newDistance;
                    improved = true;
                }
            }
        }
    }

    return {
        route: currentRoute,
        distance: currentDistance
    };
}

function calculateTotalDistance(route) {
    let totalDistance = 0;

    for (let i = 0; i < route.length; i++) {
        let cityA = route[i];
        let cityB = route[(i + 1) % route.length]; // Wrap around to the start
        totalDistance += calculateDistance(cityA, cityB);
    }

    return totalDistance;
}

export { hillClimbing };