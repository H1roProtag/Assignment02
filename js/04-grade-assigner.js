/* Usage: Use else if or switch statements

    1. Collect the a number between 1 and 100 from the user.
    2. Make sure that number is between 1 and 100, if it is not, let the user know that only numbers between 1 and 100 are accepted.
    3. If the score is between 60 and 69, write out “You received a D” into the console.
        If the score is between 70 and 79, write out “You received a C” into the console.
        If the score is between 80 and 89, write out “You received a B” into the console.
        If the score is between 90 and 100, write out “You received an A” into the console.
        If the score is less than 60, write out “You received an F” into the console.
 */

let numChoice = Number(prompt("Select a number between 1 and 100."))

switch(true) {
    case numChoice < 1 || numChoice > 100:
        console.log("Invalid choice, try again.");
        break;
    case numChoice >= 60 && numChoice <= 69:
        console.log("You received a D.");
        break;
    case numChoice >= 70 && numChoice <= 79:
        console.log("You received a C.");
        break;  
    case numChoice >= 80 && numChoice <= 89:
        console.log("You received a B.");
        break;
    case numChoice >= 90 && numChoice <= 100:
        console.log("You received an A.");
        break;
    case numChoice < 60:
        console.log("You recieved an F.");
        break;
    default:
        console.log("Unknown grade. Try again.");
}