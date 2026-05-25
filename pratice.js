// task-1
/**
 *Declare an array
    Declare an array with 5 elements containing fruits
    console log the 3rd index element
    change the value of the 2nd index element to jambura
    console log the final array
 */
let foods = ['apple', 'banana', 'mango', 'orange', 'grape']

console.log(foods[2]);

foods[1] = 'jambura';
console.log(foods);

// task2
/**
 *Add or remove elements
    Declare an array of 3 tourist destinations
    Add a new tourist destination to your tourist array
    Add two more to your array
    Remove the last tourist destination you have added
    display the final array as output
 */

let touristDestinations = ['cox bazar', 'sajek', 'saint martin'];
touristDestinations.push('ranga-mati');
touristDestinations.push('bandor-bon', 'shylet');
touristDestinations.pop();
console.log(touristDestinations);

// task-3
/**
 *Checking Array Membership with ‘includes’
Instructions:

    Create an array of books containing different book.

    Use the includes method to check if the array contains a javascript book.

    Print a message to the console indicating whether the element is present in the array or not. 
 */

let books = ['physics', 'math', 'biology', 'english', 'history'];
if(books.includes('math')){
    console.log('the element is present in the array');
}
else{
    console.log("the element isn't present in the array");
}

// task-4
/**
 *Checking if it's an Array
Instructions:

    Create different variables, each containing either an array or a non-array value.

    Now use isArray to check if each variable is an array.

    Print a message to the console indicating whether each variable is an array or not. 
 */

let fruits = ['apple', 'banana', 'mango'];
if(Array.isArray(fruits)){
    console.log('variable is an array');
}
else{
    console.log("variable isn't an array");
}

// task-5
/**
 *Combining Arrays
Instructions:

    Create two arrays of your choice.

    Use the concat method to combine the two arrays into a new array.

    Print both the original arrays and the combined array using console.log().
 */

let fruits = ['apple', 'banana', 'mango'];
let vegetables = ['potato', 'tomato', 'carrot'];

console.log(fruits);
console.log(vegetables);
console.log(fruits.concat(vegetables));