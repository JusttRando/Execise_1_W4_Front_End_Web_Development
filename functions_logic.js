console.log(`
  ==============================================================================
  ToDo 1: multiply(n1,n2,n3)
  Create a function called ‘multiply’ that will take in 3 parameter
  multiply all 3 numbers together.
  Note: The argument passed must NOT be the same number.
  ==============================================================================
  `)

/* TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply
all 3 numbers together. Note: The argument passed must NOT be the same number.  */

function multiply(n1,n2,n3)
{
    return n1*n2*n3
}

console.log("The mutiple of all three augments is ",multiply(2,3,4))

console.log(`
  ==============================================================================
  ToDo 2: let convertToSeconds
  Create a function expression called ‘convertToSeconds’
  takes in anumber of minutes as an argument
  returns the amount in seconds.
  ==============================================================================
  `)

/* TODO: Create a function expression called ‘convertToSeconds’ that takes in a
number of minutes as an argument and returns the amount in seconds. ***Do not
use a console.log() inside of the function**  */

let convertToSeconds = function(minutes){return minutes * 60}

console.log("this is a min to sec convertor and ", convertToSeconds(5),"s has passed")

console.log(`
  ==============================================================================
  ToDo 3: fahrenheitToCelsius(temp)
  Create a function called fahrenheitToCelsius that takes the temperature
  returns the equivalent temperature in Celsius
  ==============================================================================
  `)

/* TODO: Create a function called fahrenheitToCelsius that takes the temperature as
an parameter and returns the equivalent temperature in Celsius. ***Do not use a
console.log() inside of the function***/

function fahrenheitToCelsius(temp)
{
    return 5/9*(temp-32)
}

console.log("The tempreture is",fahrenheitToCelsius(72).toFixed(2),"in Cape Town")

console.log(`
  ==============================================================================
  ToDo 4: opString(str)
  Create a function that takes a string as a parameter
  returns the reverse of the string.
  ==============================================================================
  `)

/* TODO: Create a function that takes a string as a parameter and returns the reverse
of the string. ***Do not use a console.log() inside of the function ***/

function opString(str)
{
    return str.split("").reverse().join("")
}

console.log("what word do you think this is ? ", opString("fun"))

console.log(`
  ==============================================================================
  ToDo 5: strVowels(word)
  Create a function that takes in a string
  returns the number of Vowels in the sentence.
  ==============================================================================
  `)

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

console.log("this is the amount of vowels in this sentence: pretty little fox", strVowels("pretty little fox"))

console.log(`
  ==============================================================================
  ToDo 5: isPrime(num)
  Create a “isPrime” function that takes a number as a parameter
  returns true if the number is prime, and false otherwise
  Make sure to test your code with 4 numbers
  ==============================================================================
  `)

/* TODO: Create a “isPrime” function that takes a number as a parameter and returns
true if the number is prime, and false otherwise. Make sure to test your code with 4
numbers*/

function isPrime(num)
{
    if (num <= 1) return false;
    if (num <= 3) return true; 
    if (num % 2 === 0 || num % 3 === 0) return false;

    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}


console.log("is 7 a prime number?",isPrime(7))