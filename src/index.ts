interface Vehicle {
    make: string;
    model: string;
    year: number;
    start : () => void;
}

class Car implements Vehicle{
    make: string;
    model: string;
    year: number;
    constructor (make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() : void {
        console.log('Engine started')
    }
}

const car1 = new Car('BMW', 'X4 (G02)', 2018);

car1.start();