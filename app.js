/*==================================== Question No 1 =========================================
className
======================================= Answer =====================================*/
// function styling(){
//     let heading= document.getElementById('heading');
//     heading.className += ' head';
// }

/*==================================== Question No 2 =========================================
classList
======================================= Answer =====================================*/
// let heading = document.getElementById('heading');
// function adding(){heading.classList.add('head')}
// function removing(){heading.classList.remove('head')}
// function toggling(){heading.classList.toggle('head')}




/*==================================== Question No 3 =========================================
Current Date & Time
Create a script that prints the current date and time in this format:
08-09-2025 04:35:20.
======================================= Answer =====================================*/
// let date = new Date();
// console.log(date,typeof date);
// let time = date.toLocaleTimeString();
// console.log(time);
// let dt = date.toLocaleDateString();
// console.log(dt);
// let days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
// let day = date.getDay();
// console.log(day);
// console.log(days[day])
/*==================================== Question No 4 =========================================
Countdown to Your Birthday
Input your birth date, and calculate how many days are left until your next birthday.
======================================= Answer =====================================*/
// let today = new Date();
// let thisYear = today.getFullYear();
// console.log(thisYear);
// let nextBirthday = new Date(thisYear,6, 9);
// console.log(nextBirthday);
// if(today > nextBirthday){nextBirthday = new Date(thisYear + 1,8,9)}
// let difference = nextBirthday - today;
// console.log(difference);
// let daysLeft = difference/ (1000*60*60*24);
// daysLeft = Math.ceil(daysLeft)
// console.log(daysLeft);
// console.log(`Days left until your next birthday : ${daysLeft}`);





/*==================================== Question No 5 =========================================
Past vs Future Date
Write a function that takes any date as input and tells whether it’s in the past, today, or future.
======================================= Answer =====================================*/
// let today = new Date();
// let thisyear = today.getFullYear();
// console.log(thisyear);
// let thisdate = today.getDate();
// console.log(thisdate);
// let thismonth = today.getMonth()+1;
// console.log(thismonth);
// let need = new Date('sep 8,2025');
// console.log(need);
// let needYear = need.getFullYear();
// console.log(needYear);
// let needMonth = need.getMonth()+1;
// console.log(needMonth);
// let needDate = need.getDate();
// console.log(needDate);
// if(needYear < thisyear){console.log('past')}


// else if (needYear == thisyear && needMonth == thismonth && needDate < thisdate || needYear == thisyear && needMonth < thismonth){console.log('past')}
// else if(needYear == thisyear && needMonth == thismonth && needDate > thisdate ||needYear == thisyear && needMonth > thismonth){console.log('future')}
// else{console.log('today')}





/*==================================== Question No 6 =========================================
Circle Area
Write a function that takes a radius and returns the area of a circle using Math.PI.
Formula: area = Math.PI * r * r.
======================================= Answer =====================================*/
// function area(radius){
//     return area = Math.floor(Math.PI * radius * radius)

// }
// let ans = area(2);
// console.log(ans)

/*==================================== Question No 7 =========================================
number to string
======================================= Answer =====================================*/
// let num = 325;

// console.log(num,typeof num);
// // let str = num.toString();
// // let str = num + '';
// // let str = String(num);
// let str = `${num}`;

// console.log(str,typeof str)

/*==================================== Question No 8 =========================================
string to number
======================================= Answer =====================================*/
// let str = '23.768';
//      str = +(str);
//     //  str = parseInt(str);
//     str = parseFloat(str);
//     str = Number(str)
// console.log(str,typeof str)


/*==================================== Question No 9 =========================================
.charAt()
======================================= Answer =====================================*/
// let str = 'acha';
// console.log(str.charAt(2));
// let num = 9;
// console.log(Math.sqrt(num));
// let num2 = -769;
// console.log(Math.abs(num2));
// let number = 2.786;
// console.log(Math.round(number));
// console.log(Math.ceil(number));
// console.log(Math.floor(number))




/*==================================== Question No 10 =========================================
create chart
======================================= Answer =====================================*/
// function chart(a,g,f){

//     let fist = "*".repeat(a);
//     console.log(fist)
//     let second = "*".repeat(g);
//     console.log(second);
//     let third = "*".repeat(f);
//     console.log(third)
// }
// chart(3,8,23)

/*==================================== Question No 11 =========================================
random password
======================================= Answer =====================================*/
// var randmValue = "@$#%&*()_67441;sdf1asd";
// var pass = '';
// for(let i = 0; i <= 8;i++){var ranNum = Math.floor(Math.random()*randmValue.length);
//  console.log(ranNum)
//     pass +=  randmValue[ranNum];

// }
//    console.log(ranNum)
// console.log('your random password ==>', pass)



/*==================================== Question No 12 =========================================
replace() and replaceAll()
======================================= Answer =====================================*/
// let str = 'javascript'
// let a = str.replace('a','b');
// console.log(a)
// let b = str.replaceAll('a','b');
// console.log(b);
// console.log(str.indexOf('a'));
// console.log(str.lastIndexOf('a'));


/*==================================== Question No 13 =========================================
hoisting
======================================= Answer =====================================*/
// console.log(a)
//  var a = 4;

// add(2,8)
//  function add(a,b){console.log(a+b)}
// fun(3,2)
//  const fun = (a,b)=>{console.log(a*b)}
// console.log(a)
// let a = 5;



/*==================================== Question No 14 =========================================
exponentiation operator
======================================= Answer =====================================*/
// let number = 3;
//        let ans = number ** 2;
//        console.log(ans);
//        output = 9
// let num = 2;
// let answ = num ** 2;
// console.log(answ)

// let num2 = 2;
// console.log(Math.pow(num2,3))


/*==================================== Question No 15 =========================================

======================================= Answer =====================================*/
//  let get = document.getElementById('center');

//  let getprevious = get.previousElementSibling; output = contact

//  let getprevious = get.previousElementSibling.previousElementSibling; output = Help

//  let getprevious = get.previousElementSibling.previousElementSibling.previousElementSibling; output = null;

//  console.log(getprevious)

// let getNext = get.nextElementSibling;

// console.log(getNext)

// let get = document.getElementById('center');
// console.log(get);
// console.log(get.previousElementSibling);
// console.log(get.previousElementSibling.previousElementSibling.previousElementSibling);
// console.log(get.nextElementSibling.nextElementSibling.nextElementSibling)




/*==================================== Question No 15 =========================================
switch statement
======================================= Answer =====================================*/

//    var month = 6; 
// switch(month){case(1):console.log('jan')
//     break;
//     case(2):console.log('feb')
//     break;
//     case(3):console.log('mar')
//     break;
//     case(4):console.log('april')
//     break;
//     case(5):console.log('may')
//     break;
//     case(6):console.log('june')
//     break;
//     case(7):console.log('july')
//     break;
//     case(8):console.log('aug')
//     break;
//     case(9):console.log('september')
//     break;
//     case(10):console.log('octo')
//     break;
//     case(11):console.log('Nov')
//     break;
//     case(12):console.log('Dec')
//     break;
//     default:console.log('plz enter valid number')
// }
            

/*==================================== Question No 16 =========================================
Grade Checker
Input a letter grade (A, B, C, D, F) and use a switch 
 print its meaning (e.g., A = Excellent, B = Good, etc.).
======================================= Answer =====================================*/
//  let grade = prompt('Enter grade');
//  switch(grade){
//        case('A'):
//        console.log('Excellent');
//     break;
//        case('B'):
//        console.log('Good');
//        break;
//        case('C'):
//        console.log('poor');
//       break;
//        default :console.log('weak and bad')
//  }



/*==================================== Question No 17 =========================================
FizzBuzz++ → Classic: print numbers 1–100, replace multiples 
of 3 with "Fizz", 5 with "Buzz", 3 & 5 with "FizzBuzz". (Tests loops, conditions, modulus)
======================================= Answer =====================================*/

// let array = [];
// for(let num = 1; num <=100; num++){
//        array.push(num)
// }
// console.log(array);
// let fizzBuzz = array.map((num)=>{
//        if(num % 15 === 0)return "FizzBuzz";
//        else if(num % 3 === 0) return "Fizz";
//        else if(num % 5 === 0) return "Buzz";
//        else return num;
// })
// console.log(fizzBuzz)
/*==================================== Question No 18 =========================================
watch
======================================= Answer =====================================*/

// setInterval(() => {
//   let second = new Date().getSeconds();
// console.log(second);
// let minutes = new Date().getMinutes();
// let hour = new Date().getHours();
// console.log(minutes);
// console.log(hour)
// let display = document.getElementById('heading');
// display.innerHTML = `${hour}:${minutes}:${second}`;
// }, 1000);



/*==================================== Question No 19 =========================================
callback function
======================================= Answer =====================================*/
//  function main(a, b) {
//   let ans = a + b;
//   console.log(ans);
// }

// function second(cb) {
//   let a = 4;
//   let b = 5;
//   cb(a, b); // pass a and b to the callback
// }

/*==================================== Question No 20 =========================================
Write a callback function that takes two numbers and multiplies them, then prints the result.
======================================= Answer =====================================*/
// function main(a,b){ return a * b;}
// function process(ok,u,y){ return ok(u,y)}
// let ans = process(main,4,3)

// console.log(ans)
/*==================================== Question No 21 =========================================
Write a callback function that takes a person’s name and prints a greeting message like:
Hello Ali!
======================================= Answer =====================================*/

// function main(name){ return `Hello ${name}`}
// function process(mai,namee){ return mai(namee)}
// let ans = process(main,'Ali')
// console.log(ans)


/*==================================== Question No 22 =========================================
Write a callback function that takes a number and prints its square.
======================================= Answer =====================================*/
// function main(num) {return num ** 2;}

// function process(cb,n){ return cb(n)}
// let ans = process(main,6);
// console.log(ans)
// console.log('hello')


/*==================================== Question No 23 =========================================
Write a callback function that takes a number and checks whether it is Even or Odd, then prints the result.
======================================= Answer =====================================*/
// function main(num){if(num % 2 == 0){console.log('Even')}
// else{console.log('odd')}
// }

// function process(main,num){ return main(num)}
// process(main,6)



/*==================================== Question No 24 =========================================
Write a callback function that uses setTimeout to print a message after 3 seconds.
======================================= Answer =====================================*/
// function main(name){setTimeout(() => {console.log('i am waiting',name)
    
// }, 3000);}

// function process(cb,name){ return cb(name)}
// process(main,'Ali')

/*==================================== Question No 25 =========================================
Greeting Callback

Write a function greet(name, callback) that prints "Hello, <name>".

Then call the callback() function to print "How are you?".
======================================= Answer =====================================*/
// function main(){console.log('how are you')}
// function greet(callback,name){console.log('hello ',name);
//     callback();
// }
// greet(main,"Ali")



/*==================================== Question No 26 =========================================
Math Operation

Create a function calculate(a, b, operation) where operation is a callback 
(e.g., add, subtract, multiply).

Test it with different operations.
======================================= Answer =====================================*/
// function add(a,b){return add = a + b;}
// function multiply(a,b){return a*b;}
// function subtract(a,b){return a-b;}

// function process(callback,m,n){
//    return callback(m,n)
// }
// let ans = process(add,3,5);
// let ans2 = process(multiply,2,9);
// console.log(ans2)

// console.log(process(subtract,9,1))


/*==================================== Question No 27 =========================================
Array Filter

Write a function filterArray(arr, callback) that goes through each element of 
an array and only keeps the elements where callback(item) returns true.

Example: pass a callback that keeps only even numbers.
======================================= Answer =====================================*/

// function callback(arr){ let ans = arr.filter((item)=>{return item % 2 === 0});
// return ans;
// }

// function process(cb,arr){
//     return cb(arr)
//     }

// console.log(process(callback,[1,2,3,4,5,6,7,8,9,10]))


/*==================================== Question No 28 =========================================
local variable
======================================= Answer =====================================*/
// function abc(){let a = 2;
//     let b = 3;
//     console.log(a+b);
//     return a;
// }
// abc()
// let ans = abc();
// console.log(a)

// var number = 2;
//         function modification(){var number = 5;
//         console.log('Local number',number);
//         window.number = window.number + 100;}

//         modification();
//         console.log('global number',number)
//         output = 102

// var num = 105;
// function modification(){
//     let num = 200;
//     console.log('local : ',num);
//     console.log(window.num)
//     window.num = window.num + 500;
//     console.log('global ', num)
// }
// modification();
// console.log(num)

// {let a = 10;
//     const  b = 20;
//     var c = 30
// }
// // console.log(a, typeof a);
// console.log(c,typeof c);
// console.log(b)
/*==================================== Question No 29 =========================================
Previous and nextElementSibling
======================================= Answer =====================================*/
// let get = document.getElementById('center');
// console.log(get);
// console.log(get.previousElementSibling.previousElementSibling);
// console.log(get.nextElementSibling);
// console.log(get.parentElement)


/*==================================== Question No 30 =========================================
Hoisting
======================================= Answer =====================================*/
// to call any variable function before defining it is called hoisting.
// console.log(a)
// var a = 4
// add(2,1)
// function add(a,b){console.log(a + b)}
// calculation(4,9)
// let calculation = (a,b)=>{console.log(a+b)}



/*==================================== Question No 31 =========================================
switch statement
======================================= Answer =====================================*/
// switch statement is used when we have to compare one value against multiple fixed options.
// let day = '';
// switch(day){case("1"):
//     console.log('sunday');
//     break;
//     case("2"):
//     console.log('monday');
//     break;
//     case("3"):
//     console.log('tuesday');
//     break;
//     default : 
//     console.log('Friday')
// }




/*==================================== Question No 32 =========================================
Math.pow()/Exponentiation operator
======================================= Answer =====================================*/
// it is the power of any number defining formula 
// let num = 2;
// // let ans = Math.pow(num,3);
// // console.log(ans)
// let ans = num ** 3;
// console.log(ans)



/*==================================== Question No 33 =========================================
oop class
======================================= Answer =====================================*/

//        class Student {
// constructor(name,age,designation){this.name = name;
//   this.age = age;
//   this.designation = designation;
// }
// details(){return `My name is ${this.name} and my age is ${this.age} and my designation is ${this.designation}`}
// }
// const newStudent = new Student('Aziz',30,'Designer')
// console.log(newStudent);
// let ans = newStudent.details();
// console.log(ans)

 

/*==================================== Question No 34 =========================================
class in oop and inheritence
======================================= Answer =====================================*/
// class Teacher {
//     constructor(name,subject,payScale){this.name = name;
//         this.subject = subject;
//         this.payScale = payScale;
//     }
//     showDetails(){return `My name is ${this.name}, I am teacher of subject ${this.subject} 
//     and my pay scale is ${this.payScale}`}
// }
// let newTeacher = new Teacher('Aziz','Math',16);
// console.log(newTeacher.showDetails())

// class AnotherTeacher extends Teacher {
//     constructor(name,subject,payScale,sector){ super(name,subject,payScale);
//         this.sector = sector;
        

//     }
//     details(){return `My name is ${this.name}, I am teacher of subject ${this.subject}. My pay scale 
//     is ${this.payScale} and i work in ${this.sector} Sector`}
// }
// let ans = new AnotherTeacher('Umer','biology',16,'Government');
// console.log(ans.details())




/*==================================== Question No 35 =========================================
class,inheritence
======================================= Answer =====================================*/
// class Student {
//     constructor(name,age){this.name =  name;
//         this.age = age;
//     }
//     show(){return `My name is ${this.name} and my age is ${this.age} years.`}
// }
// const newStudent = new Student('Habid',23);
// console.log(newStudent.show());

// class OtherInfomation extends Student {
//     constructor(name,age,course){
//         super(name,age);
//         this.course = course;
//     }
//     details(){return `My name is ${this.name}, My age is ${this.age} and i read in class ${this.course}`}
// }

// const newAnother = new OtherInfomation('Sqlain',30,'Matric');
// console.log(newAnother.details())



/*==================================== Question No 36 =========================================
polymorphism in oop
======================================= Answer =====================================*/
// class AeroPlane {
//     work(){console.log('Aeroplane fly in air')}
// }
// const newAeroPlane = new AeroPlane();
// newAeroPlane.work();
// class Fish extends AeroPlane {
//     work(){console.log('Fish swim in water')}
// }
// const newFish = new Fish();
// newFish.work()
// class Snake {
//     work(){console.log('snake crawls on soil')}
// }
// const newSnake = new Snake();
// newSnake.work()

/*==================================== Question No 37 =========================================
Encapsulation in oop
======================================= Answer =====================================*/

//        class BankAccount {
//   #balance = 100;
//   // deposit
//   deposit(amount){if(this.#balance >= 0){ return this.#balance = this.#balance + amount}}
//   // withdraw 
//   withdraw(amount){if(this.#balance > amount){return this.#balance = this.#balance - amount}
// else{return `insufficient balance`}}
// getBalance(){return this.#balance}

// }
// const newAccount = new BankAccount();
// let checkBalance = newAccount.deposit(100);
// console.log(checkBalance);
// let checkAfterWithdraw = newAccount.withdraw(800);
// console.log(checkAfterWithdraw);
// let currentBalance = newAccount.getBalance();
// console.log(currentBalance);


/*==================================== Question No 38 =========================================
.eval()
======================================= Answer =====================================*/
// eval is a js mehtod and it give us calculation of string values 
// console.log(eval(2+8-4*7))



/*==================================== Question No 39 =========================================
promise
======================================= Answer =====================================*/

// let prom = new Promise((resolve,reject)=>{
//     const number = prompt('enter number');
//     if(number % 2 == 0){resolve("promise resolved");
//         console.log(number)
//     }
//     else{reject("promise rejected");
//         console.log(number)
//     }
    
// }
// )
// prom
// .then((resolve)=>{console.log(resolve)})
// .catch((reject)=>{console.log(reject)})


/*==================================== Question No 40 =========================================
api
======================================= Answer =====================================*/

// function api(){
//     const apiUrl = 'https://dummyjson.com/users';
//     fetch(apiUrl)
//     .then((success)=>{return success.json()})
//     .then((realData)=>{console.log(realData);
//         show(realData.users)
//     })
//     .catch((err)=>{console.log(err)})
// }
// api()
// function show(api){let ul = document.getElementById('ul');
//     ul.innerHTML = api.map((item)=>{return `<li>${item.id} : ${item.firstName}</li>`}).join('')
// }
// show()


/*==================================== Question No 41 =========================================
api()
======================================= Answer =====================================*/
// function api()
// {const apiUrl = "https://dummyjson.com/products";
//     fetch(apiUrl)
//     .then((success)=> {return success.json()})
//     .then((realData)=>{console.log(realData);
//         show(realData.products)
//     })
//     .catch((error)=>{console.log(error)})
// }
// api();
// setTimeout((api) => {
    
// }, 5000);
// function show(api){let ul = document.getElementById('ul');
//     ul.innerHTML = api.map((item)=>{return `
//         <li>${item.id}: ${item.title}</li>`}).join("")
// }
// show()

/*==================================== Question No 42 =========================================
.flat()
======================================= Answer =====================================*/
// let arr = ['apple','mango',['grapes','banana'],'dates',['orange','carrot',['watermelon']]];
// console.log(arr);
// let array = arr.flat();
// console.log(array)
// let newAray = array.flat();
// console.log(newAray)



/*==================================== Question No 43 =========================================
object.fromentries()
======================================= Answer =====================================*/
// const obj = {name : 'Aziz',
//     age : 30,
//     course : 'web'
// }
// console.log(obj);
// let arr = Object.entries(obj)
// console.log(arr)

// let array = [['name','Aziz'],['age',30]];
// let arr = Object.fromEntries(array);
// console.log(arr)

/*==================================== Question No 44 =========================================
object.values and object.keys
======================================= Answer =====================================*/
// let obj = {name : 'Aziz',
//     age : 30,
//     course : 'web'
// }
// console.log(Object.keys(obj))
// console.log(Object.values(obj))



/*==================================== Question No 45 =========================================
trim() and string whitespace removal
======================================= Answer =====================================*/
// let str = ' hello js ';
// console.log(str.length,str);
// let st = str.trim();
// console.log(st,st.length);
// let stt = st.replace(/\s+/g,"");
// console.log(stt,stt.length)

// let str = ' i am learing javascript ';
// let st = str.replace(/\s+/g,'');
// console.log(st)





/*==================================== Question No 46 =========================================
object.keys(obj).length;
======================================= Answer =====================================*/
// let obj = {name :'Aziz'};
// console.log(Object.keys(obj).length)

// let num = [8,1,4,2,4,3];
// let ans = num.sort((a,b)=>a - b);
// console.log(ans)



/*==================================== Question No 47 =========================================

======================================= Answer =====================================*/
// function testing(){let arrayOne = document.getElementById('inputOne').value;
//     arrayOne = arrayOne.split(' ')

//     let arrayTwo = document.getElementById('inputTwo').value;
//     arrayTwo = arrayTwo.split(' ');

//     let display = document.getElementById('heading');
//     // first  we check length of both array 
//     if(arrayOne.length !== arrayTwo.length){return display.innerHTML = "Both Array's items length is not equal"}
//     // now we run loop on arrayOne
//     for(let i = 0; i < arrayOne.length;i++){if(arrayOne[i] !== arrayTwo[i]){return display.innerHTML= "Both Array's items are not equal"}}
//     return display.innerHTML = "Both Array's items are  equal"}






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*/


/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*//*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/




/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/



/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*//*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/




/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/



/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/






/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/







/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 1 =========================================
https://themewagon.com/themes/free-bootstrap-4-html5-web-developer-portfolio-website-template-satner/
======================================= Answer =====================================*/