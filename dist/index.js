"use strict";
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log('Engine started');
    }
}
const car1 = new Car('BMW', 'X4 (G02)', 2018);
car1.start();
