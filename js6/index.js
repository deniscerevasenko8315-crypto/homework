"use strict";

// Задача 1
// const users = [
//   { name: "Alex", age: 24, isAdmin: false },
//   { name: "Bob", age: 13, isAdmin: false },
//   { name: "John", age: 31, isAdmin: true },
//   { name: "Jane", age: 20, isAdmin: false },
// ];
// users.push(
//   { name: "Ann", age: 19, isAdmin: false },
//   { name: "Jack", age: 43, isAdmin: true },
// );

// console.log(users);

// Задача 2
// const users = [
//   { name: "Alex", age: 24, isAdmin: false },
//   { name: "Bob", age: 13, isAdmin: false },
//   { name: "John", age: 31, isAdmin: true },
//   { name: "Jane", age: 20, isAdmin: false },
// ];
// let summ = 0;
// function getUserAverageAge(users) {
//   for (let i = 0; i < users.length; i++) {
//     summ += users[i].age;
//   }
//   return summ / users.length;
// }
// console.log(getUserAverageAge(users));

// задача 3
// const users = [
//   { name: "Alex", age: 24, isAdmin: false },
//   { name: "Bob", age: 13, isAdmin: false },
//   { name: "John", age: 31, isAdmin: true },
//   { name: "Jane", age: 20, isAdmin: false },
// ];
// const admin = [];
// function getAllAdmins(users) {
//   for (let i = 0; i < users.length; i++) {
//     if (users[i].isAdmin === true) {
//       admin.push(users);
//     }
//   }
//   return admin;
// }
// console.log(getAllAdmins(users));

// задача 4

const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];

const ret = [];
function first(arr, n) {
  if (n === undefined) {
    n = 1;
    for (let i = 0; i < n; i++) {
      ret.push(arr[i]);
    }
  }
  return ret;
}
console.log(first([0, 15, 30]));
