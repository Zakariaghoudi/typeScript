
// Vehicle interface

interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Car class implementing Vehicle interface

class Car implements Vehicle {
  constructor(public make: string, public model: string, public year: number) {}
  start(): void {
    console.log("Car engine started");
  }
}


let myCar = new Car("Toyota", "Corolla", 2020);

// Example usage
myCar.start(); //Output: Car engine started 
