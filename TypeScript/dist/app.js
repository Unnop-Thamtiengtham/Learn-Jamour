"use strict";
//* Learn programming
Object.defineProperty(exports, "__esModule", { value: true });
//* ************** แบบทดสอบทำ if *********************
//* Answer ข้อที่ 1 
// let amount = 115
// let result : string
// result = amount % 2 == 0 ? "Even number" : "Odd number"
// console.log(`ผลลัพธ์ = ${result}`)
//* Answer ข้อที่ 2 
// let age : number
// let result : string
// age = 13
// if (age < 13 ){
//     result = "child"
// }else if (age <= 19){
//     result = "Teenager"
// }else{
//     result = "Adult"
// }
// console.log(`ผลลัพธ์ = ${result}`)
//* Answer ข้อที่ 3 
// let grade : number
// let result : string
// grade = 69
// if (grade >= 80){
//     result = "Grade A"
// }else if(grade >=70){
//     result = "Grade B"
// }else if(grade >=60){
//     result = "Grade C"
// }else if(grade >= 50){
//     result = "Grade D"
// }else{
//     result = "Grade F"
// }
// console.log(`ผลลัพธ์ = ${result}`)
//* Answer ข้อที่ 4
// let discount: number = 0
// let totalPrice: number = 3500
// let resultSum: number
// if (totalPrice >= 5000) {
//     discount = totalPrice * 0.20
// } else if (totalPrice >= 3000) {
//     discount = totalPrice * 0.10
// } else if (totalPrice >= 1000) {
//     discount = totalPrice * 0.05
// }
// resultSum = totalPrice - discount
// console.log(`Discount = ${discount}`)
// console.log(`Total = ${resultSum}`)
//* ************** แบบทดสอบทำ Switch case *******************
//* Answer ข้อที่ 1 
// let day: number = 4
// let result: string
// switch (day) {
//     case 1: result = "Monday"; break
//     case 2: result = "Tuesday"; break
//     case 3: result = "Wednesday"; break
//     case 4: result = "Thursday"; break
//     case 5: result = "Friday"; break
//     case 6: result = "Saturday"; break
//     case 7: result = "Sunday"; break
//     default: result = "Invalid day"
// }
// console.log(`Today is ${result}`)
//* Answer ข้อที่ 2 
// let movie: number = 2
// let typeMovie
// let price: number
// let discount: number
// let age: number = 30
// let total: number
// switch (movie) {
//     case 1:
//         typeMovie = "Normal"
//         price = 120
//         break
//     case 2:
//         typeMovie = "3D"
//         price = 200
//         break
//     case 3:
//         typeMovie = "Imax"
//         price = 300
//         break
//     default:
//         console.log("Invalid movie type")
//         price = 0
// }
// if (age < 18) {
//     discount = price * 0.2
// } else if (age >= 60) {
//     discount = price * 0.3
// } else {
//     discount = 0
// }
// total = price - discount
// console.log(`${typeMovie} Price ${total}`)
//* ************** แบบทดสอบทำ loop *******************
//* Answer ข้อที่ 1
// for (let i = 0; i < 10 ; i++) {
//     console.log(i)
// }
//* Answer ข้อที่ 2
// let sum : number = 0
// for (let i = 0; i <= 100; i++) {
//     sum += i
// }
// console.log(sum)
//* Answer ข้อที่ 3
// let num : number =5
// for(let i = 1; i <= 12 ; i++){
//     let sum = num * i;
//     console.log(`${num} x ${i} = ${sum}`)
// }
//* Answer ข้อที่ 4 และ 5
// let sum = 0
// for (let i = 2; i <= 20; i += 2){
//    if (i % 2 == 0){
//     console.log(i)
//     sum += i
//    }  
// }
// console.log("Sum =", sum)
//* Answer ข้อที่ 6
// let str : string = "Hello"
// let result = ""
// for (let i = str.length - 1; i >= 0; i--){
//     result += str[i]
// }
// console.log(result)
//* Answer ข้อที่ 7
// let num = 9
// let total : number = 1
// for(let i = 1; i <= num; i++){
//     total *= i
// }
//   console.log(total)
//* Answer ข้อที่ 8
// let num = 10
// for (let i = num ; i >= 1; i--){
//     let star =""
//     for(let j = 1; j <= i; j++){
//         star += "*"
//     }
//     console.log(star)
// }
//* Answer ข้อที่ 9 daimond
let num = 5;
// top
for (let i = 1; i <= num; i++) {
    let star = "";
    for (let k = 1; k <= num - i; k++) {
        star += " ";
    }
    for (let j = 1; j <= (2 * i - 1); j++) {
        star += "*";
    }
    console.log(star);
}
// bottom
for (let i = num - 1; i >= 1; i--) {
    let star = "";
    for (let k = 1; k <= num - i; k++) {
        star += " ";
    }
    for (let j = 1; j <= (2 * i - 1); j++) {
        star += "*";
    }
    console.log(star);
}
