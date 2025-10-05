/*//Задание №5.9

num = parseInt(prompt("Введите трёхзначное число"));
if (Math.floor(num / 100) === Math.floor((num % 100) / 10)){
    alert("Есть одинаковые цифры");
}
else{
    if (Math.floor(num / 100) === num % 10)
        alert("Есть одинаковые цифры");
    else{
        if (num % 10 === Math.floor((num % 100) / 10)){
            alert("В числе есть одинаковые цифры");
        }
        else{
            alert("В числе нет одинаковых цифр");     
        }
    }
}*/


/*//Задание №5.11
let x = parseFloat(prompt("Введите x = "));
let y = parseFloat(prompt("Введите y = "));

if (x === 0 && y === 0) {
    alert("Точка находится в начале координат");
} else if (x === 0) {
    alert("Точка находится на оси Y");
} else if (y === 0) {
    alert("Точка находится на оси X");
} else if (x > 0 && y > 0) {
    alert("Точка в I четверти");
} else if (x < 0 && y > 0) {
    alert("Точка во II четверти");
} else if (x < 0 && y < 0) {
    alert("Точка в III четверти");
} else if (x > 0 && y < 0) {
    alert("Точка в IV четверти");
}*/


/*// Задание №5.12
let age = prompt("Введите ваш возраст:");

if (age === null || age === "") {
    alert("Вы не ввели возраст!");
} else {
    
    age = Number(age);
    if (isNaN(age)) {
        alert("Ошибка! Введите число, а не текст.");
    } else if (age < 0 || age > 120) {
        alert("Некорректный возраст! Должен быть от 0 до 120 лет.");
    } else {
        alert("Возраст корректен: " + age + " лет");
    }
}*/


/*// Задание №5.13
let num = parseInt(prompt("Введите целое число"));
let del = "";
for (let i = 1; i < num; i++){
    if (num / i === Math.floor(num / i)){
        del += i.toString() + " ";
    }
}
alert(del);*/


// Задание № 5.14

let a = parseFloat(prompt("Введите a = "));
let oper = prompt("Введите знак: ");
let b = parseFloat(prompt("Введите b = "));
if (oper == "+"){
    alert(`a + b = ${a + b}`)
}
if (oper == "-"){
    alert(`a - b = ${a - b}`)
}
if (oper == "*"){
    alert(`a * b = ${a * b}`)
}
if (oper == "/"){
    alert(`a / b = ${a / b}`)
}
if (oper == "%"){
    alert(`a % b = ${a % b}`)
}
if (oper == "^"){
    alert(`a ^ b = ${a ** b}`)
}
if (oper == ">"){
    alert(`a > b = ${a > b}`)
}
if (oper == "<"){
    alert(`a < b = ${a < b}`)
}
if (oper == "="){
    alert(`a = b = ${a == b}`)
}
if (oper == "<="){
    alert(`a <= b = ${a <= b}`)
}
if (oper == ">="){
    alert(`a >= b = ${a >= b}`)
}