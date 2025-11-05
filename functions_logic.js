/* TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply
all 3 numbers together. Note: The argument passed must NOT be the same number.  */

function multiply(n1,n2,n3)
{
    return n1*n2*n3
}

console.log("The mutiple of all three augments is ",multiply(2,3,4))

/* TODO: Create a function expression called ‘convertToSeconds’ that takes in a
number of minutes as an argument and returns the amount in seconds. ***Do not
use a console.log() inside of the function**  */

let convertToSeconds = function(minutes){return minutes * 60}

console.log("this is a min to sec convertor and ", convertToSeconds(5),"s has passed")


/* TODO: Create a function called fahrenheitToCelsius that takes the temperature as
an parameter and returns the equivalent temperature in Celsius. ***Do not use a
console.log() inside of the function***/

function fahrenheitToCelsius(temp)
{
    return 5/9(temp-32)
    // test if this acutally works
}

/* TODO: Create a function that takes a string as a parameter and returns the reverse
of the string. ***Do not use a console.log() inside of the function ***/

function opString(str)
{
    return str.split("").reverse().join("")
}

console.log("what word do you think this is ? ", opString("fun"))

/* TODO: Create a function that takes in a string and returns the number of Vowels in
the sentence. E.g. countVowels(‘Javascript’) //output =3 ***Do not use a
console.log() inside of the function***/

function strVowels(word)
{
    const vowels = ['a', 'e', 'i', 'o', 'u'];
  let count = 0;
  str = word.toLowerCase();
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log("this is the amount of vowels in this sentence", strVowels("pretty little fox"))

/* TODO: Create a “isPrime” function that takes a number as a parameter and returns
true if the number is prime, and false otherwise. Make sure to test your code with 4
numbers*/

function isPrime(num)
{
    if (num <= 1) return false; // Numbers <= 1 are not prime
    if (num <= 3) return true;  // 2 and 3 are prime
    if (num % 2 === 0 || num % 3 === 0) return false; // Divisible by 2 or 3

    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}