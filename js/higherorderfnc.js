const thirtyAndAbove = (numbers) => {
   return numbers.filter((number) => number >= 30);
}

// console.log(thirtyAndAbove([10,20,30,40,50,60,70,80,90,100]))


// let username = "delight"
// console.log(username.length);


// function validUsername










































// count any vowel and consonant in any given string
function countVowelAndConsonant(str){
   let vowelCount = 0;
   let consonantCount = 0;    

   let vowels = "aeiouAEIOU";

   for(let i=0; i<str.length; i++){
      let character = str.charAt(i);

      if(vowels.includes(character)){
         vowelCount++;
      }
      consonantCount++;
   }
   return { Vowel: vowelCount, Consonant: consonantCount };
}
// console.log(countVowelAndConsonant("delight"))



function upperCaseAndLowerCase(str){
   let upperCaseCount = 0;
   let lowerCaseCount = 0;

   let upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
   for(let i=0; i<str.length; i++){
      let character = str.charAt(i);

      if(upperCaseLetters.includes(character)){
         upperCaseCount++;
      }
      else{
         lowerCaseCount++;
      }
   }
   return { UpperCase: upperCaseCount, LowerCase: lowerCaseCount };
}

console.log(upperCaseAndLowerCase("PrinCeSs"))


///swap the case in any given string

function swapCase(str){

   let swappedString = "";
   let upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
   let lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";

   for(let i=0; i<str.length; i++){
      let character = str.charAt(i);

      if(upperCaseLetters.includes(character)){
         swappedString += character.toLowerCase();
      }
      else if(lowerCaseLetters.includes(character)){
         swappedString += character.toUpperCase();
      }
   }
   return swappedString;
}

console.log(swapCase("miKe"))





