# Traveling Salesman Problem Solver

This project implements a solution to the Traveling Salesman Problem (TSP) using two optimization algorithms: Hill Climbing and Simulated Annealing. The goal is to find the shortest possible route that visits a set of cities exactly once and returns to the origin city.

## Project Structure

```
tsp-solver
├── public
│   ├── index.html        # HTML structure of the web application
│   ├── style.css        # CSS styles for the web application
│   └── script.js        # JavaScript code for handling user interactions
├── algorithms
│   ├── distance.js      # Function to calculate the distance between two cities
│   ├── hillClimbing.js   # Implementation of the Hill Climbing algorithm
│   ├── simulatedAnnealing.js # Implementation of the Simulated Annealing algorithm
│   └── utils.js         # Utility functions for the algorithms
├── routes
│   └── tspRoutes.js     # Express routes for handling algorithm requests
├── package.json         # npm configuration file
├── server.js            # Entry point of the Node.js application
└── README.md            # Project documentation
```

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd tsp-solver
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Start the server:**
   ```
   npm start
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Usage

- Enter or generate city coordinates in the provided input fields.
- Click the button to run the Hill Climbing algorithm to find a route.
- Click the button to run the Simulated Annealing algorithm to find a route.
- View the best route and compare the distance and performance of both algorithms.

## Algorithms

### Hill Climbing

The Hill Climbing algorithm starts with a random route and iteratively improves it by making small changes. It accepts a new route only if it is better than the current one. However, it may get stuck in local optima.

### Simulated Annealing

Simulated Annealing also starts with a random route but allows for occasional acceptance of worse routes. This helps escape local optima by using a temperature parameter to control the probability of accepting worse solutions.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for details.