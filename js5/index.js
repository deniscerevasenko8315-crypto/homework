// Задание 1
// const person = {
//   name: "Denis",
//   age: 22,
//   profession: "student",
//   course: "1 master degree",
// };
// console.log(person.age);

// Задача 2
// function isEmpty(object) {
//   for (let i in object) {
//     return false;
//   }
//   return true;
// }
// console.log(isEmpty({}));
// console.log(isEmpty({ object }));

// задача 3

const task = {
  title: "что - то",
  description: "странное",
  isCompleted: false,
};
function cloneAndModify(object, modifications) {
  return { ...object, ...modifications };
}
const text = cloneAndModify(task, { isCompleted: true });
for (let i in text) {
  console.log(i, text[i]);
}

//  задача 4

// function callAllMethods(object) {
//   for (let i in object) {
//     if (typeof object[i] === "function") {
//       object[i]();
//     }
//   }
// }
// const myObject = {
//   method1() {
//     console.log("Метод 1 вызван");
//   },
//   method2() {
//     console.log("Метод 2 вызван");
//   },
//   property: "Это не метод",
// };
// callAllMethods(myObject);
