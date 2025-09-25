// q1
function name(date) {
    document.write(date)
}
name(new Date())
// q2
function greetUser() {
    var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");
    var fullName = firstName + " " + lastName;
    document.write("Hello, " + fullName + "! Welcome.");
}
greetUser();
// q3
function num(pp1,pp2){
    var add=pp1+pp2;
    document.write(add)
}
num(+prompt("Enter First Addiction Number:"),+prompt("Enter Second Addiction Number:"))
// q4
function calculator(num1, num2, operator) {
  var result;
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 !== 0) {
        result = num1 / num2;
      } else {
        result = "Error! Division by zero.";
      }
      break;
    default:
      result = "Invalid operator!";
  }
  return result;
}
var number1 = +prompt("Enter first number:");
var number2 = +prompt("Enter second number:");
var op = prompt("Enter operator (+, -, *, /):");
var answer = calculator(number1, number2, op);
document.write("<h2>Result: " + answer + "</h2>");
// q5
function square(num) {
    return num * num;
}

var number = +prompt("Enter a number:");
var result = square(number);
document.write("<h2>Square: " + result + "</h2>");
// q6
function factorial(n) {
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

var num = +prompt("Enter a number:");
var ans = factorial(num);
document.write("<h2>Factorial: " + ans + "</h2>");
// q7
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + "<br>");
    }
}

var s = +prompt("Enter start number:");
var e = +prompt("Enter end number:");
counting(s, e);

// q8
function calculateHypotenuse(b, p) {
    function sq(x) {
        return x * x;
    }
    return Math.sqrt(sq(b) + sq(p));
}

var b = +prompt("Base:");
var p = +prompt("Perpendicular:");
document.write("Hypotenuse: " + calculateHypotenuse(b, p));
// q9
function a(w,h){
    var area=w*h
    document.write("The area of rectangle is:- ",area,"cm<sup>2</sup>")
}
a(+prompt("Enter width for area of rectangle:-"),+prompt("Enter hieght for area of rectangle:-"))
// q10
function isPalindrome(str) {
    var clean = str.toLowerCase();
    var reversed = "";
    for (var i = clean.length - 1; i >= 0; i--) {
        reversed += clean[i];
    }
    return clean === reversed;
}

var text = prompt("Enter a word:");
if (isPalindrome(text)) {
    document.write(text + " is a palindrome");
} else {
    document.write(text + " is not a palindrome");
}
// q11
function capitalizeWords(str) {
    var words = str.split(" ");
    for (var i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}

var text = prompt("Enter a sentence:");
document.write(capitalizeWords(text));
// q12
function findLongestWord(str) {
    var words = str.split(" ");
    var longest = words[0];
    for (var i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
var text = prompt("Enter a sentence:");
document.write("Longest word: " + findLongestWord(text));
// q13
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++;
        }
    }
    return count;
}

var text = prompt("Enter a string:");
var ch = prompt("Enter a letter to count:");
document.write("Occurrences of '" + ch + "': " + countLetter(text, ch));
// q14
var r1=+prompt("Enter radius of circle for circumfrence and area of circle:-")
function calcCircumference(){
    var circum=2*3.12*r1
    document.write("Circumference is: ",circum,"cm","<br>")
}
calcCircumference()
function calcArea(){
    var circum2=3.14*(r1*r1)
    document.write("Area is: ",circum2,"cm","<sup>2</sup><br>")
}
calcArea()
// q15
function power(a, b) {
  var result = 1;
  for (var i = 0; i < b; i++) {
    result *= a;
  }
  document.write("Result: " + result);
}
power(2, 3);
// q16
function checkLeapYear(year) {
  var code = 0;
  code += (year % 4 === 0) ? 1 : 0;
  code += (year % 100 !== 0) ? 2 : 0;
  code += (year % 400 === 0) ? 4 : 0;

  switch (code) {
    case 3:
    case 5:
    case 7:
      document.write(year + " is a leap year");
      break;
    default:
      document.write(year + " is not a leap year");
  }
}

var input = prompt("Enter a year:");
checkLeapYear(parseInt(input));
// q17
function calculateS(a, b, c) {
  return (a + b + c) / 2;
}

function calculateArea(a, b, c) {
  var s = calculateS(a, b, c);
  var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  document.write("Area of triangle: " + area);
}

var a = parseFloat(prompt("Enter side a:"));
var b = parseFloat(prompt("Enter side b:"));
var c = parseFloat(prompt("Enter side c:"));
calculateArea(a, b, c);
// q18
function getAverage(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

function getPercentage(m1, m2, m3) {
  return ((m1 + m2 + m3) / 300) * 100;
}

function mainFunction() {
  var m1 = parseFloat(prompt("Enter marks for subject 1:"));
  var m2 = parseFloat(prompt("Enter marks for subject 2:"));
  var m3 = parseFloat(prompt("Enter marks for subject 3:"));
  var avg = getAverage(m1, m2, m3);
  var perc = getPercentage(m1, m2, m3);
  document.write("Average: " + avg + "<br>");
  document.write("Percentage: " + perc + "%");
}

mainFunction();
// q19
function customIndexOf(text, char) {
  var i = 0;
  while (i < text.length) {
    if (text[i] === char) {
      return i;
    }
    i++;
  }
  return -1;
}

var str = prompt("Enter a string:");
var ch = prompt("Enter a character to find:");
var result = customIndexOf(str, ch);
document.write("Index of '" + ch + "' is: " + result);
// q20
function removeVowels(sentence) {
  var result = "";
  var i = 0;
  while (i < sentence.length) {
    var ch = sentence[i].toLowerCase();
    switch (ch) {
      case "a":
      case "e":
      case "i":
      case "o":
      case "u":
        break;
      default:
        result += sentence[i];
    }
    i++;
  }
  document.write("Without vowels: " + result);
}

var input = prompt("Enter a sentence (max 25 characters):");
removeVowels(input);
// q21
function isVowel(ch) {
  switch (ch.toLowerCase()) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      return true;
    default:
      return false;
  }
}

function countDoubleVowels(text) {
  var count = 0;
  var i = 0;
  while (i < text.length - 1) {
    var first = text[i];
    var second = text[i + 1];
    if (isVowel(first) && isVowel(second)) {
      count++;
    }
    i++;
  }
  document.write("Double vowels found: " + count);
}

var input = prompt("Enter a sentence:");
countDoubleVowels(input);
// q22
function toMeters(km) {
  return km * 1000;
}

function toFeet(km) {
  return km * 3280.84;
}

function toInches(km) {
  return km * 39370.1;
}

function toCentimeters(km) {
  return km * 100000;
}

var distance = parseFloat(prompt("Enter distance in kilometers:"));
document.write("Meters: " + toMeters(distance) + "<br>");
document.write("Feet: " + toFeet(distance) + "<br>");
document.write("Inches: " + toInches(distance) + "<br>");
document.write("Centimeters: " + toCentimeters(distance));
// q23
function calculateOvertime(hoursWorked) {
  var overtimeHours = hoursWorked - 40;
  var pay = 0;
  if (overtimeHours > 0) {
    pay = overtimeHours * 12;
  }
  document.write("Overtime pay: Rs. " + pay);
}

var hours = parseInt(prompt("Enter total hours worked:"));
calculateOvertime(hours);
// q24
var amount = +prompt("Enter amount to withdraw (multiple of 10):");
if (isNaN(amount) || amount <= 0 || amount % 10 !== 0) {
    document.write("Please enter a valid positive amount in multiples of 10.");
} else {
    var hundreds = Math.floor(amount / 100);
    var rem = amount % 100;
    var fifties = Math.floor(rem / 50);
    rem = rem % 50;
    var tens = Math.floor(rem / 10);
    document.write("Number of 100 notes: " + hundreds + "<br>");
    document.write("Number of 50 notes: " + fifties + "<br>");
    document.write("Number of 10 notes: " + tens + "<br>");
}