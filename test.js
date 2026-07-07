// 1 Palindrome
const isPalindrome = (str) => {
  return str === str.split("").reverse().join("");
};
console.log(isPalindrome("max"));

// 2 Duplicates 1
function removeDuplicates(arr) {
  const mainArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (!mainArray.includes(arr[i])) {
      mainArray.push(arr[i]);
    } else {
      continue;
    }
  }
  return mainArray;
}
const arr1 = [1, 2, 2, 5, 6, 6, 8, 8, 8];
console.log(removeDuplicates(arr1));

// 2 Duplicates 2
const removeDuplicatesAuthomaticaly = (arrA) => {
  return [...new Set(arrA)];
};
const array3 = ["BMW", "VW", "Volvo", "bmw", "BMW"];
console.log(removeDuplicatesAuthomaticaly(array3));

// 3
