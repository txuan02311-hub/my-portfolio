console.log("======== Buoi 3 ========")

// Toán tử số học
const a = 6;
const b = 8;

console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);

// +=, -=, *=, /=
let c = 10;
c += 5; // c = c + 5
console.log("c += 5:", c);

// Toán tử so sánh
const number1 = 10
const number2 = 20

console.log(number1 == number2); // bằng
console.log(number1 != number2); // khác
console.log(number1 > number2); // lớn hơn
console.log(number1 < number2); // nhỏ hơn
console.log(number1 >= number2); // lớn hơn hoặc bằng
console.log(number1 <= number2); // nhỏ hơn hoặc bằng

const str = "10";
const num = 10;
console.log(str == num); // So sánh giá trị, bỏ qua kiểu dữ liệu
console.log(str === num); // So sánh cả giá trị và kiểu dữ liệu
console.log(str != num);
console.log(str !== num);

const quanInClass = true;
const giangInClass = false;
console.log("lsStart:", lsStart);

const ducInClass = false;
const lsStart2 = quanInClass || ducInClass || giangInClass;
console.log("lsStart2", lsStart2);

const account = "admin";

if (account === "admin") {
    console.log("Welcome admin!");
}

const temp = 30;
if (temp > 25) {
    console.log("Trời nóng!");
} else {
    console.log("Trời mát!");
}

// Đa nhánh
const score = 85;
if (score >= 90) {
    console.log("Grade A");
} else if (score >= 80) {
    console.log("Grade B")
} else if (score >= 70) {
    console.log("Grade C")
} else {
    console.log("Grade F")
}

const number = 4;
if (number & 2 === 0) {
    console.log(number, "là số chẵn");
} else {
    console.log(number, "là số lẻ");
}

// Vòng lặp
for (let index = 1; index <= 50; index++) {
    console.log("Lần lặp thứ:", index);
}

let index = 1;
while (index <= 50) {
    console.log("Lần lặp while thứ", index);
    index++
}

let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 3);
