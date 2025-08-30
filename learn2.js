// ==============================================================================

// console.log("hello world");

// for(let i = 0; i<10; i++){
//     console.log(i);
// }

// let i= 0;
// do{
//     console.log(i);
//     i++;
// }

// while(i<5);


// let i = 0;
// while(i<5){
//     console.log(i);
//     i++;
// }
// -------------------------------------------------------------------------

// let day = "sundey";
// switch(day){
//     case "sundey" : console.log("Today is sundey");
//     break;

//     case "mondey" : console.log("Today is mondey");
//     break;

//     case "tuesday": console.log("Today is Tuesday");
//     break;

//     default: console.log("default");
// }

// -----------------------------------------------------------------------------------

// let logedinpage = "true";
// logedinpage ? console.log("no") : console.log("yes");

// =================================================================================



// console.log("hello google");

// for(let i = 0; i<10; i++){
//     console.log(i);
// }

// ======================================================================================================

// let i = 0;
// while(i<10){
//     console.log(i);
//     i++;
// }

// =====================================================================================================

// let i = 0;
// do{
//     console.log(i);
//     i++;
// }
// while(i<10)

// ==================================================================================================

// let laptopnames = "apple";
// switch(laptopnames){
//     case "hp" : console.log("the laptop is hp");
//     break;

//     case "dell" : console.log("the laptop is dell");
//     break;

//     case "acer" : console.log("the laptop is acer");
//     break;

//     default : console.log("i m default");
// }
// ============================================================================

// let islogedinfacebook = false;
// islogedinfacebook ? console.log("i got password") : console.log("i didn't got password");

// ============================================================================================================

// let array = ["mango", "banana", "apple"]
// console.log(array);

// array.push("pineapple", "orange");
// console.log(array);

// array.pop();
// console.log(array);

// array.shift()
// console.log(array);

// array.unshift("guava")
// console.log(array);


// let arr1 = [1,2,3,45,8,5]
// let arr2 = [54,85,74,51,3]
// let arr3 = arr1.concat(arr2);

// console.log(arr3);

// let arr4 = arr3.join("");
// console.log(arr4);


// arr3.reverse();
// console.log(arr3);

// console.log(arr3.indexOf(74));


// let s = [1,2,3,4,5,6,7,8]
// console.log(s);
// let a = s.slice(2,5);
// console.log(a);
// console.log(s.slice(2,5));

// s.splice(2,2);
// console.log(s);

// ==================================================================================================
                                  //  non parameter, parameter, return values 
// function raj(){
//     console.log("hello dear");
//     console.log("hello sir");

// }

// function sqr(x){
//     console.log(x*x);
//     return x;
// }

// raj();

// let a = sqr(8);
// console.log(a);

// ===============================================================================
// function returning value


// function ravi(){
//     console.log("hello gm all of u");
//     return "helllo gm dear"
// }

// let ret = ravi()
// console.log(ret);

// =====================================================================================

// function with paramerter

// function display(mahakal){
//     console.log(mahakal);
// }

// display("i am happy");


// function functionName( massagedisplay = "i am sad"){ 
//         console.log(massagedisplay);
// }

// functionName("i am so lonely");
// functionName();

// ===============================================================================================

// default parameter

// function fun(x= 5, y= 4){
//     return x+y;
// }
// console.log(fun());


// function sum(x,y){
//     return x+y;
// }
// console.log(sum(14,18));


// function summ(x =2, y){
//     return x + y;
// }
// console.log(summ(8));


// function summ(x, y= 20){
//     return x + y;
// }
// console.log(summ(5));

// ========================================================================================================

// function with two parameter

// function numbers([num1,num2]){
//     return num1 +num2;
// }

// let totalnum = [10, 20];
// result = numbers(totalnum);
// console.log(result);

// ==========================================================================

// function with unlimited Number

// function allsumnum(){
//     let sum = 0;
//     for( let i = 0; i<arguments.length; i++)
//         sum += arguments[i];
//         return sum;
    
// }

// result = allsumnum(1,2,3,4,5,6)
// console.log(result);

// ==========================================================================

// ARROW FUNCTION

// const sqr = (x) => x*x;
// output = sqr(5);
// console.log(output);


// let  add = (x,y) => x+y;
// output1 = add(5,8);
// console.log(output1);


// let sub = (x,y) => x-y;
// output2 = sub(10,5)
// console.log(output2);




// =======================================
                // LOOP

// for(let i=0; i<10; i++){
//     console.log(i);
// }

// console.log("the next line");

// let i=0
// do{
//     console.log(i)
//     i++;
// }
// while(i<9)

// let i=0
// while(i<9){
//     console.log(i);
//     i++;
// }


// switch

// let laptopnames = "hp";
// switch(laptopnames){
    
//     case "dell" : console.log("DELL");
//     break;

//     case "hp" : console.log("HP");
//     break;

//     case "acer" : console.log("ACER");
//     break;

//     case "lenovo" : console.log("lenovo");
//     break;
// }


// UNARY OPERATOR

// let resturentDoor = false;
// resturentDoor ? console.log("welcome to you") : console.log("get out from door");


// let fruits = ["apple", "mango", "banana", "pineapple"];
// console.log(fruits);

// console.log(fruits.length);

// fruits[2] = "grapes";
// console.log(fruits);

// fruits.push("banana");
// console.log(fruits);

// fruits.pop("");


// fruits.unshift("guava");
// console.log(fruits);

// fruits.shift("");
// console.log(fruits);

// for( let i=0; i < fruits.length;  i++ ){
//     if(fruits[i] == "mango")
//     {
//         fruits[i] = "orange";
//     }
// }

// console.log(fruits);

// fruits.splice(1,2, "apple", "mango");
// console.log(fruits);


// randomnumber

// function randomnumber(){
//    result = ""
//     for( let i = 0; i<10; i++){
//         result += Math.floor(Math.random()*10).toString();
//     }
//     return result;
// }
// console.log(randomnumber());


//  random mobile number

// function randommobile (){
//     let value = "0123456789";
//     let cons =  "+91";
//     for( let i = 0; i<8; i++){
//         cons +=  value[Math.floor(Math.random()*10)];
//     }
//     return cons;
// }
// console.log(randommobile());


// ========================================

// for(let i =0; i<10; i++){
//     console.log(i);
// }


// i=0;
// do{
//     console.log(i);
//     i++;
// }
// while(i<8)

// let i =0;
// while(i<4){
//     console.log(i);
//     i++;
// }

// ==========================================================



// let mode = "orange";
// let  color;

// if(mode === "light"){
//     color = "white";
// }

// else{
//     color = "black";
// }
// console.log(color);

// ==================================================================

// sum of number 

// let sum = 0;
// for ( i=1; i<= 10; i++){
//     sum = sum + i ;
    
// }
// console.log(sum);



// ===============================================================

// 0- 100  even no 

// for( let i = 0; i<=100; i++){
//     console.log(i);
// }

// for(let i= 0; i<=10; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }

// }

// for(let even_no = 0; even_no<10; even_no++){
//     if( even_no % 2 ===0 ){
//         console.log("even_no =", even_no);
//     }
// }

// ===========================================================================


// APNA COLLEGE

// alert("hello");

// let name = prompt("hello");
// console.log(name);



// let number = prompt("Enter a number");
// if (number % 5 === 0){
//     console.log(number," is multiple of 5");
// }
// else{
//     console.log(number," is not  multiple of 5");
// }



// let grade;
// let num = prompt("Enter a number (1-100) to getting grade score ");

// if(num>=91 && num<=100 ){
//     grade = "A";
// }

// else if(num>=81 && num<=90 ){
//     grade = "B";
// }

// else if(num>=71 && num<=80 ){
//     grade = "C";
// }

// else if(num>=61 && num<=70 ){
//     grade = "D";
// }

// else if(num>=51 && num<=60 ){
//     grade = "E";
// }

// else if(num>100 ){
//     grade = "pls enter right number for getting grade";
// }

// else{
//     grade = "fail";
// }

// console.log( "The Grade of Student =", grade);


// for of loop
// each of charecter are working in loop  inside string is called for of loops.
// or 
// the loop are working in the string at specific charector is called for of loops.

// let string = "javascript";
// let sum= 0;
// for(let i of string){
//     console.log("val =", i );
//     sum++;

// }

// console.log("total number of charector in string is = ", sum);



// for  in loops

// let student = {
//     name : "raj",
//     address : "sahatwar",
//     age : 25,

// };

// for (let key in student){
//     console.log("key = ", key, "value = ", student[key]);
// }

// PRINT ALL EVEN NUMBER FROM 0 TO 100

// for(let i =1; i<=100; i++){
//     if(i % 2 === 0){
//         console.log("even_no",i);
//     }
// }

// for (let even_no = 1; even_no<=100; even_no++){
//     if(even_no % 2 === 0){
//         console.log( "even_no", even_no);
//     }
    
// }



// let lotery_no = 82;

// let user_no = prompt("Enter right number between (0-100) and get 2k");

// // console.log(print);

// if(lotery_no == user_no){
//     console.log("Congratulation, you win 2k" );
// }
// else{
//     console.log("loss your money");
// }


// let lotery_no = 79;

// let user_no = prompt("You win the game prize 2k");

// while(lotery_no != user_no){
//     user_no = prompt("Enter right number between (0-100) and get 2k");

// }

// console.log("Congratulation, you win 2k");


// USER NAME = RAJG  USER NAME SHOULD BE = RAJG4@ 

// let username = "rajg";
// let at = "@";
// userlength = username.length

// let names = username.concat(at);
// // console.log(names);

// let fullname = names.concat(userlength);
// console.log(fullname);

// // let fullname = username + at + userlength ;
// // console.log(fullname);

// =======================================================

// let name = prompt("Enter user name");

// // 1st type 
// let username = "@" + name + name.length;
// console.log(username);



// // 2nd type 

// let spec = "@"
// let username = name;

// let su = spec.concat(username);

// let userlength = username.length; 

// let fullname = su.concat(userlength);
// console.log(fullname);

// =========================================================

    
// // sum and average of students

// let student_number = [75,68,66,64,89];

// let sum = 0;

// for(let val of student_number){
//     // console.log(val);
//     sum += val;

// }
// console.log(`sum of student_number =   ${sum}`);
// // console.log("sum of student_number",sum);


// let average = sum / student_number.length;

// console.log(`average of student_number =  ${average}`);
// // console.log("average of student_number",average);


// =================================================================

// let student = [78,54,68,38,75,65];
// let sum = 0;

// for(let val of student){
//     sum += val;

    
// }

// console.log(`sum of student number = ${sum}`);

// let average = sum / student.length ;
// console.log(`average of student = ${average}`);

// ============================================================================

// let price = [500, 450, 750, 456, 784];


// for ( let i = 0; i < price.length; i++){
//     let offer = price[i] / 10;
//     price[i] = price[i] - offer ;
    
// }
// console.log(price);


// let i = 0;

// for(let value of price){
//     console.log(`prices on packet = ${value}`);

//     let offer = value / 10;
//     price[i] -= offer;
    
//     console.log(`Less the price = ${price[i]}`);
//     i++;

// }

// ================================================================== 

// array 
// crate an array to store company   --->  "bloomberg","microsoft","uber", "google","ibm", "netflix"

// remove the first company from the array 

// let arr =  ["bloomberg","microsoft","uber", "google","ibm", "netflix"];  
// arr.shift();
// console.log(arr);


// // remove uber and add ola in place 

// arr.splice(2,1, "ola");
// console.log(arr);

// at amazon at the end 

// arr.push("amazon");
// console.log(arr);

// ===============================================================================

// function countvowel(str){
//     let count = 0;
//     for(const char of str){
//         if(
//             char === "a" ||
//             char === "e" ||
//             char === "i" ||
//             char === "o" ||
//             char === "u"
//         )
//         {
//             count ++
//         }

//     }
//     return count; 
// }


// const countvowel = (str) =>{
//     let count = 0;
//     for(const char of str){
//         if(
//             char === "a" ||
//             char === "e" ||
//             char === "i" ||
//             char === "o" ||
//             char === "u"
//         )
//         {
//             count ++
//         }

//     }
//     return count;
// }

// ===================================================


// let arr = ["rma", "mohan", "manish", "sohan"];

// arr.forEach ((val) =>{
//     console.log(val.toUpperCase()); 
// });



// let arr = ["rma", "mohan", "manish", "sohan"];

// arr.forEach ((val) =>{
//     console.log(val); 
// });


// let arr = ["rma", "mohan", "manish", "sohan"];

// arr.forEach ((val, idx) =>{
//     console.log(val.toUpperCase(),idx); 
// });


// let arr = ["rma", "mohan", "manish", "sohan"];

// arr.forEach ((val, idx, arr) =>{
//     console.log(val.toUpperCase(),idx,arr); 
// });

// ==================================================

//   let nums = [45,78,32,12,5];
//   nums.forEach((val) =>{
//     console.log(val*val);
//   })


// let nums = [45,78,32,12,5];

// let calsum = (val) => {
//     console.log(val*val);
// };
// nums.forEach(calsum);



// =============================================
// map 

//  let nums = [54,87,35];

//  let newarr = nums.map((val) => {
//     return val;
//  });

//  console.log(newarr);

//  let calsquare = (num) => {
//     console.log(num * num);
//  };


// ==================================================
// filter 
// let arr  = [54,87,35];
// let even = arr.filter ((val) =>{
//     return val % 2 === 0;
// });

// console.log(even);

// =========================================

// reduce methods 

// let arr = [1,2,3,4];

// let output = arr.reduce((prev, curr) => {
//     return prev + curr ;
// });

// console.log(output);


// big print or small print in array 
// =============================

// let arr = [1,2,3,4, 45, 54, 24];

// const output = arr.reduce((prev, curr) => {
//     return prev < curr ? prev : curr ;
// });

// console.log(output);

// ===============================================

// Q ---      Filter out the mark of student who get the 90+ score 

// let arr = [45,84,65,98,95,78,92,96,91];

// let toppers = arr.filter ((val) => {
//     return val > 90;
// });

// console.log(toppers);

// ============================================================

// Q take a number n as input from user. create a number of array from
// 1 to n.

// let n = prompt("enter a number : ");

// let arr = [];

// for(let i = 1; i<=n; i++ ){
//     arr[i-1] = i;
// }
// console.log(arr);

// ===============================================================

// Q use the reduce method to calculate sum of all number in the array...

// arr = [45,78,35,68,95,45,58];

// let output = arr.reduce((prev, curr) =>{
//     return prev + curr ;
// })

// console.log(output);

// -----------------------------------------------------


// let n = prompt("enter a number : ");

// let arr = [];

// for(let i = 1; i<=n; i++ ){
//     arr[i-1] = i;
// }
// console.log(arr);

// let sumarray = arr.reduce((prev, curr) =>{
//     return prev + curr ;
// })

// console.log(sumarray);

// =================================================

// Q use the reduce method to calculate product  of all number in the array...

// let arr = [2,8,6,7];

// let product = arr.reduce((prev, curr) =>{
//     return prev * curr ;
// })
// console.log(product);

// -------------------------------------------------

// let promptbox = prompt("Enter a number");

// let arr = [];

// for(let i=1; i<= promptbox ; i++){
//     arr[i-1] = i ;
// }
//     console.log(arr);

// let sum = arr.reduce((prev, curr) => {
//     return prev + curr ;
// })
// console.log("sum of number", sum);

// let product = arr.reduce((prev, curr) => {
//     return prev * curr ;
// })
// console.log("product of number",  product);

// ===============================================================

// let h2 = document.querySelector("h2");

// console.dir(h2.innerText);

// h2.innerText +=  "from apna college student";

// xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for(div of divs){
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }

// ---------------------------------------------
// settimeout

// console.log("one");
// console.log("Two");
// console.log("Three");
// setTimeout(() => {
//         console.log("hello");
// }, 5000);

// console.log("Four");
// console.log("five");

// -------------------------------------------
// callback 

// function sum (a,b) {
//     console.log(a+b);
// }

// function calculate (a,b, sumcallback) {
//     sumcallback(a, b);
// }

// calculate(1,2,sum);

// =====================================================

//  nested if else 

    // let age = 19;
    // if( age >=18 ){
    //     if(age >=60){
    //         console.log("senior");
    //     }
    //     else{
    //         console.log("Middle");
    //     }
    // }
    // else{
    //     console.log("chiled");
    // }


    // nested loops

    // for(let i= 0; i<5; i++){
    //         str = "";
    //     for( let j= 0; j<5; j++){
    //         str = str + j ;
    //     }
    //     console.log(i, str);
    // }

    // ============================================

    // callback hell  =>  call back is a programing structure the
    //  nested callbacks stacked below one another forming a pyramid
    // structure .   ( pyramid of doom)
    // this style of programing becomes dificulty to understand & 
    // manage .
    // manage the callback to use promises
    

    // function getdata(dataid, getNextdata){
    //     setTimeout( () => {
    //         console.log("data = ", dataid);
    //         if(getNextdata){
    //             getNextdata();
    //         }
    //     }, 2000);
    // }

    // getdata(1, ()=>{
    //     console.log("the next data2......");
    //     getdata(2, () =>{
    //         console.log("the next data3.......");
    //         getdata(3, ()=>{
    //             console.log("the next data4.......");
    //             getdata(4);
    //         });
    //     });
    // });


    // --------------------------

    // function raj (data1 , nextdata) {
    //     setTimeout ( () => {
    //         console.log(data1);
    //         if(nextdata){
    //             nextdata();
    //         }
    //     }, 3000);
    // }

    // raj(1, ()=>{
    //     console.log("The next generate data2 ........");
    //     raj(2, ()=>{
    //         console.log("The next generate data3 ........");
    //         raj(3, () =>{
    //             console.log("The next generate data4 ........");
    //             raj(4);
    //         });
    //     });
    // });

    // ----------------------------------------------------

    // promises => promises is one type of object in javascript and
    // promises is also solution of callstack hell . 
    // a java script promise object can be ------
    //     pending : a result is undefined
    //     resolved : the result is a value (fulfilled)    
    //     reject : the result is an error object 

//   let getpromise = () => {
//     return new Promise ((resolve, reject ) => {
//         console.log(" i'm promises");
//         // resolve("sucess");
//         reject("network error");
//     });
//   };

//   let promise = getpromise();
//   promise.then((res) => {
//     console.log("promise fulfilled", res);
//   });

//   promise.catch((error) => {
//     console.log("rejected", error);
//   });


// ===========================================================

// promise chain => 


    // function asyncFunc () {
    //     return new Promise((resolve, reject) => {
    //         setTimeout(() => {
    //             console.log("data1");
    //             resolve("sucess");
    //         },3000);
    //     });
    // }

    // console.log("Fetching data1 ...........");

    // let promise = asyncFunc();
    // promise.then((res) =>{
    //     console.log(res);
    // } );

// -------------------------

// function asyncFunc1 () {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("sucess");
//         }, 2000);
//     });
// } 

// function asyncFunc2 () {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("sucess");
//         },2000);
//     });
// }

// console.log("feching data1 ......");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log(res);


//     console.log("feching data2 ..........");
//     let p2 = asyncFunc2();
//     p2.then((res) => {
//         console.log(res);
//     });
// });


// ---------------------------------------------------




  