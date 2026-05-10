const fruits = ['mango', 'apple', 'orange', 'lemon'];

//length of an array
let num_of_fruits = fruits.length;
// console.log(num_of_fruits);

//accessing array items
let first_fruit = fruits[0];
let last_fruit = fruits[fruits.length - 1];


fruits.push("Pineapple");
// console.log(fruits);
// console.log(first_fruit);
// console.log(last_fruit);

fruits.pop();
// console.log(fruits);

//adding an item to the beginning of an array
fruits.unshift("Strawberry");
// console.log(fruits);

//removing an item from the beginning of an array
fruits.shift();
// console.log(fruits);




//adding an item to the middle of an array
fruits.splice(1,0,"Grapes");


//updating an item in an array

fruits[2] = "Kiwi";

// console.log(fruits)


//for loop, while loop, for of loop

// for(let i = 0; i < fruits.length; i++){
//     console.log(fruits[i]);
// }


// let i = 0;
// while(i < fruits.length){
//     console.log(fruits[i]);
//     i++;
// }


// for(let fruit of fruits){
//     console.log(fruit);
// }


//sum all even  numbers

// function sumEvenNumbers(numbers){
//     let sum = 0;

//     for(let i=0; i < numbers.length; i++){
//         if(numbers[i] % 2 === 0){
//             sum += numbers[i];
//         }
//     }
//     return sum;
// }

// console.log(sumEvenNumbers([1,2,3,4,5,6,7,8,9,10]));




 

    

   //sum of numbers 50 and abov

//    const TARGET_NUMBER = 30;
// function sumAbove50(numbers){
//     let sum = 0;

//     for(let i=0; i<numbers.length; i++){
//         if(numbers[i] >= TARGET_NUMBER){
//             sum += numbers[i];
//         }
//     }

//     return sum;
// }

// console.log(sumAbove50([6,12,50,30,10,100]))




//write a program to remove duplicate from amy give array

function removeDupicate(arr){
   let withoutDuplicate =[];

   for(let i=0; i<arr.length; i++){
      if(!withoutDuplicate.includes(arr[i])){
         withoutDuplicate.push(arr[i]);
      }
   }

return withoutDuplicate;
   }

// console.log(removeDupicate([1,2,1,3,4,1,5,2,5,6]))

// console.log(removeDupicate(["fanta", "coke","fanta","lemon"]))


function getMax(arr){
   let maxSalary = arr[0];

   for(let i=0; i<arr.length; i++){

      if(maxSalary <arr[i]){
         maxSalary = arr[i];
      }
   }
   return maxSalary;

}

// console.log(getMax([30,20,23,100,120,20,21]))


function getMin(arr){
   let minSalary =arr[0];

   for(let i=0; i<arr.length; i++){

      if(minSalary >arr[i]){
         minSalary = arr[i];
      }
   }
   return minSalary;

}
// console.log(getMin([30,20,23,100,120,20,21]))


function firstthreehighestPrice(arr){

   let result = arr.sort((a ,b)=>a-b);

   return result.slice(0,5);

}

let prices =[60,100,200,180,500,20]

// console.log(firstthreehighestPrice(prices))

// prices.sort((a ,b)=>a-b);

// console.log(prices)


// function getTarget(arr){
//    let getTarget = arr[i];

//    for(let i=0; )


// }
 let numbers = [10,20,30,40,50,60,70,80,90,100];

 //HIGH STYLE OF WRITING ARRAY
 

const thirtyAndAbove = (arr) => {
   return arr.filter((num) => num >= 30);
}

// console.log(thirtyAndAbove([10,20,30,40,50,60,70,80,90,100])) 




function findMissingNumber(arr){
   for(let i=0; i<=9; i++){
      if(!arr.includes(i)){
         return i;
      }
   }  
}

// console.log(findMissingNumber([1,2,3,4,5,6,8,9]));



function findMissingNumber(arr){
   let number = "123456789";

   for(let i=0; i<arr.length; i++){
      if(!number.includes(arr[i])){
         number = number.replace(arr[i], "");
      }

   }
   return number;
}  

console.log(findMissingNumber([1,2,3,4,5,6,8,9]));




function missingLetter(str){
   let alphabet = "abcdefghijklmnopqrstuvwxyz";
   for(let i=0; i<str.length; i++){
      if(!alphabet.includes(str[i])){
         alphabet = alphabet.replace(str[i], "");
      }  
   }

   return alphabet;
}  
