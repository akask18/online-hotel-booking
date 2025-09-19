const functionName = (parameters) => {
    //function body
    return
}


//Arrow function with one parameter

const square = x => x*x;
console.log(square(5));


// Arrow function with multiple parameters

const add = (a,b) => a+b;
console.log(add(5,7));

// Arrow function with a body (multiple statement)

const multiply = (a,b) => {
    let result = a*b;
    return result;
}
console.log(multiply(2,3));


// Syntax of call back function


function mainFunction(callback){
    //some operation
    callback(); //call the callback function

}


function greet(name,callback){
    console.log("Hello" + name);
    callback();
}

function goodbye() {
    console.log("Goodbye!");
}

greet("Alice", goodbye);

// callback with a parameter

function sum(a,b,callback){
    let result = a+b;
    callback(result);   //pass the result in callback function
}

function displayResult(value){
    console.log("Sum is:" +value);
}

sum(2,4,displayResult);

//Common use case of callback

// 1. Asynchronous code

console.log("start");

setTimeout(() =>{
    console.log("Inside callback");
},2000);

console.log("End");

// Array method

const numbers = [1,2,3,4,5];
numbers.forEach(num =>{
    console.log(num * 2);
})

//callback hell

function step1(callback){
    setTimeout(() =>{
        console.log("step 1 completed");
        callback();
    },1000);
}

function step2(callback){
    setTimeout(() =>{
        console.log("step 2 completed");
        callback();
    },2000);
}


function step3(callback){
    setTimeout(() =>{
        console.log("step 3 completed");
        callback();
    },3000);
}

// callback hell structure
step1(() =>{
    step2(() =>{
        step3(() =>{
            console.log("All step completed");
        })
    })
})
