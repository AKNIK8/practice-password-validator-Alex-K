const readlineSync = require('readline-Sync');
const userPassword = "Pa$$word2";

do {
 let password = readlineSync.question("Enter your password:");

if (password === "Pa$$word2"); 
    console.log("Please input correct password. ")
} while (password !== "Pa$$word2");
console.log("You have entered the correct password. ");
