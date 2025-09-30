// Usage: Use simple conditional statements
// Create an application that accepts two integers within two separate prompts. Then, display only the larger of the two within the browser window. Don’t forget to handle the fact that the two could be equal.

let a = Number(prompt("Select your first number: "));
let b = Number(prompt("Select your second number: "));

if (a > b){
    console.log(a);
} else if (b > a){
    console.log(b);
} else if (a == b){
    console.log("Numbers are the same. No number is larger than the other.");
}
