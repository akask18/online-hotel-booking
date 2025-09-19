//Syntax of try...catch statement

try {
    //code that may thrown error
} catch (error) {
    //Code that runs if an error accurs in the try block
}

//Example
try {
    let result = 10/0;
} 
catch (error){
    console.log("An error occurred:" + error.message);
}

//The error Object
try{
    let x = undefinedVariable; //Reference error will be thrown because undefinedVariable is not defined

}
catch(error){
    console.log("Error Name:" + error.name); //Reference Error
    console.log("Error Message:" + error.message); //undefined variable is not defined
    console.log("Error Stack:" +error.stack); //stack trace information
}

// syntax of optional finally block

try{
    // code that may throw an error
} catch (error) {
 //code to handle the error
} finally{
 // code to execute after try and catch, regardless of the outcome
}

//Example

try{
    let result = 10/0;
    console.log(result);
} catch (error) {
    console.log("Error occurred:"+error.message);
} finally{
    console.log("This will always run");
}

//Throwing custom Error

function checkNumber(num){
    if (num<0){
        throw new Error("Number must be positive");
    }
    return num;
}
try{
    checkNumber(-5);
}
catch(error){
    console.log("Error:" + error.message);
}

//Asynchronous Code Error Handling

async function fetchData(){
    try{
        let response = await fetch("https://api.example.com/data");
        let data = await response.json();
        console.log(data);
    }catch(error){
        console.log("Error fetching data:", error.message);
    }
}
fetchData();

//using catch() with promises

fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error =>{
    console.log("Error occurred:" +error.message);
    })