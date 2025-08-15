/*
  string methods

  1. substring() - It is similar to the sliceAt().
  2. trim() - method removes whitespace from both sides of a string.
  3. padStart() - method pads a string from the start.
  4. padEnd() - method pads a string from the end.
*/

// substring()
let str = "Apple, Banana, Kiwi";
let part = str.substring(7, 13);
console.log(part);

// trim()
let text1 = "      Hello World!      ";
let text2 = text1.trim();
console.log(text2);

// padStart()
let text3 = "5";
let padded1 = text3.padStart(4,"1");
console.log(padded1);

// padEnd()
let text4 = "5";
let padded2 = text4.padEnd(4,"0");
console.log(padded2);

/*
  Other Operators in JS

    1. Assignment operators - assign values to JavaScript variables.
       a. 

    2. Comparison Operators
       a. equ    (==).
       b. equal value and equal type (===).
       c. not equal (!=)
       d. not equal value and equal type (!==).
       e. Greater than (>)
       f. greater than or equal to (>=)
       g. less than or equal to (<=)
*/

// equal-to operator (==)

let x = 5
console.log(x == 8);

console.log(x == "5");

console.log(x == 5);

// equal value and equal type (===)

console.log(x === 5);

console.log(x === "5");

//  not equal (!=)

console.log(x != 8);

// not equal value and equal type (!==)

console.log(x !== 5);

console.log(x !== "5");

console.log(x!== 8);

// Greater than (>)

console.log(x > 8);

// less than (<)

console.log(x < 8);

// greater than or equal to (>=)

console.log(x >= 8);

// less than or equal to (<=)

console.log(x <= 8);


/*This week's assignment:

Comparison Operators
1. Write a JavaScript program that compares two numbers and determines which one is greater.
2. Use comparison operators to check if a variable age is greater than or equal to 18.
3. Write a conditional statement that checks if a string name is equal to "John". Ternary operator

Logical Operators
1. Write a JavaScript program that uses logical operators to check if a user is eligible for a loan based on their credit score and income.
2. Use logical operators to validate a user's input for a registration form.
3. Write a conditional statement that checks if a user is an admin or a moderator.

Template Literals
1. Use template literals to create a greeting message that includes a user's name.
2. Write a JavaScript program that uses template literals to format a user's address.
3. Use template literals to create a dynamic URL based on user input.

You need to learn how to use window.prompt before you can do the template literal assignment. */
// Comparison operators

// Greater than operator
let a = 10;
let b = 20;
console.log(a > b);

// Greater than or equal to operator
let age = 21
console.log(age >= 18);

let Name = "john";
console.log(Name === "john");

// Logical operators

let creditScore = 700;
let income = 40000;

creditScore >= 700 && income >= 35000 ? console.log("You are eligible for the loan") : console.log("You are not eligible for the loan");
;


// if (creditScore >= 650 && income >=30000) {
//   console.log("Eligible for loan.");
// } else {
//   console.log("Not eligible for loan");
// }

// let username = "user123";
// let password = "pass123";
// if (username !== ""&& password !=="") {
//   console.log("Registration complete."); 
// } else {
//   console.log("Please fill in all fields.");
// }

// let role = "admin"
// if (role === "admin" || role === "moderator") {
// console.log("Access granted.");
// } else {console.log("Access denied");
// }

// template literals

// let userName = window.prompt("Enter your name:");
// let greeting = `Hello, ${userName}! Welcome to our site.`
// console.log(greeting);


// let street = window.prompt("Enter your street:");
// let city = window.prompt("Enter your city:");
// let postalCode = window.prompt("Enter your postal code:");

// let fullAddress = `Your address is: ${street}, ${city}, ${postalCode}.`;
// console.log(fullAddress);


// let userId = window.prompt("Enter your userID:");
// let profileURL = `https://example.com/user/${userId}`;
// console.log(`Your profile link: ${profileURL}`);

/* Write a conditional statement that checks a student's score.

If the student scores 39 and below, they get an F, if they score 40 - 45, they get an E. If they score 46 - 49,
they get a D. If they score from 51 - 59, they get a C. If they score from 60 - 69, they get a B. If they score
from 70 - 89, they get an A and from 90 - 100, they get A+. There should be an else statement that says 
"Your score is not valid". 
 Display the grade in the console.*/
   let score = "67";
   let grade;
 
   if (score <= 39) {
     grade = 'F';
   } else if (score >= 40 && score <= 45) {
     grade = 'E';
   } else if (score >= 46 && score <= 49) {
     grade = 'D';
   } else if (score >= 50 && score <= 59) {
     grade = 'C';
   } else if (score >= 60 && score <= 69) {
     grade = 'B';
   } else if (score >= 70 && score <= 89) {
     grade = 'A';
   } else if (score >= 90 && score <= 100) {
     grade = 'A+';
   } else {
     grade = 'Your score is not valid';
   }
 
  console.log("grade:", grade);

  // Assignment:
  //       Learn about the pop(), push(), shift(), unshift() methods in array and use them.
  
  // pop() method
  const fruits = ["Banana", "Orange", "Apple", "Mango"];
  fruits.pop()
  console.log(fruits);
  
  // Push() method
  fruits.push("Kiwi");
  console.log(fruits);

  // shift() method
  fruits.shift();
  console.log(fruits);
 
  // unshift() method
  fruits.unshift("Lemon");
  console.log(fruits);
  
  // Go and learn about Object methods like how to freeze, seal, how to get entries, keys and values.
  //  And also learn about loops in JS. 

// object.freeze()
  const person = {name: "Alice"};
  Object.freeze(person);
  person.name = "Bob"; //No effect
  person.age = 25;     //No effect
  console.log(person); // {name: "Alice"}

// Object.seal()
   const user123 = {name: "John"};
   Object.seal(user123); 
   user123.name = "Jane"   //Works
   user123.age = 30;         //Fails
   delete user123.name;      //Fails
   console.log(user123);  // {name: "Jane"}

//Object.entries
  const data = { a: 1, b: 2};
  Object.entries(data);
  console.log(data); // {a: 1, b: 2 }

// Object.keys()
   const keys = {a: 1, b: 2 };
   console.log(Object.keys(keys)); // ["a", "b"]

// Object.values()
  const values = {a: 1, b: 2};
  console.log(Object.values(values)); //[1, 2]
  
   
  /*
   Loops in JS
    1. for Loop
    2. for...of Loop
    3. for...in Loop
    4. while Loop
    5. do...while Loop
  */

  // for Loop
   for (let i = 0; i < 5; i++) {
    console.log(i);
   }
  
  // for...of Loop
    const arr = [10, 20, 30];
    for (let value of arr) {
      console.log(value);
    }

  // for...in Loop
    const user = {name: "Sam", age: 30};
    for (let key in user) {
      console.log(key, user[key]);
    }
  // while Loop
     let i = 0;
     while (i < 3){
      console.log(i);
      i++
     }
  // do...while Loop
    let y = 0;
    do {
      console.log(y);
      i++
    } while (i < 3)

  // Arrow function to return the square of a number
  const square = (x) => x * x;
  console.log("Square of 5:",
  square(5)); // returns 25


  // Function to return the sum of an array of numbers
  function sumArray(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
  }
  console.log("Sum of array [1, 2, 3, 4, 5] =",
    sumArray([1, 2, 3, 4, 5]
  )); //returns 15

  // Function to return the full name from an object
  function getFullName(person) {
    return `${person.firstName} ${person.lastName}`;
  }
  console.log("Full name:",
    getFullName({ firstName: "john",
    lastName:"Doe"})); //returns John Doe
  
  
const newUser = {firstName: "Promise",
  lastName:"Adewumi",
}

console.log(getFullName(newUser));

/*
 Reduce() method
  It is used for:
   1. summing array.
   2. Multiplying an array. 
   3. Flattening an array.
   4. Grouping objects.
   5. Counting occurrences.
*/
// 1. Summing an array
const numb = [1, 2, 3, 4, 5];
const sum = numb.reduce((a, b) => a + b, 0);
console.log(sum); // returns: 15

// 2. Multiplying an array
const numbers = [1, 2, 3, 4, 5];
const product = numbers.reduce((a, b) => a * b, 1);
console.log(product); // returns: 120

// 3. Flattening an array
const nestedArray = [[1, 2], [3, 4], [5, 6]];
const flatArray = nestedArray.reduce((a, b) => a.concat(b), []);
console.log(flatArray); // returns: [1, 2, 3, 4, 5, 6]

// 4. Grouping objects
const people = [
  { name: 'John', age: 25 },
  { name: 'Jane', age: 25 },
  { name: 'Bob', age: 30 },
];
const groupedPeople = people.reduce((acc, person) => {
  const ageGroup = acc[person.age] || [];
  return { ...acc, [person.age]: [...ageGroup, person] };
}, {});
console.log(groupedPeople);
// returns: { 25: [{ name: 'John', age: 25 }, { name: 'Jane', age: 25 }], 30: [{ name: 'Bob', age: 30 }] }

// 5. Counting occurrences
const fruitCount = ['apple', 'banana', 'apple', 'orange', 'banana', 'banana'];
const fruitCounts = fruitCount.reduce((acc, fruit) => {
  return { ...acc, [fruit]: (acc[fruit] || 0) + 1 };
}, {});
console.log(fruitCounts);
// returns: { apple: 2, banana: 3, orange: 1 }


