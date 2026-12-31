function hasProperty(object: object, property: string): boolean {
    return Object.prototype.hasOwnProperty.call(object, property);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  // false
/*
Traditional FD => BSSR => EJS
Modern Fd => SPA => REACT
*/


// function objectToArray(a: object): [string, number][] {
//     return Object.entries(a);
// }

// console.log(objectToArray({ a: 10, b: 20 }));


// function calculateSumOfNumbers(numbers: any[]): number {
//     const sum = numbers.reduce((total, number) => {
//         if (typeof number === "number") {
//             return total + number;
//         }
//         return total;
//     }, 0)
//     return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
/*
 * Project Standards:
 * - Logging standards
 * - Naming standards:
 *      function, method, variable => CAMEL
 *      class => PASCAL
 *      folder => KEBAB
 *      CSS => SNAKE
 * - Error handling
 */


// function palindromCheck(x: String) {
//     const newWord = x.split("").reverse().join("");

//     if (x === newWord) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(palindromCheck("non"));
// console.log(palindromCheck("choy"));

// function getSquareNumbers(arr: number[]): { number: number; square: number }[] {
//     return arr.map((number) => {
//         return {
//             number: number,
//             square: number * 2
//         };
//     });

// }
// const arr: number[] = [4, 5, 6, 7, 8];
// console.log(getSquareNumbers(arr));


// function countVowels (word: string): number {
//   const vowels = ["a", "e", "i", "o", "u"];
//   const words = word.split("");
//   let count = 0;
//   for ( let i = 0; i < words.length; i++) {
//     if (vowels.includes(words[i])){
//       count++
//     }
//   }
//   return count;
// }


// console.log(countVowels("Hello Steve")); 