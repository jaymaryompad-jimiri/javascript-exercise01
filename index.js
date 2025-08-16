var myName = "Jay Ompad";

let myAge = "22";

const PI = 3.1416;

let isStudent = Number(myAge) < 25;


let person = {
    firstName: "Jay",
    lastName: "Ompad",
    age: myAge,
    address: {
        street: "Piapi, Blvrd",
        city: "Davao",
        country: "Philippines" 
    }
};


let colors = ["red", "blue", "green", "yellow", "red"];


let words = ["apple", "banana", "grape", "mango"];
let transformedWords = [];

for (let word of words) {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }
    transformedWords.push(reversed.toUpperCase());
}

console.log("Original words:", words);
console.log("Transformed words:", transformedWords);


let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filtered = [];
let count = 0;

for (let num of numbers) {
    if (num % 2 === 0 && num > 20) {
        filtered.push(num);
        count++;
    }
}

console.log(`Found ${count} numbers: [${filtered.join(", ")}]`);
