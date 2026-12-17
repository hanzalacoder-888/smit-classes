// Assignment 1
alert("Welcome to my website");
console.log("Hello World");
console.log("Welcome to JavaScript");
alert("Welcome");
alert("Error! Please enter a valid password");
alert("Welcome to JS Land...\nHappy Coding!");
console.log("Hello... I can run JS through my web browser's console");
alert("Hello");
console.log("Hello");

// Assignment 2
var username;
var myName = "Hanzal";
var message = "Hello World";
alert(message);
var studentName = "John Doe";
var studentAge = "15 years old";
var studentCourse = "Certified Mobile Application Development";
alert(studentName);
alert(studentAge);
alert(studentCourse);
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);
var email = "example@example.com";
alert("My email address is " + email);
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);
console.log("Yah! I can write HTML content through JavaScript");
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
console.log(design);

// Assignment 3
var age = 17;
alert("I am " + age + " years old");
var visitCount = 14;
console.log("You have visited this site " + visitCount + " times");
var birthYear = 2009;
console.log("My birth year is " + birthYear);
console.log("Data type of my declared variable is " + typeof birthYear);
var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;
console.log(visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store");

// Assignment 4
var a, b, c;
var legal1 = "name";
var legal2 = "_name";
var legal3 = "$name";
var legal4 = "name1";
var legal5 = "firstName";
var illegal1 = "1name";
var illegal2 = "my-name";
var illegal3 = "my name";
var illegal4 = "var";
var illegal5 = "@name";
console.log("Rules for naming JS variables");
console.log("Variable names can contain letters, numbers, dollar signs and underscores");
console.log("Variable names must begin with a letter, dollar sign or underscore");
console.log("Variable names are case sensitive");
console.log("Variable names should not be JS keywords");

// Assignment 5
var num1 = 10;
var num2 = 5;
var addition = num1 + num2;
var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;
console.log("Addition: " + addition);
console.log("Subtraction: " + subtraction);
console.log("Multiplication: " + multiplication);
console.log("Division: " + division);
console.log("Modulus: " + modulus);

var value;
console.log("Value after variable declaration is: " + value);
value = 5;
console.log("Initial value: " + value);
value++;
console.log("Value after increment is: " + value);
value = value + 7;
console.log("Value after addition is: " + value);
value--;
console.log("Value after decrement is: " + value);
console.log("The remainder is: " + value % 3);

var ticketPrice = 600;
var totalTickets = 5;
console.log("Total cost of buying " + totalTickets + " tickets is " + ticketPrice * totalTickets + " PKR");

var tableNumber = Number(prompt("Enter table number"));
for (var i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + tableNumber * i);
}

var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
console.log(celsius + "°C is " + fahrenheit + "°F");

var fahrenheitTemp = 70;
var celsiusTemp = (fahrenheitTemp - 32) * 5 / 9;
console.log(fahrenheitTemp + "°F is " + celsiusTemp + "°C");

var item1Price = 650;
var item2Price = 1000;
var item1Quantity = 2;
var item2Quantity = 1;
var shippingCharges = 250;
var totalCost = item1Price * item1Quantity + item2Price * item2Quantity + shippingCharges;
console.log("Total cost: " + totalCost);

var totalMarks = 500;
var obtainedMarks = 425;
var percentage = obtainedMarks / totalMarks * 100;
console.log("Percentage: " + percentage + "%");

var totalCurrency = 10 * 104.80 + 25 * 28;
console.log("Total Currency in PKR: " + totalCurrency);

var number = 5;
var result = ((number + 5) * 10) / 2;
console.log(result);

var currentYear = 2026;
var birthYear2 = 2009;
var age1 = currentYear - birthYear2;
var age2 = age1 - 1;
console.log("They are either " + age1 + " or " + age2 + " years old");

var radius = 5;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;
console.log("The circumference is " + circumference);
console.log("The area is " + area);

var favoriteSnack = "chocolate";
var currentAge = 17;
var maximumAge = 70;
var amountPerDay = 2;
var totalSnacks = (maximumAge - currentAge) * 365 * amountPerDay;
console.log("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maximumAge);

// Assignment 6
var numberValue = 10;
console.log("The value of a is: " + numberValue);
console.log("The value of ++a is: " + (++numberValue));
console.log("Now the value of a is: " + numberValue);
console.log("The value of a++ is: " + (numberValue++));
console.log("Now the value of a is: " + numberValue);
console.log("The value of --a is: " + (--numberValue));
console.log("Now the value of a is: " + numberValue);
console.log("The value of a-- is: " + (numberValue--));
console.log("Now the value of a is: " + numberValue);

var aa = 2, bb = 1;
var answer = --aa - --bb + ++bb + bb--;
console.log("a is " + aa);
console.log("b is " + bb);
console.log("result is " + answer);

var userName = prompt("Enter your name");
alert("Hello " + userName);

var table = prompt("Enter a number", "5");
if (table === "" || table === null) {
    table = 5;
}
table = Number(table);
for (var j = 1; j <= 10; j++) {
    console.log(table + " x " + j + " = " + table * j);
}

var subject1 = prompt("Enter first subject");
var subject2 = prompt("Enter second subject");
var subject3 = prompt("Enter third subject");
var total = 100;
var marks1 = Number(prompt("Enter marks in " + subject1));
var marks2 = Number(prompt("Enter marks in " + subject2));
var marks3 = Number(prompt("Enter marks in " + subject3));
var obtained = marks1 + marks2 + marks3;
var totalAll = total * 3;
console.log(subject1 + " Total: " + total + " Obtained: " + marks1);
console.log(subject2 + " Total: " + total + " Obtained: " + marks2);
console.log(subject3 + " Total: " + total + " Obtained: " + marks3);
console.log("Total Marks: " + totalAll);
console.log("Obtained Marks: " + obtained);
console.log("Percentage: " + obtained / totalAll * 100);

// Assignment 9-10
var city = prompt("Enter your city");
if (city.toLowerCase() === "karachi") {
    alert("Welcome to city of lights");
}

var gender = prompt("Enter your gender");
if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma’am");
}

var signalColor = prompt("Enter traffic signal color");
if (signalColor.toLowerCase() === "red") {
    alert("Must Stop");
} else if (signalColor.toLowerCase() === "yellow") {
    alert("Ready to move");
} else if (signalColor.toLowerCase() === "green") {
    alert("Move now");
}

var fuel = Number(prompt("Enter remaining fuel"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost2 = materialCost + laborCost;
if (totalCost2 === laborCost + materialCost) {
    alert("The cost equals");
}

if (true) {
    alert("True");
}
if (false) {
    alert("False");
}
if ("car" < "cat") {
    alert("car is smaller than cat");
}

var marksSubject1 = Number(prompt("Enter marks of subject 1"));
var marksSubject2 = Number(prompt("Enter marks of subject 2"));
var marksSubject3 = Number(prompt("Enter marks of subject 3"));
var totalMarks2 = Number(prompt("Enter total marks"));
var obtainedMarks2 = marksSubject1 + marksSubject2 + marksSubject3;
var percentage2 = obtainedMarks2 / totalMarks2 * 100;
var grade, remarks;

if (percentage2 >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage2 >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage2 >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

console.log("Total Marks: " + totalMarks2);
console.log("Marks Obtained: " + obtainedMarks2);
console.log("Percentage: " + percentage2 + "%");
console.log("Grade: " + grade);
console.log("Remarks: " + remarks);

var secretNumber = 7;
var guess = Number(prompt("Guess a number from 1 to 10"));
if (guess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}

var divisibleNumber = Number(prompt("Enter a number"));
if (divisibleNumber % 3 === 0) {
    alert("The number is divisible by 3");
}

var evenOdd = Number(prompt("Enter a number"));
if (evenOdd % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}

var temperature = Number(prompt("Enter temperature"));
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today’s Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

var firstNumber = Number(prompt("Enter first number"));
var secondNumber = Number(prompt("Enter second number"));
var operator = prompt("Enter operation +, -, *, / or %");

if (operator === "+") {
    alert(firstNumber + secondNumber);
} else if (operator === "-") {
    alert(firstNumber - secondNumber);
} else if (operator === "*") {
    alert(firstNumber * secondNumber);
} else if (operator === "/") {
    alert(firstNumber / secondNumber);
} else if (operator === "%") {
    alert(firstNumber % secondNumber);
}

// Assignment 12-13
var character = prompt("Enter a character");
var code = character.charCodeAt(0);

if (code >= 48 && code <= 57) {
    console.log("Number");
} else if (code >= 65 && code <= 90) {
    console.log("Uppercase letter");
} else if (code >= 97 && code <= 122) {
    console.log("Lowercase letter");
} else {
    console.log("Other character");
}

var integer1 = Number(prompt("Enter first integer"));
var integer2 = Number(prompt("Enter second integer"));

if (integer1 > integer2) {
    console.log(integer1 + " is larger");
} else if (integer2 > integer1) {
    console.log(integer2 + " is larger");
} else {
    console.log("Both integers are equal");
}

var inputNumber = Number(prompt("Enter a number"));
if (inputNumber > 0) {
    console.log("Positive number");
} else if (inputNumber < 0) {
    console.log("Negative number");
} else {
    console.log("Zero");
}

var vowel = prompt("Enter one character").toLowerCase();
var isVowel = vowel === "a" || vowel === "e" || vowel === "i" || vowel === "o" || vowel === "u";
console.log(isVowel);

var correctPassword = "12345";
var enteredPassword = prompt("Enter your password");
if (enteredPassword === "" || enteredPassword === null) {
    alert("Please enter your password");
} else if (enteredPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
console.log(greeting);

var time = Number(prompt("Enter time in 24 hour format"));
if (time >= 0 && time < 1200) {
    alert("Good morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good night!");
}

// Assignment 13-15
var students = [];
var studentsObject = new Array();
var stringArray = ["Ali", "Ahmed", "Sara"];
var numberArray = [10, 20, 30];
var booleanArray = [true, false, true];
var mixedArray = ["Hanzal", 17, true];

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
for (var q = 0; q < qualifications.length; q++) {
    console.log((q + 1) + ") " + qualifications[q]);
}

var studentNames = ["Michael", "John", "Tony"];
var studentScores = [320, 230, 480];
for (var s = 0; s < studentNames.length; s++) {
    console.log("Score of " + studentNames[s] + " is " + studentScores[s] + ". Percentage: " + studentScores[s] / 500 * 100 + "%");
}

var colors = ["Red", "Green", "Blue"];
console.log(colors);
var newBeginningColor = prompt("Which color do you want to add at beginning?");
colors.unshift(newBeginningColor);
console.log(colors);
var newEndColor = prompt("Which color do you want to add at end?");
colors.push(newEndColor);
console.log(colors);
colors.unshift("Yellow", "Pink");
console.log(colors);
colors.shift();
console.log(colors);
colors.pop();
console.log(colors);
var addIndex = Number(prompt("At which index do you want to add a color?"));
var addColor = prompt("Enter color name");
colors.splice(addIndex, 0, addColor);
console.log(colors);
var deleteIndex = Number(prompt("At which index do you want to delete color(s)?"));
var deleteCount = Number(prompt("How many colors do you want to delete?"));
colors.splice(deleteIndex, deleteCount);
console.log(colors);

var scores = [320, 230, 480, 120];
scores.sort(function(a, b) {
    return a - b;
});
console.log(scores);

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(1, 4);
console.log(selectedCities);

var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join("");
console.log(singleString);

var fifo = [];
fifo.push("keyboard", "mouse", "printer", "monitor");
console.log(fifo.shift());
console.log(fifo.shift());
console.log(fifo.shift());
console.log(fifo.shift());

var lifo = [];
lifo.push("keyboard", "mouse", "printer", "monitor");
console.log(lifo.pop());
console.log(lifo.pop());
console.log(lifo.pop());
console.log(lifo.pop());

var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
console.log(manufacturers);

// Assignment 17-20
var emptyMultiArray = [[], [], []];
var matrix = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]];
console.log(matrix);

for (var count = 1; count <= 10; count++) {
    console.log(count);
}

var tableNum = Number(prompt("Enter table number"));
var tableLength = Number(prompt("Enter table length"));
for (var t = 1; t <= tableLength; t++) {
    console.log(tableNum + " x " + t + " = " + tableNum * t);
}

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var f = 0; f < fruits.length; f++) {
    console.log(fruits[f]);
}

var counting = [];
for (var n = 1; n <= 15; n++) {
    counting.push(n);
}
console.log("Counting: " + counting.join(", "));

var reverseCounting = [];
for (var r = 10; r >= 1; r--) {
    reverseCounting.push(r);
}
console.log("Reverse counting: " + reverseCounting.join(", "));

var evenSeries = [];
for (var e = 0; e <= 20; e += 2) {
    evenSeries.push(e);
}
console.log("Even: " + evenSeries.join(", "));

var oddSeries = [];
for (var o = 1; o < 20; o += 2) {
    oddSeries.push(o);
}
console.log("Odd: " + oddSeries.join(", "));

var kiloSeries = [];
for (var k = 2; k <= 20; k += 2) {
    kiloSeries.push(k + "k");
}
console.log("Series: " + kiloSeries.join(", "));

var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var bakerySearch = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
var bakeryIndex = bakeryItems.indexOf(bakerySearch);
if (bakeryIndex !== -1) {
    alert(bakerySearch + " is available at index " + bakeryIndex + " in our bakery");
} else {
    alert("We are sorry. " + bakerySearch + " is not available in our bakery");
}

var A = [24, 53, 78, 91, 12];
var largest = A[0];
for (var x = 1; x < A.length; x++) {
    if (A[x] > largest) {
        largest = A[x];
    }
}
console.log("Largest number: " + largest);

var smallest = A[0];
for (var y = 1; y < A.length; y++) {
    if (A[y] < smallest) {
        smallest = A[y];
    }
}
console.log("Smallest number: " + smallest);

for (var five = 5; five <= 100; five += 5) {
    console.log(five);
}