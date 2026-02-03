// Variables
// Data types
// Operators
// Conditional statements
// Loops
// Functions
// Arrow functions
// Arrays
// Call backs

/*

Node js - Run time env

Download Node js and install
check after installation (win - cmd - node --version and npm -v)

Package Managers - NPM(default) and Yarn - these are used for managing the js dependencies (install, manage
and share JS libraries) and running the scripts (ex: npm start, npm run etc)

js intro

Dynamically typed - The data type of the variable is decided at run-time
Interpreted language - it executes the code line by line.
Single-threaded - executes one task at a time.
EventDriven - JS can respond to user actions (clicks, keystrokes) in real-time.
Asynchronous - JS can handle tasks like fetching data from servers without freezing the user interface.
////////////////////////////////////////////////////////////////////////////////////////////////////////

JS Variables

let, var, const - variable type is determined at runtime
var - function scoped, can be accessed outside thhe block, can be redeclared in same scope, can be hoisted
let, const - block scoped, cannot be redeclared in same scope, cannot be changed, cannot be hoisted

hoisting - JS moves the declarations of variables, functions, and classes to the top of their scope during the compilation phase. 
var age = 20;
const isDev = false
let name = 'varun'
const id = 'EMP1212'
function any(){
    if(true){
        var var1 = 'this is var'
        let var2 = 'this is let'    
    }
    console.log(var1)
    console.log(var2)
}
any()

JS Datatypes (Primitive and Non-Primitive)
PRIMITIVE - 
Numbers - includes integers and floating point numbers
let age = 25
const accuracy = 99.4

String - can use single or double quotes ('' or "")
let name = 'varun'
const role = "QA"
let temp = `${name} belongs to ${role}` //template literals - can also use back-ticks(``) to embed variables with $ 

access - can access a char in string using [] or charAt(index)
name.length
name+role // conactenating two strings
name.substring(startIndex, endIndex)
name.toUpperCase()
name.toLowerCase()
name.indexOf('char or a substring of parent string') // returns -1 if not present
name.replace(whatToReplace, replaceWithWhat)
name.trim() // remove leading and trailing white spaces

Boolean - true or false
let bool1 = true;
const bool2 = false;

null
const var1 = null;
if (var1) {
    console.log('var1 is not null');
} else {
    console.log('var1 is null');
}

undefined - any variable declared but not assigned a value is assigned undefined automatically
let students;
console.log(students)

NON_PRIMITIVE - 
Arrays - ordered collection of values (same or different datatype)
let fruits = ['apple','banana','orange',1,2,3]

Objects - key value pairs
let studentDetails = {name: "Varun", exp : 3.5, role : 'QA'}
console.log(studentDetails.exp)

function - block of reusable code, which can be called to perform a specific task and return some value
function adder(a,b){
    return a+b;
}

Date Object - used to work with dates and times
let today = new Date();
console.log(today); // will log todays date and current time

TYPE CONVERSION
Non string to String - can use String(value) or variable.toString() to convert to String datatype
let id = 3619
console.log(typeof id);
console.log(typeof String(id))
console.log(typeof id.toString())

to Number - can us Number(value), if the string is non number it will return Nan(Not a Number)
let id = '3619'
console.log(typeof id);
console.log(typeof Number(id))
console.log(Number('varun')) //NaN

TYPE COERCION
when used (+) operator - When any string or non-string value is added to a string, 
it always converts the non-string value to a string implicitly.
when using other arithmetic operators (-,*,/,%) - all the values that are not numbers are converted into the number data type, 
as these operations can be performed between numbers only

OPERATORS
Arithmetic operators - mathematical calculations and string additions
const sum = 5 + 3; // Addition
const diff = 10 - 2; // Subtraction
const p = 4 * 2; // Multiplication
const q = 8 / 2; // Division
console.log(sum, diff, p, q);

Assignment operators - can assign value to variables
let n = 10;
n += 5;
n *= 2;
console.log(n);

Comparision operators - 
Equality - (==) Checks whether the values are equal (wont check datatype equality, type coercion is done)
Inequality - (!=) Checks the inequality of two values
Strict Equality - (===) Checks equality of two values with datatype equality
Strict Inequality - (!==) Checks Inequality of two values with datatype equality
(>,>=,<,<=)

Logical operators - 
Logical AND (&&) - if the two operands are true, returns true, if one or both are false, returns false
if(10>5 && 5>2){
    console.log("AND check")
}
Logical OR (||) - if either of the operand is true, returns true, if both false, returns false
if(10<5 || 5>2){
    console.log("OR check")
}
Logical NOT (!) - Returns the inverse of the operand (if true returns false, if false returns true)
let res = (15>5)
console.log(res)
console.log(!res)

Unary operator - works on single operand like incrementing, decrementing etc (++ and --)
let x = 10
x++
console.log(x)

Ternary Operator - shortcut for simple if-else statements
syntax : 
let variableName = (condition here) ? "if true" : "if false" ;
let marks = 50;
let res = (marks > 60) ? "Pass" : "Fail"
console.log(res)

Bitwise, BigInt, comma, Relational

CONDITIONAL STATEMENTS
if - if condition is true, code inside the if block is executed, else will be skipped
if(10 == (20/2)){
    console.log("inside if block")
}
console.log("outside if block")

if-else - if condition is true, code in if block is executed, else code in else block is executed
if(10 == (20/2)){
    console.log("inside if block")
}
else{
    console.log("inside else block")
}
nested-if - its an if block inside an if block
if(cosdition 1){
    if(consition 2){
        console.log('inside nested if block')
    }
} 
if-else-if ladder - 
if(con 1){
}
else if(con2){
}
else if(con 3){
}
else{
}

Switch statement - alternate to if-else-if, more readable
let exp = 3;
switch(exp){
    case 1:
        console.log("fresher")
        break
    case 2:
        console.log("junior")
        break
    case 3:
        console.log("senior")
        break
    default:
        console.log("no match")
}
use switch as somewhat like if else, with conditons
switch(true){
    case (10>10):
        console.log(1)
        break;
    case (10<10):
        console.log(2)
        break;
    case (10==10):
        console.log(3)
        break
}

LOOPS
for loop - executed a block of code repeatedly, has 3 parts (initialization, condition, increment/decrement) 
for(let i=0; i<+10; i++){
    console.log(i)
}
for (let i=0,j=0; i,j<10; i++,j++){
    console.log(`${i} : ${j}`)
}
while loop - executes a block of code until the condition is true, exits if condition becomes false
let num = 10
while(num!=0){
    console.log(num)
    num--
}
for..in loop - mainly used to itereate over the properties of an object
let car = {make: "Toyota", model: "Corolla", year: 2020};
for(let key in car){
    console.log(key)
    console.log(" "+car[key])
}
for..of loop - Works for iterable objects such as arrays, strings, maps, sets etc
let fruits = ['apple','banana','orange',1,2,3]
for(let item of fruits){
    console.log(item)
}
let name = "varun"
for(let item of name){
    console.log(item)
}

do..while loop : first do block is executed and then while condition is checked to continue or exit
do{
    statements to execute
}while(condition)

continue and break statements: 
break : it is used to exit the loop or 'jump out' of the loop and continue execution after the loop
ex : break out of switch statement
continue : it is used to skip a part of the loop or 'jump over' the loop and continue execution of the loop
for(let i=1; i<50; i++){
    if(i%2 == 0){
        continue;
    }
    console.log(i) //prints odd numbers
}

forEach loop : it is also used to iterate over arrays but uses a function on each item of array
cannot exit the loop unlike for loop where we can use break to exit the loop
let fruits = ['apple','banana','orange',1,2,3]
fruits.forEach((fruit,index) => {
        console.log(`fruit : ${fruit} , index : ${index}`)
    })

Entry Controlled loops: In this type of loop, the test condition is tested before entering the loop body. 
For Loop and While Loops are entry-controlled loops.
Exit Controlled Loops: In this type of loop the test condition is evaluated at the end of the loop body.
Therefore, the loop body will execute at least once, even if the test condition is true or false

try, catch , throw and finally - used for error handling, ensures code runs after error handling
try{
    code to check for errors
    throw new Error("custom error message")
}
catch(e){
    handle the errors and display them
    console.log(e)
}
finally{
    this is executed irrespective of the errors occured
    console.log("this is finally block")
}

FUNCTIONS
Functions are reusable blocks of code to perform specific tasks 
Can take parameters, process them and return something

function adder(a,b){  //a,b are function parameters
    return(a+b)       //computing the sum and returning it
}
let num1 = 2
let num2 = 3
console.log(`Sum of ${num1} and ${num2} is ${adder(num1,num2)}`) // calling the function

/Usage in Test Automation

function validateResponseCode(actual , expected){
    if(actual === expected ){
        console.log("Test passed")
    }else {
        console.log("Test Failed")
    }
}
actual = "Checkout"
expected = "Checkoutabc"
validateResponseCode(actual,expected)

Function Expression - its function declaration without name, it can be stored in a variable assignment
const varName = function(parameters){
    code to run
    reutrn valueToReturn
}
usage :
const multiply = function(a,b){
    return a*b
}
console.log(multiply(3,4))

Arrow Functions - 
const functionName = (parameters) => expression to evaluate

const adder = (a,b,c) => a+b+c
console.log(adder(10,10,10))

Callback function - passing a function as argument to another function
function processUserInput(abc) {
    let name = "Varun"
    abc(name)
}
function greet(name){
    console.log(`Hello , My name is ${name}`)
}
processUserInput(greet)

passing a function to setTimeout() method
setTimeout(function () {
    console.log("Welcome to GeeksforGeeks!");
}, 2000);

the function will be executed after the given timeout

Anonymous functions - these are functions without a name
const startingMsg = () => console.log("Starting the execution");
const startingMsg1 = function(){console.log("Starting the execution")}
startingMsg()
startingMsg1()

const adder = (a,b) => a+b
console.log(adder(2,3))

Rest Parameter - rest parameter allows function to accept any number of arguments as an array
function flexAdder(...numbers){
    let sum = 0;
    for(let i of numbers){
        sum+=i;
    }
    return sum
}
console.log(flexAdder(1,1))
console.log(flexAdder(1,1,1))
console.log(flexAdder(1,1,1,1))


ARRAYS - they are data structure that stores multiple values of similar or different data types
as an ordered list. The items can be accessed with index. Index is like numbering each value, starts from 0
const nums = [1,2,3,4,5]
const fruits = ['apple','banana','orange']
const mixedArr =  ['varun','puppala',{id:3619},true,1,2]
console.log(mixedArr[2].id)
const nestArr = [[1,3],[1,4],["varun","puppala"]] 

creating
1) using array literal []
let arr1 = []
2) using new keyword
let arr2 = new Array(1,2,3)

operations
Accessing - arrayName[index]
modifying - can modify an element at an index
arr1[index] = new value  
indexOf - gives the index of a value in array, if not present returns -1
arr1.indexOf(value)
push - adds an element in the end of array
arr1.push(value)
pop - removes and returns last element of an array
arr1.pop()
shift - removes and returns first element of an array
arr1.shift()
unshift - adds an element in the starting of an array
arr1.unshift(value)
length - returns the length of an array, can be used to use for loop over array 
arr1.length
concat - used to join two arrays
let newArr = arr1.concat(arr2)
toString - converts array to string
arr1.toString()

Iterating over arrays
let numbers = [1,2,3,4,5]
console.log(numbers.length)
for(let i=0; i<numbers.length; i++){
    console.log(`index : ${i} , value : ${numbers[i]}`)
}
numbers.forEach((i) => console.log(i*2))

Array map() - creates a new array by calling specific function on each elemet of parent array
let numbers = [1,2,3,4,5]
let newArr = numbers.map((i) => i*2)
let newArr1 = newArr.map(function(x){return x/2})
console.log(numbers)
console.log(newArr)
console.log(newArr1)

Array filter() - creates new array by filtering based on the conndition in the argument function
let numbers = [1,2,3,4,5]
function evenChecker(i){
    if(i%2 == 0){
        return true
    }
}
let newArr = numbers.filter(evenChecker)
let newArr1 = numbers.filter((num) => num%2 == 0)
console.log(numbers)
console.log(newArr)
console.log(newArr1)

Array flat() - creates a new array flattening the parent nested array
let arr = [[11, 89], [23, 7], 98];
let flatted = arr.flat();
console.log(flatted);

Array every() - checks if every element satisfies a condition based on argument function, returns true else false
*/