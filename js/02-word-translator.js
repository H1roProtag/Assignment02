// Usage: Use simple conditional statements
// Create an application that prompts the user for a language code ("es", "de", "en", and "fr"). If they enter one of the four codes, display the translated version of "Hello World" for the given language within the console window. If the user enters anything but those four language codes, the application should default to English. The result should be (for example):
// Ex: Hello World translated in French is: Bonjour le monde

let langCode = prompt("What language would you like to use for your \"Hello World\" translation? Your options are \"es\", \"de\", \"en\", or \"fr\".");

if (langCode === "es") {
console.log("Hello World translated to Spanish is: Hola mundo");
} else if (langCode === "de") { 
    console.log("Hello World translated to German is: Hallo welt");
} else if (langCode === "fr") {
    console.log("Hello World translated to French is: Bonjour le monde");
} else if (langCode === "en") {
    console.log("Hello World translated to English is: Hello World"); 
} else {
    console.log("Hello World translated to English is: Hello World");
}