// Abstract-like base class (manual abstraction)
class Vehicle {
  #engineOn = false; // Private field (Encapsulation)

  constructor(type) {
    this.type = type;
  }

  startIgnition() {
    this.#engineOn = true;
    console.log(`Ignition started for ${this.type}`);
  }

  move() {
    if (!this.#engineOn) {
      console.log(`Please start the ignition first.`);
    } else {
      console.log(`${this.type} is moving`);
    }
  }

  // Getter for private field
  get engineStatus() {
    return this.#engineOn ? 'ON' : 'OFF';
  }

  // Static method (Utility function)
  static compareVehicles(v1, v2) {
    return v1.type === v2.type ? "Same type" : "Different types";
  }
}

class Bike extends Vehicle {
  constructor(type, brand) {
    super(type + ' bike');  // Inheritance + super constructor call
    this.brand = brand;
  }

  // Polymorphism: override parent method
  move() {
    super.startIgnition();               // Access parent method
    console.log(`Your ${this.brand} ${this.type} is moving fast!`);
  }
}

// Create instance (Object)
const myBike = new Bike("sports", "Yamaha");
myBike.move();

// Use getter
console.log("Engine Status:", myBike.engineStatus);

// Static method (class-level, not instance-level)
const bike2 = new Bike("cruiser", "Harley");
console.log(Vehicle.compareVehicles(myBike, bike2));
