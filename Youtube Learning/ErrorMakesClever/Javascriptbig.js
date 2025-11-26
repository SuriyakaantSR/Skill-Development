var a = 10
var b = 20
var c = a + b;
console.log(c)

// using var for global scope
{
    var d = 30
}

console.log(d)

// using let for private scope
{
    let e = 40
    console.log(e)
}
// console.log(e) // This will throw an error since e is not defined outside the block

// using const for constant value
const f = 50
console.log(f)

// g = 60 // This will throw an error since f is a constant
const g = 50
//g = 60
console.log(g)

//exercise 1
var price = 60000;
var Product = "IPhone 13";
var tax = 0.18;
console.log("Product: " + Product);
console.log("Total Prices: " + price + tax);

//exercise 2
var FruitName = "Apple";
var Count = 5;
var Price = 100;
var Total = Count * Price;
console.log("Fruit: " + FruitName);
console.log("Total Price: " + Total);

//Operators
//increment and decrement operators
var a = 10;
a++
console.log(a); //11
var b = 10;
b--
console.log(b); //09
//Primitive DataTypes in JavaScript
console.log(typeof "Hello World"); //string
console.log(typeof 100); //number
console.log(typeof true); //boolean
console.log(typeof undefined);  //undefined
console.log(typeof [1, 2, 3, 4, 5]); //object (arrays are of type object in JavaScript)
console.log(typeof null); //object (this is a known quirk in JavaScript)
console.log(typeof function() {}); //function
//Non-Primitive DataTypes in JavaScript
console.log(typeof {name: "John", age: 30}); //object
// Arrays
var fruits = ["Apple", "Banana", "Orange"];
console.log(fruits); //["Apple", "Banana", "Orange"]
console.log(typeof fruits); //object
//Javascript Function

function hi()
{
    console.log("Hello, World!");
}
hi(); // Calling the function to execute its code

//Example 1: Function with parameters
function samsung()
{
    console.log("This is a Samsung phone.");
}
samsung(); // Calling the function

function Iphone()
{
    console.log("This is an Iphone phone.");
}
Iphone(); // Calling the function

function OnePlus()
{
    console.log("This is a OnePlus phone.");
}
OnePlus(); // Calling the function

function GooglePixel()
{
    console.log("This is a Google Pixel phone.");
}
GooglePixel(); // Calling the function

var factor =  "Vijay";
var fplayer = "Dhoni";
var fmovie = "Anbe Sivam";
console.log(`My favorite player is ${fplayer}`);
console.log(`My favorite actor is ${factor}`);
console.log(`My favorite movie is ${fmovie}`);
// common method to print the values
console.log("My favorite player is " + fplayer);
console.log("My favorite actor is " + factor);
console.log("My favorite movie is " + fmovie);

// using function to print the values
function printFavorites()
{   
    console.log(`My favorite player is ${fplayer}`);
    console.log(`My favorite actor is ${factor}`);
    console.log(`My favorite movie is ${fmovie}`);
}
printFavorites();

// function with parameters to print the values 

//parameters
function add(a,b) {
    console.log("The sum is: " + (a + b));
}
add(5, 10);
add(20, 30);
add(100, 200);

//new topic emc
function area()
{
    var a=l*b;
    console.log("The area is: " + a);
}



























































































































//Type Conversion
var num = "100";
var convertedNum = Number(num);
console.log(convertedNum); //100
console.log(typeof convertedNum); //number
var str = 200;
var convertedStr = String(str);
console.log(convertedStr); //"200"
console.log(typeof convertedStr);   //string
var bool = "true";
var convertedBool = Boolean(bool);
console.log(convertedBool); //true
console.log(typeof convertedBool); //boolean            
var invalidNum = "Hello";
var convertedInvalidNum = Number(invalidNum);
console.log(convertedInvalidNum); //NaN
console.log(typeof convertedInvalidNum); //number   
//Type Coercion 
var result1 = "5" + 10; //string concatenation
console.log(result1); //"510"
console.log(typeof result1);
var result2 = "5" - 2; //numeric subtraction
console.log(result2); //3
console.log(typeof result2);
var result3 = "10" * "2"; //numeric multiplication
console.log(result3); //20
console.log(typeof result3);
var result4 = "10" / "2"; //numeric division
console.log(result4);   //5
console.log(typeof result4);