let numbers = [45, 12, 78, 34, 89, 23, 89, 56];

let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}
let secondLargest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > secondLargest && numbers[i] !== largest) {
    secondLargest = numbers[i];
  }
}

console.log("Second largest number:", secondLargest);