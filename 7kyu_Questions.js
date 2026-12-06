
// Q 1 

// In programming you know the use of the logical negation operator (!), it reverses the meaning of a condition.

// !false = true
// !!false = false
// Your task is to complete the function 'negationValue()' that takes a string of negations with a value and returns what the value would be if those negations were applied to it.

// negationValue("!", false); //=> true
// negationValue("!!!!!", true); //=> false
// negationValue("!!", []); //=> true
// Do not use the eval() function or the Function() constructor in JavaScript.

// Note: Always return a boolean value, even if there're no negations.


// 1 first approach 


function negativeValue(string, value) {
  return string.length % 2 ? !value : !!value;
}


// 2nd Appoach 

function negativeValue (string , value) {
     if (string.length %2 ===0 && value === false) {
      return false;
     }
     if (string.length %2 !==0 && value === true) {
      return false;
     }
     if (string.length %2 !==0 && typeof value !== "boolean") {
      return false;
     }
    else {
      return true;
    }

}

console.log(negativeValue("!!!", []));


//  Q 3 

// A new school year is approaching, which also means students will be taking tests.

// The tests in this kata are to be graded in different ways. A certain number of points will be given for each correct answer and a certain number of points will be deducted for each incorrect answer. For ommitted answers, points will either be awarded, deducted, or no points will be given at all.

// Return the number of points someone has scored on varying tests of different lengths.

// The given parameters will be:

// An array containing a series of 0s, 1s, and 2s, where 0 is a correct answer, 1 is an omitted answer, and 2 is an incorrect answer.
// The points awarded for correct answers
// The points awarded for ommitted answers (note that this may be negative)
// The points deducted for incorrect answers (hint: this value has to be subtracted)
// Note: The input will always be valid (an array and three numbers)

// Examples
// #1:

// [0, 0, 0, 0, 2, 1, 0], 2, 0, 1  -->  9
// because:

// 5 correct answers: 5*2 = 10
// 1 omitted answer: 1*0 = 0
// 1 wrong answer: 1*1 = 1
// which is: 10 + 0 - 1 = 9

// #2:

// [0, 1, 0, 0, 2, 1, 0, 2, 2, 1], 3, -1, 2)  -->  3
// because: 4*3 + 3*-1 - 3*2 = 3



function scoring (arr,a,b,c) {
    let countCorr =0;
    let omitted = 0;
    let wrong = 0;
    

    for (let i=0; i<arr.length; i++) {
      if (arr[i] == 0){
        countCorr ++;
      }
       if (arr[i] == 1){
        omitted ++;
      }

       if (arr[i] == 2){
        wrong ++;
      }
      
    }
    let correct = countCorr * a;
    let omitting  = omitted * b;
    let wronging = wrong * c;

    return correct + omitting - wronging;

  
}

console.log(scoring([0, 1, 0, 0, 2, 1, 0, 2, 2, 1], 3, -1, 2));


// Q 4

// Your task is to make a function that can take any non-negative integer as an argument and return it with its digits in descending order. Essentially, rearrange the digits to create the highest possible number.

// Examples:
// Input: 42145 Output: 54421

// Input: 145263 Output: 654321

// Input: 123456789 Output: 987654321

function descendingOrder(n){
  let str = n.toString().split("").sort((a,b) =>b-a).join("");
  return Number(str)
}



//  Q 5

// Some really funny web dev gave you a sequence of numbers from his API response as an sequence of strings!

// You need to cast the whole array to the correct type.

// Create the function that takes as a parameter a sequence of numbers represented as strings and outputs a sequence of numbers.

// ie:["1", "2", "3"] to [1, 2, 3]

// Note that you can receive floats as well.

function toNumberArray(stringarray){
  return stringarray.map(Number)
}


// Q 5 

// In this little assignment you are given a string of space separated numbers, and have to return the highest and lowest number.

// Examples
// highAndLow("1 2 3 4 5"); // return "5 1"
// highAndLow("1 2 -3 4 5"); // return "5 -3"
// highAndLow("1 9 3 4 -5"); // return "9 -5"
// Notes
// All numbers are valid Int32, no need to validate them.
// There will always be at least one number in the input string.
// Output string must be two numbers separated by a single space, and highest number is first.

function highLow (numbers) {
  let arr = numbers.split(" ").map(Number)
  let high = Math.max(...arr);
  let low = Math.min(...arr);

  return [high,low].join(" ");
  
}

console.log(highLow("8 3 -5 42 -1 0 0 -9 4 7 4 -4"))


// Q 6 

//Write a function that returns the number of occurrences of an element in an array.

function occurence (arr,target) {
  return arr.filter (num => num === target).length
}

console.log(occurence([2,3,4,5,3,3,4],3))



// Q 7 
// You are going to be given a non-empty string. Your job is to return the middle character(s) of the string.

// If the string's length is odd, return the middle character.
// If the string's length is even, return the middle 2 characters.
// Examples:
// "test" --> "es"
// "testing" --> "t"
// "middle" --> "dd"
// "A" --> "A"

function getMiddle(s) {
  if (s.length%2==0) {
   let  str = s.at(s.length/2 -1) + 
       s.at(s.length/2)
    return `${str}`
  }
  else if(s.length %2 !=0) {
    return `${s.at(s.length/2)}`
  }
  return "";
    ;
}

console.log(getMiddle("test"))


// Q 8 


// Given a number >= 0, return all the possible sums of two digits of it.

// In the output, the pairs of digits should be ordered first left-to-right for the first digit, then left-to-right for subsequent digits.

// For example, 12345: all possible sum of two digits from that number are:

// [ 1 + 2, 1 + 3, 1 + 4, 1 + 5, 2 + 3, 2 + 4, 2 + 5, 3 + 4, 3 + 5, 4 + 5 ]
// Therefore the result must be:

// [ 3, 4, 5, 6, 5, 6, 7, 7, 8, 9 ]

function digits(n) {
  
  if (n < 10) {
      return [];
  }
    let arr = n.toString().split("").map(Number)
   let newArr=[]
 
   for(let i=0; i<arr.length; i++){
     for (let j=i+1; j<arr.length; j++) {
         newArr.push(arr[i] + arr[j])
     }
     
   }
   return newArr;
  }


  //  Q 9 

// Given a starting list/array of data, it could make some statistical sense to know how much each value differs from the average.

// If for example during a week of work you have collected 55,95,62,36,48 contacts for your business, it might be interesting to know the total (296), the average (59.2), but also how much you moved away from the average each single day.

// For example on the first day you did something less than the said average (55, meaning -4.2 compared to the average), much more in the second day (95, 35.8 more than the average and so on).

// The resulting list/array of differences starting from [55, 95, 62, 36, 48] is thus [4.2, -35.8, -2.8, 23.2, 11.2].

// Assuming you will only get valid inputs (ie: only arrays/lists with numbers), create a function to do that, rounding each difference to the second decimal digit (this is not needed in Haskell and C++); extra points if you do so in some smart, clever or concise way :)

  
function distancesFromAverage(arr) {
  
  let diff=[]
  let avg = arr.reduce((a,b) => a + b,0) / arr.length
  for (let i=0; i<arr.length; i++) {
    diff.push((avg-arr[i]).toFixed(1))
  }
  return diff.map(Number);

}

console.log(distancesFromAverage([55, 95, 62, 36, 48]))