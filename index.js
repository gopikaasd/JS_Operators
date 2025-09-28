// Arithmetic 

let a = 10;
let b = 5;

let c = a + b;
let d = a - b;
let e = a * b;
let f = a / b;
let g = a % b;

console.log(c);
console.log(d);
console.log(e);
console.log(f);
console.log(g);

console.log(a ** 2); //Exponetional or power

//Assignment

let assign = 10; //Assign a value into a vraiable (=)

let x = 10;
x += 5; //Addition assignment
console.log(x);

let y = 10;
y -= 5; //Subtraction assignment
console.log(y);

let z = 10;
z *= 5; //Multiplication assignment
console.log(z);

let q = 10;
q /= 5; //Division assignment
console.log(q);

let s = 10;
s %= 5; //Modulus assignment
console.log(s);

//Comparison

if (10 == 10) {
    console.log("Yes");
}


if (10 === "10") {
    console.log("True");
}

//Logical

if (true && true) //And =>both condition are true
{

}

if (true || flase) //Or => Any one condition is true
{

}
if (!true) {

}

//Ternary
let pass=20;
pass>=10 ? console.log("Student Pass") : console.log("Student Fail");

//Syntax
//condition ? expressionIfTrue : expressionIfFalse;