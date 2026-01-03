//variables- variables are used to store data values
var firstName = "Shresth"; //string variable
var age = 20; //number variable
var isStudent = true; //boolean variable
var lastName; //undefined variable
var address = null; //null variable
console.log("First Name:", firstName);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Last Name:", lastName);
console.log("Address:", address);

// Reassigning variable values
firstName = "Shresth";
age = 25;
isStudent = true;
lastName = "Singh";
address = "123 street, Indore";
console.log("Updated First Name:", firstName);
console.log("Updated Age:", age);
console.log("Updated Is Student:", isStudent);
console.log("Updated Last Name:", lastName);
console.log("Updated Address:", address);

// Using var, let, and const
var city = "Indore"; //var variable
let country = "India"; //let variable
const pi = 3.14; //const variable       
console.log("City:", city);
console.log("Country:", country);
console.log("Pi:", pi);
// Reassigning let variable
country = "Canada";
console.log("Updated Country:", country);
// Attempting to reassign const variable (will cause an error if uncommented)
 //pi = 3.14159;
 //console.log("Updated Pi:", pi);

//data types in javascript
console.log("Data Types:");
console.log("Type of firstName:", typeof firstName);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of lastName:", typeof lastName);  
console.log("Type of address:", typeof address);
console.log("Type of city:", typeof city);
console.log("Type of country:", typeof country);
console.log("Type of pi:", typeof pi);

// Demonstrating dynamic typing
var dynamicVar = "I am a string";
console.log("Dynamic Variable:", dynamicVar);
console.log("Type of dynamicVar:", typeof dynamicVar);
