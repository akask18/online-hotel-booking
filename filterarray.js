const numbers = [1,2,3,4,5,6,7,8];
const evenNumbers = numbers.filter(function(num){
    return num%2 ==0;
});
console.log(evenNumbers);

const  oddNumber = numbers.filter(num => num%2 ==1);
console.log(oddNumber);