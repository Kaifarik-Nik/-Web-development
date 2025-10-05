let a = Math.floor(Math.random() * 100);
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