1/*
 var nam= window.prompt("enter the name");
 var age=Number(window.prompt("enter the age"));

var result=2026-age;
console.log(result)
2*/
// var egp =Number(window.prompt("enter the egp"));
//  var usd =egp/47.22;
//   var eur= egp/54.35;
//   var  gbp= egp/61.95;
//  console.log(egp+ " EGP = $" +usd+" USD," +eur+" EUR,"+gbp+" GBP")

3//  var number=Number(window.prompt("enter the number"))
//  if(number%2==0){
//     console.log(number +" is an even")
//  }else{
//     console.log(number +" is a odd")
//  }
4// var hour=Number(window.prompt("enter the number"));
// if(hour>=0&&hour<=11){
//     console.log("GOOD MORNING")
// }else if(hour>=12&&hour<=17){
//     console.log("good afternoon")
// }else if(hour>=18&&hour<=23){
//     console.log("good evening")
// }
5// var score1=Number(window.prompt("enter the score1"));
// var score2=Number(window.prompt("enter the score2"));
// var score3=Number(window.prompt("enter the score3"));
// var average=score1+score2+score3/3;
// if(average>=50){
//     console.log("Average: "+average+",Status: pass");
// }else{
//      console.log("Average: "+average+",Status: pass");
// }
6// var number1=Number(window.prompt("enter number one"));
// var number2=Number(window.prompt("enter number two"));
// var operator=window.prompt("enter  operator")
// var result;
// switch(operator){
//     case "+":
//         result=number1+number2;
//         break;
//          case "-":
//         result=number1-number2;
//         break;
//          case "+":
//         result=number1*number2;
//         break;
//          case "+":
//         result=number1/number2;
//         break;
// }
7// console.log(number1+" "+operator+""+number2+"="+result)
//  var number=Number(window.prompt("enter the number"));
//  for(i=1;i<=10;i++){
//     console.log(number+ "x"+ i+ "=" +(number*i))
//  }
8// for(var i=2;i<=10;i+=2){
//     console.log(i)
// }
9// var fractorial=1;
// for(var i=1;i<=5;i++){
//     fractorial= fractorial*i;
// }
// console.log(fractorial);
10// var number=1;
// while(number*number<=50){
//     n=n+1;
// }
// console.log(n);
11// var number1=Number(Prompt("enter first number"));
// var number2=Number(prompt("enter second number"));
// number1=number1+number2;
// number2=number1-number2;
// number1=number-number2;
// console.log("after swapping: num1="+num1+", num2=" +num2);
12// var age =Number(prompt("enter your age:"));
// var hasTicket =prompt("do you have a ticket");
// if(age>=18 ||hasTicket =="YES"){
//     console.log("access granted: true");
// }else{
//     console.log("access granted:false")
// }
13// var a=Number(prompt("enter first number:"));
// var b =Number(prompt("enter second number:"));
// var c=Number(prompt("enter third number:"));
// if(a >=b && a >= c ){
// console.log("largest number is:" +a)
// }else if(b>=a && b>=c){
//     console.log("largest number is :" +b)

// }else{
//     console.log("largest numberis :" +b)
// }
14// var hours = Number(prompt("enter hours worked:"));
// var rate = Number(prompt("enter hourly rate"));
// if(hours >40){
//     var regular =40*rate;
//     var overtime =(hours -40)*rate *1.5;
//     var total =regular +overtime;
//     console.log("regular: $" + regular + ",overtime :$"+overtime+",total:$"+total);
// }else{
//     var regular =hours * rate;
//     console.log("regular:$" +regular+",overtime:$,total :$"+regular);
// }
15// var w =Number(prompt("weight:"));
// var h =Number(prompt("height:"));
// var x = w / (h*h);
// if(x<18.5){
//     console.log("underweight");
// }else if(x<25){
//     console.log(" normal weight");

// }else if (x<30){
//     console.log("overweight");
// }else{
//     console.log("obase");
// }
16// var amount =Number(prompt("enter amount:"));
// var tax =amount * 0.10;
// var  discount =0;
// if(amount > 100){
//     discount=amount *0.05;
// }
// var finalprice = amount +tax -discount;
// console.log("subtotal: $" + amount + ",tax :$"+tax+",discount" +discount+ ", final :$"+finalprice);
17// var operation=Number(Prompt("1: balance,2:withdraw,3:deposit"));
// var balance =Number(prompt("balance:"));
// if(operation ==1){
//     console.log("your balance is : $"+balance);
// }else if(operation == 2){
//     amount = Number(prompt("amount"))
//     console.log("withdrew $ " +amount+ "new balance :$" +(balance -amount));
// }else if (operation == 3){
//     amount =Number(prompt("amount:"));
//     console.log("deposited $" +amount+ "new balance: $" +(balance +amount));
// }
18// for (var i=1;i<=100;i++){
//     if(i%3==0 && i%5==0){
//         console.log("fizzbuzz")
//     }else if(i%3 == 0){
//         console.log("fizz");
//     } else if(i%5 == 0){
//         console.log ("buzz");
//     }else{
//         console.log(i);
//     }
// }
19// var rows= Number(prompt("enter rows:"));
// var stars ="";
// for(var i=1;i<=rows;i++){
//     stars =stars+"*";
//     console.log(stars);
// }
20// var number = prompt("enter a number");
// var sum =0;
// for(var i=0;i<number.length;i++){
//     sum = sum + Number(number[i]);
// }
// console.log("sum of digits : " + sum);