function printNumbers(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}
printNumbers(5);

function printEven(n) {
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
console.log("Even Numbers:");
printEven(10);

function printOdd(n) {
    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) {
            console.log(i);
        }
    }
}
console.log("Odd Numbers:");
printOdd(10);

function sumNumbers(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    console.log("Sum =", sum);
}
sumNumbers(5);

function multiplicationTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}
multiplicationTable(7);

function factorial(n) {
    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact *= i;
    }

    console.log("Factorial =", fact);
}
factorial(5);

function isPrime(num) {
    let prime = true;

    if (num <= 1) {
        prime = false;
    } else {
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                prime = false;
                break;
            }
        }
    }

    if (prime) {
        console.log(num + " is Prime");
    } else {
        console.log(num + " is Not Prime");
    }
}
isPrime(11);

function reverseNumbers(n) {
    for (let i = n; i >= 1; i--) {
        console.log(i);
    }
}
reverseNumbers(5);

function countDigits(num) {
    let count = 0;

    while (num > 0) {
        count++;
        num = Math.floor(num / 10);
    }

    console.log("Digits =", count);
}
countDigits(12345);

function palindrome(num) {
    let original = num;
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    if (original === reverse) {
        console.log(original + " is Palindrome");
    } else {
        console.log(original + " is Not Palindrome");
    }
}
palindrome(121);
