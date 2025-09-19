let numbers = [1,2,3,4,5];
numbers.forEach((num, index) =>{
    console.log(`Index: ${index}, Value: ${num}`);
})

//map method

let numberss = [1,2,3,4,5];
let doublenumbers = numberss.map(num => num*2);
console.log(doublenumbers);

//while loop

let i = 0;
while(i<10){
    console.log("count:",i);
    i++;
}

// do...while loop

let n = 0;
do{
    console.log("Do while:",n);
    n++;
} while(n<5);

//for...of loop

const fruits = ['apple','banana','cherry'];
for(let fruit of fruits){
    console.log(fruit);
}

//for....in loop

const person={
    name: "John",
    age: 30,
    city:"ktm"
};
for(let key in person){
    console.log(key);
    comsole.log(person[key]);
}