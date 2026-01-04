//loops in javascript
//for loop
for (var i = 1; i <= 5; i++) {
    console.log("For Loop Iteration: " + i);
}

//while loop
var j = 1;
while (j <= 5) {
    console.log("While Loop Iteration: " + j);
    j++;
}

//do-while loop
var k = 1;
do {
    console.log("Do-While Loop Iteration: " + k);
    k++;
} while (k <= 5);

var score = 85;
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

//break statement
for (var m = 1; m <= 10; m++) {
    if (m === 6) {
        break; // exit the loop when m is 6
    }
    console.log("Break Statement Iteration: " + m);
}   
//continue statement
for (var n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        continue; // skip even numbers
    }
    console.log("Continue Statement Iteration (Odd Numbers): " + n);
}

//nested if statement
var score = 85;
if (score >= 0 && score <= 100) {
    if (score >= 90) {
        console.log("Grade: A");
    } else if (score >= 80) {
        console.log("Grade: B");
    }
    else if (score >= 70) {
        console.log("Grade: C");
    } else if (score >= 60) {
        console.log("Grade: D");
    } else {
        console.log("Grade: F");
    }   
} else {
    console.log("Invalid score");
}