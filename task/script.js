/** Q1
	 * Write a program to read the radius of a circle and calculate 
	 * its area using the formula:
		
    let r =parseFloat(prompt("enter the radius circle:"))
let area = (22/7) *r *r
console.log("area of circle and radius" + r.toFixed(8) + "is" + area.toFixed(8));
*/




/** Q2
	 * Write a Java program to calculate Simple Interest using the formula:
 		SI = (P × N × R) / 100
 		
let p=prompt("Enter a principal amount :")
let r=prompt("Enter the rate of interes :")
let n=prompt("Enter a no of yrs :")
let si =(p*n*r)/100
console.log("Simple interest :",si);
*/


/** Q3
	 * This program calculates Compound Interest using the formula:
 		F = P × (1 + i)ⁿ

let p=prompt("Enter a principal amount :")
let r=prompt("Enter the rate of interest :")
let n=prompt("Enter a no of yrs :")
let i=r/100
let f=p * Math.pow(1 + i,n)
console.log("Compound interest  " + f.toFixed(2));


/*Q4
 * This program converts temperature from Fahrenheit to Celsius using the formula:
		C = (5/9) × (F - 32)
		
	 
let f =parseFloat(prompt("input to test :"))
let c=(5/9.0) * (f - 32)
console.log("output :", f.toFixed(6) + "deg F is" + c.toFixed(6) + "deg c");
*/
/** Q5
	 *  This program calculates the Volume and Surface Area of a sphere 
	 *  using the following formulas:

let r=prompt("enter the radius of sphere :")
let vol =(4/3) * Math.PI * Math.pow(r,3)
let s = 4 * Math.PI *Math.pow(r,2)
console.log("volume of spherre :" ,vol);
console.log("area of sphere :" ,s);

*/

/** Q6
	 * This program allows the user to enter 3 test marks of a student, 
	 calculates the total and average, and displays the result.
	 
	

let a =parseFloat(prompt("mark 1 :"))
let b= parseFloat(prompt("mark 2:"))
let c = parseFloat(prompt("mark 3 :"))
let d=a+b+c
let e=d/3
console.log("total marks :",d);
console.log("average mark :",e);
*/

/** Q7
	 * This program reads a five-letter word from the user and encodes 
	 it by subtracting 1 from the ASCII value of each character. 
	 It then prints the newly encoded word.
	 
	

let w=prompt("enter five letters :")
if(w.length ==5){
	let vis ="";
	
for(i=0;i< w.length;i++)
{
	vis +=String.fromCharCode(w.charCodeAt(i)-1)

}
console.log(vis);
}
else{
	console.log("input error please try again");
	
}
*/

/** Q8
	 * This program calculates the sum of the first n odd integers 
	 (Example: 1 + 3 + 5 + ... + (2n - 1)).
	 
	
let a =parseFloat(prompt("enter the odd numbers to sum :"))
if(a>0)
{
	let sum =0
let sp="";
for(let i=1;i<=(2*a-1);i+=2)
{
	sum +=i
	
	sp+=i
	if(i<2*a-1) sp +="+";

}
console.log(`Sum of first ${a} odd numbers is ${sum}\n(${sp} = ${sum})`);
}
else{
	console.log("invalid please try again");
	
}
	*/
	/** Q9
	 * This program finds the sum of even numbers between 2 and 30 (inclusive).
	 	
	 let a=parseFloat(prompt("enter start value :"))
	 let b=parseFloat(prompt("enter end value :"))
let tot=0
let even=[]
for(let n = a;n <=b;n++)
{
if(n % 2==0){
tot+=n
even.push(n)
	}
}

console.log(`Sum of even numbers from ${a} to ${b} = ${tot}`);
console.log(`Even numbers: ${even.join(" + ")} = ${tot}`);

*/

  /** Q10
	 * This program calculates and prints the product of odd numbers from 1 to 15.
		(Odd numbers: 1, 3, 5, 7, ..., 15)
		

let a=parseFloat(prompt("enter start value :"))
	 let b=parseFloat(prompt("enter end value :"))
let tot=1
let odd=[]
for(let n = a;n <=b;n++)
{
	if(n%2!==0){
tot*=n
odd.push(n)
}
}
    console.log(`Product of odd numbers from ${a} to ${b} = ${tot}`);
    console.log(`Odd numbers: ${odd.join(" × ")} = ${tot}`);
*/

 /** Q11
	 * This program reads a number n from the user and prints the 
	 factorial of numbers from 1 to n in a table format.
let n=parseFloat(prompt("enter a n value "))
function fact(a) {
	let r=1
for(let i=1;i<=a;i++)
{
r *=i
}
return r
}
console.log("N   |   Factorial");
console.log("--------------------");

for (let i = 1; i <= a; i++) {
    console.log(i + "   |   " + fact(i));
}
	*/

	/** Q12
	 * This program reads 5 numbers (each between 1 and 30) from the user.
	 For each number, it prints a line with that many asterisks *, 
	 forming a simple bar chart or histogram.
	let a=prompt("enter 5 values ")
	let n=a.split("") 
	for(let num of n){
		 console.log(num + " " + "*".repeat(num));
	}
		 */
		/** Q13
	 * This program first reads how many numbers the user wants to enter 
	 (N). Then it reads those N numbers and finds the smallest among 
	 them.
		let a =parseFloat(prompt("enter 5 numbers "))
		let small=0;
		for(let i=1;i<=a;i++)
		{
			let num=parseFloat(prompt("enter a number" + i + ":"))
if(i==1){
	small=num
}
else if(num <small){
	small=num
}
		}
		console.log("The smallest number is: " + small);
*/


/** Q14
	 *  This program will read a line of text from the user, analyze 
	 each character, and count how many are letters, digits, whitespace, 
	 or other types of characters (like punctuation).

let text = prompt("Enter the text below:")
let letters = 0;
let digits = 0;
let spaces = 0;
let others = 0;
for (let i = 0; i < text.length; i++) {
    let ch = text[i];

    if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
        letters++;
    } 
    else if (ch >= '0' && ch <= '9') {
        digits++;
    } 
    else if (ch === ' ') {
        spaces++;
    } 
    else {
        others++;
    }
}

console.log("Letters : " + letters);
console.log("Digits : " + digits);
console.log("Space Chars : " + spaces);
console.log("Others : " + others);
*/
/** Q15
	 *  This program uses a switch statement to examine the value of 
	 an integer called flag. Based on its value, it prints one of the
	 following messages:
		HOT if the flag has the value 1.
		LUKE WARM if the flag has the value 2.
		COLD if the flag has the value 3.
		OUT OF RANGE if the flag has any other value.
		

let code = parseInt(prompt("Enter Heat code (1-3):"));

if (code === 1) {
    console.log("Flag 1 is HOT");
} 
else if (code === 2) {
    console.log("Flag 2 is LUKE WARM");
} 
else if (code === 3) {
    console.log("Flag 3 is COLD");
} 
else {
    console.log("Invalid Heat code!");
}
*/

/** Q16 
	 *  This program uses a switch statement to examine the value of a 
	 char-type variable called colour and prints one of the following
	 messages, depending on the character assigned:
		RED if either r or R is assigned to colour.
		GREEN if either g or G is assigned to colour.
		BLUE if either b or B is assigned to colour.
		BLACK if any other character is assigned to colour.

let code = prompt("Enter Color code character:").toLowerCase();

if (code === "r") {
    console.log("Color Code r is RED");
} 
else if (code === "g") {
    console.log("Color Code g is GREEN");
} 
else if (code === "b") {
    console.log("Color Code b is BLUE");
} 
else {
    console.log("Invalid Color Code!");
}
	*/
 /** Q17
	 *  This program checks the temperature value (temp) and determines 
	 the physical state of water:
		If temp < 0 → "ICE"
		If temp is between 0 and 100 (inclusive) → "WATER"
		If temp > 100 → "STEAM"
let temp = parseFloat(prompt("Enter the water temperature:"));
let status;
if (temp <= 0) {
    status = "ICE";
} else if (temp < 100) {
    status = "LIQUID";
} else {
    status = "STEAM";
}
console.log(`Water status is ${status} for the Temperature ${temp.toFixed(2)}`);
*/

 /** Q18
	 *  This program takes a string (text) and creates its reverse 
	 version in another string (reverseText). Each character from the 
	 original string is added in reverse order to the new string.
	 
let text = prompt("Enter the string below:");
let reversed = text.split("").reverse().join("");
console.log("Reversed Text: " + reversed);
*/


/** Q19
	 * This program reads a set of numbers from the user and calculates 
	 the cumulative product, which means multiplying all the numbers 
	 together one by one.
let n = parseInt(prompt("Enter how many numbers you want to multiply:"));
let product = 1;
for (let i = 1; i <= n; i++) {
    let num = parseFloat(prompt(`Enter number ${i}:`));
    product *= num; 
}
console.log("Cumulative Total = " + product);
*/
 /** Q20
	 * This program calculates and displays the first n numbers in the 
	 Fibonacci sequence. Each number is the sum of the previous 
	 two numbers.
let n = parseInt(prompt("How many Fibonacci terms?"));
let a = 1, b = 1;
let result = a + " " + b;
for (let i = 3; i <= n; i++) {
    let next = a + b;
    result += " " + next;
    a = b;
    b = next;
}
console.log(result);
*/
/** Q21
	 * This program reads a number n and prints the first n prime numbers.
	 A prime number is a number that is divisible only by 1 and itself.
	 
let n = parseInt(prompt("How many Prime numbers?"));
let primes = [];
let num = 2;

while (primes.length < n) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        primes.push(num);
    }

    num++;
}
console.log(primes.join(" "));
*/
  

 /**Q22
   This program prints a right-aligned triangle star pattern using 
	 nested for loops. The number of lines (n) is provided by the user.
	 
let n = parseInt(prompt("Enter Number of Lines:"));
for (let i = 1; i <= n; i++) {
    let line = "";

    for (let s = 1; s <= n - i; s++) {
        line += " ";
    }

    for (let inc = i; inc < i + i; inc++) {
        line += " * ";
    }
    console.log(line);
}
	*/

/** Q23
   This program prints a numeric pyramid pattern where numbers 
	 increase from the middle outwards and then decrease symmetrically. 
	 The pattern is centered and uses nested loops
let n = parseInt(prompt("Enter Number of Lines:"))
for (let i = 1; i <= n; i++) {
    let line = "";
    for (let s = 1; s <= n - i; s++) {
        line += " ";
    }

    let num = i;
    for (let k = 1; k <= i; k++) {
        line += num;
        num++;
    }
    num -= 2; 
    for (let k = 1; k < i; k++) {
        line += num;
        num--;
    }

    console.log(line);
}
*/

 /** Q24
	 * This program reads n numbers into an array, calculates the average 
	 of those numbers using a loop, and displays the result. 
	 It demonstrates how to use arrays and object-oriented concepts 
	 like classes and methods in Java.
function calculateAverage() {
    let n = parseInt(prompt("Enter how many numbers:"));
    let numbers = [];

    console.log("Enter the numbers:")
    for (let i = 0; i < n; i++) {
        let num = parseFloat(prompt(`Enter number ${i + 1}:`));
        numbers.push(num);
    }
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    let average = sum / n;
    console.log(`Average of the numbers: ${average.toFixed(2)}`);
}
calculateAverage();
*/

/** Q25
	 * This program reads n integers into an array and finds the second
	 largest number among them. It uses a class with methods for input, 
	 processing (finding second largest), and output. It showcases 
	 array handling and object-oriented principles in Java.
	 
let n = parseInt(prompt("Enter how many numbers:"));
let numbers = [];

for (let i = 0; i < n; i++) {
    numbers.push(parseInt(prompt(`Enter number ${i + 1}:`)));
}

let largest = -Infinity;
let secondLargest = -Infinity;

for (let num of numbers) {
    if (num > largest) {
        secondLargest = largest;
        largest = num;
    } else if (num > secondLargest && num < largest) {
        secondLargest = num;
    }
}

console.log(`Second largest number is: ${secondLargest}`);
*/