//conditions in javascript
var num = 10;
//if statement
if (num > 0) {
    console.log(num + " is a positive number.");
}
//if-else statement
if (num % 2 === 0) {
    console.log(num + " is an even number.");
} else {
    console.log(num + " is an odd number.");
}
//if-else if-else statement
if (num > 0) {
    console.log(num + " is a positive number.");
} else if (num < 0) {
    console.log(num + " is a negative number.");
} else {
    console.log("The number is zero.");
}   

//switch statement
var day = 3;
switch (day) {
    case 1:
        console.log("Monday");  
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");        
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
        break;
}

//ternary operator
var age = 18;
var canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote);

//nested if statement
var score = 85;
if (score >= 0 && score <= 100) {
    if (score >= 90) {
        console.log("Grade: A");
    } else if (score >= 80) {
        console.log("Grade: B");
    } else if (score >= 70) {
        console.log("Grade: C");
    } else if (score >= 60) {
        console.log("Grade: D");
    } else {
        console.log("Grade: F");
    }   
} else {
    console.log("Invalid score");
}
//logical operators in conditions
var temperature = 25;
if (temperature > 20 && temperature < 30) {
    console.log("The weather is pleasant.");
} else {
    console.log("The weather is not pleasant.");
}
if (temperature < 0 || temperature > 35) {
    console.log("Extreme weather conditions.");
} else {
    console.log("Normal weather conditions.");
}   
//ternary operator with logical operators
var isRaining = false;
var activity = (isRaining) ? "Stay indoors." : "Go for a walk.";
console.log(activity);
//complex condition with nested if and logical operators
var hours = 14; 
if (hours >= 0 && hours < 24) {
    if (hours < 12) {
        console.log("Good morning!");
    } else if (hours < 18) {
        console.log("Good afternoon!");
    } else {
        console.log("Good evening!");
    }   
} else {
    console.log("Invalid time");
}       
