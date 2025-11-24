import React, { useState } from 'react';
import './App.css';

// Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
  stop(): void;
}

// Implement the Car class that implements Vehicle interface
class Car implements Vehicle {
  // Properties
  make: string;
  model: string;
  year: number;
  private isRunning: boolean = false;

  // Constructor to initialize properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method
  start(): void {
    if (!this.isRunning) {
      this.isRunning = true;
      console.log("Car engine started");
    } else {
      console.log("Car is already running");
    }
  }

  // Implement the stop method
  stop(): void {
    if (this.isRunning) {
      this.isRunning = false;
      console.log("Car engine stopped");
    } else {
      console.log("Car is already stopped");
    }
  }

  // Get current status
  getStatus(): string {
    return this.isRunning ? 'Running' : 'Stopped';
  }

  // Display car information
  displayInfo(): string {
    return `${this.year} ${this.make} ${this.model}`;
  }
}

const App: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([
    new Car("Toyota", "Camry", 2023),
    new Car("Honda", "Civic", 2022),
    new Car("Ford", "Mustang", 2024),
    new Car("Tesla", "Model 3", 2023)
  ]);

  const [newCar, setNewCar] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear()
  });

  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const addToConsole = (message: string) => {
    setConsoleOutput(prev => [...prev, message]);
  };

  const handleStart = (car: Car, index: number) => {
    car.start();
    addToConsole(`Started: ${car.displayInfo()}`);
    // Update the state to trigger re-render
    const updatedCars = [...cars];
    updatedCars[index] = car;
    setCars(updatedCars);
  };

  const handleStop = (car: Car, index: number) => {
    car.stop();
    addToConsole(`Stopped: ${car.displayInfo()}`);
    // Update the state to trigger re-render
    const updatedCars = [...cars];
    updatedCars[index] = car;
    setCars(updatedCars);
  };

  const handleAddCar = () => {
    if (newCar.make && newCar.model && newCar.year) {
      const car = new Car(newCar.make, newCar.model, newCar.year);
      setCars(prev => [...prev, car]);
      setNewCar({ make: '', model: '', year: new Date().getFullYear() });
      addToConsole(`Added new car: ${car.displayInfo()}`);
    }
  };

  const clearConsole = () => {
    setConsoleOutput([]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚗 Vehicle Management System</h1>
        <p>TypeScript Interface & Class Implementation</p>
      </header>

      <div className="container">
        {/* Add New Car Form */}
        <div className="add-car-section">
          <h2>Add New Car</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="Make (e.g., Toyota)"
              value={newCar.make}
              onChange={(e) => setNewCar({...newCar, make: e.target.value})}
            />
            <input
              type="text"
              placeholder="Model (e.g., Camry)"
              value={newCar.model}
              onChange={(e) => setNewCar({...newCar, model: e.target.value})}
            />
            <input
              type="number"
              placeholder="Year"
              value={newCar.year}
              onChange={(e) => setNewCar({...newCar, year: parseInt(e.target.value) || new Date().getFullYear()})}
            />
            <button onClick={handleAddCar} className="add-btn">
              Add Car
            </button>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="cars-grid">
          {cars.map((car, index) => (
            <div key={index} className="car-card">
              <div className="car-header">
                <h3>{car.displayInfo()}</h3>
                <span className={`status ${car.getStatus().toLowerCase()}`}>
                  {car.getStatus()}
                </span>
              </div>
              <div className="car-details">
                <p><strong>Make:</strong> {car.make}</p>
                <p><strong>Model:</strong> {car.model}</p>
                <p><strong>Year:</strong> {car.year}</p>
              </div>
              <div className="car-actions">
                <button 
                  onClick={() => handleStart(car, index)} 
                  className="start-btn"
                  disabled={car.getStatus() === 'Running'}
                >
                  Start Engine
                </button>
                <button 
                  onClick={() => handleStop(car, index)} 
                  className="stop-btn"
                  disabled={car.getStatus() === 'Stopped'}
                >
                  Stop Engine
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Console Output */}
        <div className="console-section">
          <div className="console-header">
            <h2>Console Output</h2>
            <button onClick={clearConsole} className="clear-btn">
              Clear Console
            </button>
          </div>
          <div className="console-output">
            {consoleOutput.map((message, index) => (
              <div key={index} className="console-line">
                <span className="console-prompt">{'>'}</span> {message}
              </div>
            ))}
            {consoleOutput.length === 0 && (
              <div className="console-placeholder">
                Console messages will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;