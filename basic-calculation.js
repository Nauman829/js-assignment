function add(a, b) {
    return a + b;
}
console.log("Addition:", add(10, 5));

function subtract(a, b) {
    return a - b;
}
console.log("Subtraction:", subtract(10, 5));

function multiply(a, b) {
    return a * b;
}
console.log("Multiplication:", multiply(10, 5));

function divide(a, b) {
    return a / b;
}
console.log("Division:", divide(10, 5));

function modulus(a, b) {
    return a % b;
}
console.log("Modulus:", modulus(10, 3));

function square(a) {
    return a * a;
}
console.log("Square:", square(4));

function cube(a) {
    return a * a * a;
}
console.log("Cube:", cube(3));

function power(a, b) {
    return a ** b;
}
console.log("Power:", power(2, 4));

function squareRoot(a) {
    return Math.sqrt(a);
}
console.log("Square Root:", squareRoot(25));

function maximum(a, b) {
    return Math.max(a, b);
}
console.log("Maximum:", maximum(10, 20));

function minimum(a, b) {
    return Math.min(a, b);
}
console.log("Minimum:", minimum(10, 20));

function average(a, b) {
    return (a + b) / 2;
}
console.log("Average:", average(10, 20));

function percentage(total, obtained) {
    return (obtained / total) * 100;
}
console.log("Percentage:", percentage(500, 450));

function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}
console.log("Celsius to Fahrenheit:", celsiusToFahrenheit(30));

function fahrenheitToCelsius(f) {
    return (f - 32) * 5/9;
}
console.log("Fahrenheit to Celsius:", fahrenheitToCelsius(86));

function rectangleArea(length, width) {
    return length * width;
}
console.log("Rectangle Area:", rectangleArea(10, 5));

function rectanglePerimeter(length, width) {
    return 2 * (length + width);
}
console.log("Rectangle Perimeter:", rectanglePerimeter(10, 5));

function circleArea(radius) {
    return Math.PI * radius * radius;
}
console.log("Circle Area:", circleArea(7));

function simpleInterest(p, r, t) {
    return (p * r * t) / 100;
}
console.log("Simple Interest:", simpleInterest(1000, 5, 2));

function isEven(number) {
    return number % 2 === 0;
}
console.log("Is Even:", isEven(8));
