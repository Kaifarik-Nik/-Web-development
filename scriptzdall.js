// Задание №1
/*alert("Введите два числа: ");
let a = parseInt(prompt("a =" ));
let b = parseInt(prompt("b = "));
alert(`${a + b}, ${a - b},${a * b}, ${a / b}, ${a % b}`);
*/

// Задание №2
/*let a = Math.floor(Math.random() * 100);
let b = parseInt(prompt("Введите целое число от 1 до 100 = "));
while (a != b)
{
    if (b > a)
    {
        alert("Слишком много!");
    }
    else
    {
        alert("Слишком мало!");
    }
    b = parseInt(prompt("Введите целое число от 1 до 100 = "));
}
alert("Вы угадали заданное число!");
*/

// Задание №3
/*let vibor = parseInt(prompt("КАКОЙ ФУТБОЛЬНЫЙ КЛУБ ВЫИГРАЛ ЛИГУ ЧЕМПИОНОВ 2023?\n1. Манчестер Сити\n2. Челси\n3. Реал Мадрид"));
let result = 0;
if (vibor === 1){
    result += 1;
    alert("Правильно! Манчестер Сити");
}
vibor = parseInt(prompt("КТО ЛУЧШИЙ БОМБАРДИР В ИСТОРИИ ЧЕМПИОНАТОВ МИРА?\n1. Криштиану Роналду\n2. Мирослав Клозе\n3. Пеле"));
if (vibor === 2){
    result += 1;
    alert("Правильно! Мирослав Клозе - 16 голов");
}
vibor = parseInt(prompt("КАКАЯ СТРАНА ВЫИГРАЛА ЧЕМПИОНАТ МИРА 2022 В КАТАРЕ?\n1. Аргентина\n2. Франция\n3. Бразилия"));
if (vibor === 1){
    result += 1;
    alert("Правильно! Аргентина");
}
vibor = parseInt(prompt("КОГО СЧИТАЮТ ЛУЧШИМ ФУТБОЛИСТОМ ВСЕХ ВРЕМЁН?\n1. Лионель Месси\n2. Диего Марадона\n3. Пеле"));
if (vibor === 1){
    result += 1;
    alert("Правильно! Лионель Месси");
}
vibor = parseInt(prompt("КАКОЙ КЛУБ ИМЕЕТ НАИБОЛЬШЕЕ КОЛИЧЕСТВО ПОБЕД В ЛИГЕ ЧЕМПИОНОВ?\n1. Барселона\n2. Реал Мадрид\n3. Бавария"));
if (vibor === 2){
    result += 1;
    alert("Правильно! Реал Мадрид");
}
document.write(`<h2>Результат викторины: ${result} из 5<h2>`);
*/

// Задание №4
/*const variants = ["камень","ножницы","бумага"];
var game = prompt("Сыграем?");
while (game == "да"){
    var VibUs = prompt();
    var VibPC = variants[Math.floor(Math.random()*3)];
    alert(VibPC);
    if (VibUs == VibPC){
        alert("Ничья");
    }
    else{
        if (VibUs =="камень"){
            if (VibPC == "ножницы"){
                alert("Вы победили!");
            }
            else{
                alert("Вы проиграли!");
            }
        }
        if (VibUs =="бумага"){
            if (VibPC == "камень"){
                alert("Вы победили!");
            }
            else{
                alert("Вы проиграли!");
            }
        }
        if (VibUs =="ножницы"){
            if (VibPC == "бумага"){
                alert("Вы победили!");
            }
            else{
                alert("Вы проиграли!");
            }
        }
    }
    game = prompt("Сыграем ещё раз?");
}
*/

// Задание №3 v2
/*let questions = ["СТАВКИ НА СПОРТ?\n 1.1xbet\n 2.olimpbet\n 3.winline", "БОЛЬШИЕ ВЫИГРЫШИ?\n1.Pari\n 2.1xbet\n 3.melbet", 
    "БЫСТРЫЕ ВЫПЛАТЫ?\n 1.1xbet\n 2.betboom\n 3.fonbet", "НАДЁЖНЫЙ БУКМЕКЕР?\n 1.лига ставок\n 2.leon\n 3.1xbet", 
    "ВЫБОР?\n 1.winline\n 2.1xbet\n 3.olimpbet"];
let answers = [1,2,1,3,2];
var result = 0;
for (let i = 0; i < questions.length;i++){
    var vibor = parseInt(prompt(`${questions[i]}`));
    if (vibor === answers[i]){
        result++;
    }
    alert("1XBET!");
}
document.write(`Результат: ${result}`);
*/

//Задание №5.9

/*num = parseInt(prompt("Введите трёхзначное число"));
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
}
*/

//Задание №5.11
/*let x = parseFloat(prompt("Введите x = "));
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
}
*/

// Задание №5.12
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
}


// Задание №5.13
/*let num = parseInt(prompt("Введите целое число"));
let del = "";
for (let i = 1; i < num; i++){
    if (num / i === Math.floor(num / i)){
        del += i.toString() + " ";
    }
}
alert(del);
*/

// Задание № 5.14

/*let a = parseFloat(prompt("Введите a = "));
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
}*/