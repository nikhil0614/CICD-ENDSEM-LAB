const express = require('express');
const app = express();
const PORT = 3000;

// In-memory data store for testing
let cars = [
    { id: 1, make: 'Toyota', model: 'Corolla', year: 2021, available: true },
    { id: 2, make: 'Honda', model: 'CRV', year: 2023, available: false },
    { id: 3, make: 'Tesla', model: 'Model 3', year: 2024, available: true }
];

let nextId = cars.length + 1;

// Middleware to parse JSON bodies
app.use(express.json());

// Enable CORS for testing (optional, but good practice for frontends)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});


// API Endpoints

// GET /api/cars - List all cars
app.get('/api/cars', (req, res) => {
    console.log('GET /api/cars requested. Returning car list.');
    res.status(200).json(cars);
});

// POST /api/cars - Add a new car
app.post('/api/cars', (req, res) => {
    const { make, model, year } = req.body;
    if (!make || !model || !year) {
        return res.status(400).json({ message: 'Missing required fields: make, model, and year.' });
    }

    const newCar = {
        id: nextId++,
        make,
        model,
        year: parseInt(year),
        available: true // New cars are available by default
    };

    cars.push(newCar);
    console.log(`POST /api/cars: Added new car with ID ${newCar.id}`);
    res.status(201).json(newCar);
});

// DELETE /api/cars/:id - Remove a car
app.delete('/api/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = cars.length;
    cars = cars.filter(car => car.id !== id);

    if (cars.length < initialLength) {
        console.log(`DELETE /api/cars/${id}: Successfully deleted car.`);
        return res.status(204).send(); // No Content on successful deletion
    } else {
        console.log(`DELETE /api/cars/${id}: Car not found.`);
        return res.status(404).json({ message: 'Car not found.' });
    }
});


// Start Server
app.listen(PORT, () => {
    console.log(`CRMS Backend running on http://localhost:${PORT}. (In-memory mode)`);
    console.log(`Data will be reset on container restart (No persistence).`);
});