//========================================= 2

// function tosekund(son = 0) {
//   return 60 * son;
// }

// console.log(tosekund(2));

//========================================= 3

// function tonextinteger(son) {
//   return Math.round(son + 0.5);
// }
// console.log(tonextinteger(12));

//========================================= 4

// function uchburchakyuzi(asos, balandlik) {
//   return (asos * balandlik) / 2;
// }
// console.log(uchburchakyuzi(12, 3));

//========================================= 5

// function yosh(son) {
//   return son * 365;
// }
// console.log(yosh(12));

//========================================= 6

// function kub(a) {
//   return Math.pow(a, 3);
// }
// console.log(kub(4));

//========================================= 7

// function firstelement(a) {
//   return a;
// }
// console.log(firstelement(1, 2, 3, 4, 4));

//========================================= 8

// function power(a, b) {
//   return a * b;
// }
// console.log(power(3, 4));

//========================================= 9

// function tosekund(a) {
//   return a * 3600;
// }
// console.log(tosekund(2));

//========================================= 10

// function uchinchitomon(a, b) {
//   return a + b - 1;
// }
// console.log(uchinchitomon(12, 3));

//========================================= 11

// function qoldiq(a, b) {
//   let a1 = Math.max(a, b);
//   let b1 = Math.min(a, b);
//   return a1 % b1;
// }
// console.log(qoldiq(12, 15));

//========================================= 12

// function tortburchakyuzi(a, b) {
//   return a * b;
// }
// console.log(tortburchakyuzi(12, 4));

//========================================= 13

// function stringqoshish(a) {
//   return "something ".concat(a);
// }
// console.log(stringqoshish("salom"));

//========================================= 14

// function kvadrat(a) {
//   return a * a;
// }
// console.log(kvadrat(9));

//========================================= 15

// function noldan(a) {
//   return Boolean(a <= 0);
// }
// console.log(noldan(12));

//========================================= 16

// function ichkiburchaklar(a) {
//   return (a - 2) * 180;
// }
// console.log(ichkiburchaklar(3));

//========================================= 17

// function ochkolar(a, b) {
//   return a * 2 + b * 3;
// }
// console.log(ochkolar(2, 4));

//========================================= 18

// function namestring(a) {
//   return a + "edabit";
// }
// console.log(namestring("salom"));

//========================================= 19

// function ikkitason(a, b) {
//   return Boolean(a + b < 100);
// }
// console.log(ikkitason(12, 34));

//========================================= 20

// function tartib(a) {
//   let b = "";
//   for (let i = 1; i <= a; i++) {
//     b = b + " " + i;
//   }
//   return b;
// }
// console.log(tartib(3));

// // 21
// function oyoqlar(tovuq, qoy, sigir) {
//     return tovuq * 2 + qoy * 4 + sigir * 4;
// }
// console.log("21:", oyoqlar(5, 3, 2));

// // 22
// function and(a, b) {
//     return a && b;
// }
// console.log("22:", and(true, false));

// // 23
// function tengMi23(x, y) {
//     return x === y;
// }
// console.log("23:", tengMi23(5, 5));

// // 24
// function futbolOchko(yutishlar, duranglar, maglubiyatlar) {
//     return yutishlar * 3 + duranglar;
// }
// console.log("24:", futbolOchko(3, 2, 1));

// // 25
// function sekundlar(soat, minut) {
//     return soat * 3600 + minut * 60;
// }
// console.log("25:", sekundlar(2, 30));

// // 26
// function fun26(son) {
//     if (son < 2) {
//         return false;
//     }

//     for (let i = 2; i < son; i++) {
//         if (son % i == 0) {
//             return false;
//         }
//     }

//     return true;
// }
// console.log("26:", fun26(7));

// // 27
// function tengMi27(x, y) {
//     return x === y;
// }
// console.log("27:", tengMi27(10, "10"));

// // 28
// function booleanToString(bool) {
//     return bool + "";
// }
// console.log("28:", booleanToString(true));

// // 29
// let arrowFunc = (son) => {
//     return son;
// };
// console.log("29:", arrowFunc(15));

// // 30
// function frameSoni(minut, frame) {
//     return minut * 60 * frame;
// }
// console.log("30:", frameSoni(2, 30));

// // 31
// function calc(str) {
//     return eval(str);
// }
// console.log("31:", calc("23+4"));

// // 32
// function teng10(x, y) {
//     if (x == 10 || y == 10 || x + y == 10) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log("32:", teng10(5, 5));

// // 33
// function litrMasofa(km) {
//     if (km * 10 < 100) {
//         return 100;
//     } else {
//         return km * 10;
//     }
// }
// console.log("33:", litrMasofa(15));

// // 34
// function fun34(a, b) {
//     if (a > b) {
//         return a;
//     } else {
//         return b;
//     }
// }
// console.log("34:", fun34(20, 15));

// // 35
// function arr(x, y) {
//     return [x, y];
// }
// console.log("35:", arr(5, 10));

// // 36
// function tengStrings(str1, str2) {
//     if (str1.length == str2.length) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log("36:", tengStrings("salom", "dunyo"));

// // 37
// function boshStr(str) {
//     if (str == "") {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log("37:", boshStr(""));

// // 38
// function bolinsin5(son) {
//     if (son % 5 == 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log("38:", bolinsin5(25));

// // 39
// function bolinsin100(son) {
//     if (son % 100 == 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log("39:", bolinsin100(500));

// // 40
// function uzunlik(str) {
//     if (str == "") {
//         return 0;
//     } else {
//         return 1 + uzunlik(str.slice(1));
//     }
// }
// console.log("40:", uzunlik("salom"));
