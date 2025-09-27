const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const combined = [...arr1, ...arr2];

const user = { name: "Alice", age: 25 };
const updatedUser = { ...user, age: 26, city: "Lagos" };

console.log(combined);
console.log(updatedUser);
