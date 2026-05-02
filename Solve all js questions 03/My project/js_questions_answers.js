// ============================================================
// 🟢 SECTION 1: JavaScript Basics (Q1–5)
// ============================================================

// Q1. JavaScript kya hoti hai?
// JavaScript ek lightweight, interpreted programming language hai
// jo web pages ko interactive aur dynamic banane ke liye use hoti hai.

// Q2. JavaScript ka use kaha kaha hota hai?
// 1. Web Development (Frontend) - DOM manipulation, form validation
// 2. Backend Development - Node.js ke zariye server-side scripting
// 3. Mobile Apps - React Native ke zariye cross-platform apps

// Q3. Browser JavaScript ko kaise run karta hai?
// Browser mein ek built-in JavaScript Engine hoti hai (Chrome mein V8).
// Yeh engine JS code ko parse karke machine code mein convert karti hai
// aur execute karti hai.

// Q4. JavaScript ek compiled language hai ya interpreted?
// JavaScript mainly interpreted language hai, lekin modern engines
// (V8) JIT (Just-In-Time) compilation bhi use karte hain speed ke liye.

// Q5. Hello World Program
console.log("Hello World");


// ============================================================
// 🟢 SECTION 2: Interpreter vs Compiler (Q6–10)
// ============================================================

// Q6. Interpreter kya hota hai?
// Interpreter code ko line-by-line read karke directly execute karta hai
// bina pehle puri file ko compile kiye.

// Q7. Compiler kya hota hai?
// Compiler pura source code ek saath lete hai, us mein check karta hai,
// aur phir ek naya machine-code file banata hai jo baad mein run hoti hai.

// Q8. JavaScript interpreter-based kyun kehlati hai?
// Kyunki JavaScript ka code directly browser ke engine mein line-by-line
// execute hota hai, koi alag compilation step nahi hoti traditionally.

// Q9. Interpreter aur Compiler mein 2 differences:
// 1. Interpreter: line-by-line chalata hai | Compiler: pura code ek baar mein
// 2. Interpreter: error turant milti hai | Compiler: saari errors compile ke baad

// Q10. Compiler use karne wali languages (examples):
// C, C++, Java (bytecode compiler), Go, Rust


// ============================================================
// 🟡 SECTION 3: Variables — var, let, const (Q11–19)
// ============================================================

// Q11. Variable kya hota hai?
// Variable ek named container hai jo data/value store karta hai.

// Q12. var, let, const mein basic difference:
// var   → function-scoped, re-declarable, hoisted
// let   → block-scoped, re-assignable, NOT re-declarable
// const → block-scoped, NOT re-assignable, NOT re-declarable

// Q13. var ka scope kya hota hai?
// var function-scoped hota hai — poore function mein accessible hota hai.
function varScope() {
  if (true) {
    var a = 10;
  }
  console.log(a); // 10 — bahar bhi accessible hai
}
varScope();

// Q14. let ka scope kya hota hai?
// let block-scoped hota hai — sirf us {} block mein accessible hota hai.
function letScope() {
  if (true) {
    let b = 20;
    console.log(b); // 20
  }
  // console.log(b); // ❌ ReferenceError — bahar accessible nahi
}
letScope();

// Q15. const ka use kab karte hain?
// Jab value dobara change nahi karni ho — constants, config values, references.

// Q16. Kya const ko reassign kar sakte hain?
// Nahi. const ko reassign karne par TypeError aata hai.
// const pi = 3.14;
// pi = 3; // ❌ TypeError: Assignment to constant variable

// Q17. Output kya hoga?
var x = 10;
var x = 20; // var re-declaration allowed hai
console.log(x); // Output: 20

// Q18. Output kya hoga?
let y = 10;
y = 15; // let re-assignment allowed hai
console.log(y); // Output: 15

// Q19. Error identify karo:
const z = 5;
// z = 10; // ❌ TypeError: Assignment to constant variable.
// const ko reassign nahi kar sakte.


// ============================================================
// 🟡 SECTION 4: Data Types (Q20–27)
// ============================================================

// Q20. JavaScript mein kitne types ke data types hote hain?
// 2 types: Primitive aur Non-Primitive (Reference)

// Q21. Primitive data types ke naam:
// String, Number, Boolean, null, undefined, Symbol, BigInt

// Q22. String kya hoti hai?
// Text data ko quotes mein likha jata hai.
let name = "Ali"; // String example
console.log(typeof name); // "string"

// Q23. Number data type kya hai?
// Integers aur decimals dono number type mein aate hain.
let age = 25;       // integer
let price = 99.5;   // float
console.log(typeof age); // "number"

// Q24. Boolean kya hota hai?
// Sirf 2 values: true ya false
let isLoggedIn = true;
let isAdmin = false;
console.log(typeof isLoggedIn); // "boolean"

// Q25. null aur undefined mein difference:
// null     → developer ne intentionally "koi value nahi" set ki
// undefined → variable declare hua lekin koi value assign nahi ki
let emptyVal = null;
let notAssigned;
console.log(emptyVal);    // null
console.log(notAssigned); // undefined

// Q26. Object kya hota hai?
// Key-value pairs ka collection
let person = {
  name: "Sara",
  age: 22
};
console.log(person.name); // Sara

// Q27. Array kya hota hai?
// Ordered list of values (same ya different types)
let fruits = ["apple", "mango", "banana"];
console.log(fruits[0]); // apple


// ============================================================
// 🟡 SECTION 5: typeof Operator (Q28–31)
// ============================================================

// Q28. typeof operator kya karta hai?
// Kisi value ya variable ka data type return karta hai (string form mein).

// Q29. Output kya hoga?
console.log(typeof "Hello"); // Output: "string"

// Q30. Output kya hoga?
console.log(typeof 123); // Output: "number"

// Q31. Output kya hoga?
console.log(typeof null); // Output: "object"
// (Yeh JS ka ek purana bug hai — null aslaan primitive hai lekin "object" return karta hai)


// ============================================================
// 🟠 SECTION 6: Truthy & Falsy (Q32–36)
// ============================================================

// Q32. Truthy value kya hoti hai?
// Jo value boolean context mein true mani jaye — jaise non-empty strings,
// non-zero numbers, objects, arrays.

// Q33. Falsy values (kam se kam 5):
// false, 0, "" (empty string), null, undefined, NaN

// Q34. Output kya hoga?
if (0) {
  console.log("Yes");
} else {
  console.log("No"); // Output: No  (0 falsy hai)
}

// Q35. Output kya hoga?
if ("Hello") {
  console.log("True"); // Output: True  ("Hello" truthy hai)
}

// Q36. false, 0, "" — truthy hain ya falsy?
// Teeno FALSY hain.


// ============================================================
// 🟠 SECTION 7: Operators (Q37–41)
// ============================================================

// Q37. Arithmetic operators ke naam:
// + (addition), - (subtraction), * (multiplication),
// / (division), % (modulus), ** (exponentiation)

// Q38. Output kya hoga?
let calcA = 5 + 3 * 2; // BODMAS: 3*2=6, phir 5+6=11
console.log(calcA); // Output: 11

// Q39. = aur == mein difference:
// =  → Assignment operator (value assign karta hai)
// == → Comparison operator (value compare karta hai, type ignore karta hai)

// Q40. === ka use kyun hota hai?
// === strict equality check karta hai — value AUR type dono same hone chahiye.
console.log(5 == "5");  // true  (type ignore)
console.log(5 === "5"); // false (type alag hai)

// Q41. Output kya hoga?
console.log(5 == "5"); // Output: true


// ============================================================
// 🔵 SECTION 8: Comparison Operators (Q42–44)
// ============================================================

// Q42. Comparison operators ke naam:
// == , === , != , !== , > , < , >= , <=

// Q43. Output kya hoga?
console.log(10 > 5); // Output: true

// Q44. Output kya hoga?
console.log(10 === "10"); // Output: false (number vs string)


// ============================================================
// 🔵 SECTION 9: Logical Operators (Q45–47)
// ============================================================

// Q45. Logical operators ke naam:
// && (AND), || (OR), ! (NOT)

// Q46. Output kya hoga?
console.log(true && false); // Output: false (dono true hone chahiye AND mein)

// Q47. Output kya hoga?
console.log(true || false); // Output: true (ek bhi true ho OR mein)


// ============================================================
// 🔴 SECTION 10: Increment / Decrement (Q48–49)
// ============================================================

// Q48. Output kya hoga?
let inc1 = 5;
inc1++;             // Post-increment: pehle use karo, phir badha
console.log(inc1);  // Output: 6

// Q49. Output kya hoga?
let inc2 = 5;
console.log(++inc2); // Pre-increment: pehle badha, phir use karo → Output: 6