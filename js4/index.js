// Задача 1
// function calculateFinalPrice(price, discount, tax) {
//   const discountPrice = (price * discount) / 100;
//   const disPrice = price - discountPrice;
//   const taxPrice = disPrice * tax;

//   return disPrice * taxPrice;
// }
// console.log(calculateFinalPrice(100, 10, 0.2));

// Задача 2
// function checkAccess(username, password) {
//   if (username === "admin" && password === "123456") {
//     return "Доступ разрешен";
//   } else {
//     return "Доступ запрещен";
//   }
// }
// let username = prompt("Введите имя пользователя ");
// let password = prompt("Введите пароль");
// alert(checkAccess(username, password));

// Задача 3

// function getTimeOfDay(clock) {
//   if (clock >= 0 && clock <= 5) {
//     return "Ночь";
//   } else if (clock >= 6 && clock <= 11) {
//     return "Утро";
//   } else if (clock >= 12 && clock <= 17) {
//     return "День";
//   } else if (clock >= 18 && clock <= 23) {
//     return "Вечер";
//   } else {
//     return "Некорректное время";
//   }
// }
// console.log(getTimeOfDay(16));

// Задача 4
// function findFirstEven(start, even) {
//   for (let i = start; i <= even; i++) {
//     if (i % 2 === 0) {
//       return i;
//     }
//   }
//   return "Чётных чисел нет";
// }
// let start = +prompt("Введите число");
// let even = +prompt("Введите последние число");
// alert(findFirstEven(start, even));
