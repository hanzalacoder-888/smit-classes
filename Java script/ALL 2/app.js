// Assignment 21-25
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName + " " + lastName;
console.log("Hello " + fullName);

var mobileModel = prompt("Enter your favorite mobile phone model");
console.log("My favorite phone is: " + mobileModel);
console.log("Length: " + mobileModel.length);

var word = "Pakistani";
console.log(word.indexOf("n"));

var helloWorld = "Hello World";
console.log(helloWorld.lastIndexOf("l"));

console.log(word.charAt(3));

var first = prompt("Enter your first name");
var last = prompt("Enter your last name");
var joinedName = first.concat(" ", last);
console.log("Hello " + joinedName);

var hyderabad = "Hyderabad";
console.log(hyderabad.replace("Hyder", "Islam"));

var message = "Ali and Sami are best friends. They play cricket and football together.";
console.log(message.replace(/and/g, "&"));

var numberString = "472";
var convertedNumber = Number(numberString);
console.log(numberString);
console.log(typeof numberString);
console.log(convertedNumber);
console.log(typeof convertedNumber);

var userInput = prompt("Enter any text");
console.log(userInput.toUpperCase());

var titleInput = prompt("Enter any text");
var titleCase = titleInput.toLowerCase().split(" ");
for (var i = 0; i < titleCase.length; i++) {
    titleCase[i] = titleCase[i].charAt(0).toUpperCase() + titleCase[i].slice(1);
}
console.log(titleCase.join(" "));

var num = 35.36;
var numString = num.toString().replace(".", "");
console.log(numString);

var userName = prompt("Enter username");
if (userName.indexOf("@") !== -1 || userName.indexOf(".") !== -1 || userName.indexOf(",") !== -1 || userName.indexOf("!") !== -1) {
    alert("Please enter a valid username");
}

var foodItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var foodSearch = prompt("Enter an item to search").toLowerCase();
if (foodItems.indexOf(foodSearch) !== -1) {
    alert(foodSearch + " is available");
} else {
    alert(foodSearch + " is not available");
}

var password = prompt("Enter password");
var hasLetter = /[a-zA-Z]/.test(password);
var hasNumber = /[0-9]/.test(password);
var startsWithNumber = /^[0-9]/.test(password);
if (password.length < 6 || !hasLetter || !hasNumber || startsWithNumber) {
    alert("Please enter a valid password");
}

var university = "University of Karachi";
var universityArray = university.split(" ");
for (var j = 0; j < universityArray.length; j++) {
    console.log(universityArray[j]);
}

var lastInput = prompt("Enter any word");
console.log(lastInput.charAt(lastInput.length - 1));

var sentence = "The quick brown fox jumps over the lazy dog";
var lowerSentence = sentence.toLowerCase();
var theCount = lowerSentence.match(/the/g).length;
console.log("There are " + theCount + " occurrence(s) of the word 'the'");

// Assignment 26-30
var positiveFloat = Number(prompt("Enter a positive number"));
console.log("Number: " + positiveFloat);
console.log("Round off value: " + Math.round(positiveFloat));
console.log("Floor value: " + Math.floor(positiveFloat));
console.log("Ceil value: " + Math.ceil(positiveFloat));

var negativeFloat = Number(prompt("Enter a negative floating point number"));
console.log("Number: " + negativeFloat);
console.log("Round off value: " + Math.round(negativeFloat));
console.log("Floor value: " + Math.floor(negativeFloat));
console.log("Ceil value: " + Math.ceil(negativeFloat));

var absoluteNumber = Number(prompt("Enter a number"));
console.log("Absolute value: " + Math.abs(absoluteNumber));

var dice = Math.floor(Math.random() * 6) + 1;
console.log("Random dice value: " + dice);

var coin = Math.floor(Math.random() * 2);
if (coin === 0) {
    console.log("Heads");
} else {
    console.log("Tails");
}

var randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber);

var weightInput = prompt("Enter your weight");
var weight = parseFloat(weightInput);
console.log("Your weight is " + weight + " kg");

var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = Number(prompt("Enter a number between 1 and 10"));
if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the correct number");
}

// Assignment 31-34
var currentDate = new Date();
console.log(currentDate);

var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = new Date().getMonth();
alert(monthNames[currentMonth]);

var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var currentDay = new Date().getDay();
alert(days[currentDay].slice(0, 3));

if (currentDay === 0 || currentDay === 6) {
    alert("It’s Fun day");
}

var todayDate = new Date().getDate();
if (todayDate < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

var minutesSinceEpoch = new Date().getTime() / (1000 * 60);
console.log(minutesSinceEpoch);

var currentHour = new Date().getHours();
if (currentHour < 12) {
    alert("Its AM");
} else {
    alert("its PM");
}

var laterDate = new Date(2020, 11, 31);
console.log(laterDate);

var ramadanStart = new Date("June 18, 2015");
var todayForRamadan = new Date();
var daysPassed = Math.floor((todayForRamadan - ramadanStart) / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan 2015");

var referenceDate = new Date();
var beginning2015 = new Date("January 1, 2015");
var secondsElapsed = Math.floor((referenceDate - beginning2015) / 1000);
console.log(secondsElapsed);

var currentDateTime = new Date();
var currentHours = currentDateTime.getHours();
currentDateTime.setHours(currentHours + 1);
console.log(currentDateTime);

var hundredYearsBack = new Date();
hundredYearsBack.setFullYear(hundredYearsBack.getFullYear() - 100);
alert(hundredYearsBack);

var userAge = Number(prompt("Enter your age"));
var birthYear = new Date().getFullYear() - userAge;
console.log("Your birth year is " + birthYear);

var customerName = prompt("Enter customer name");
var units = Number(prompt("Enter number of units"));
var chargesPerUnit = Number(prompt("Enter charges per unit"));
var lateSurcharge = Number(prompt("Enter late payment surcharge"));
var netAmount = units * chargesPerUnit;
var grossAmount = netAmount + lateSurcharge;

console.log("Customer Name: " + customerName);
console.log("Current Month: " + monthNames[new Date().getMonth()]);
console.log("Number of Units: " + units);
console.log("Charges per Unit: " + chargesPerUnit.toFixed(2));
console.log("Net Amount Payable: " + netAmount.toFixed(2));
console.log("Late Payment Surcharge: " + lateSurcharge.toFixed(2));
console.log("Gross Amount Payable: " + grossAmount.toFixed(2));