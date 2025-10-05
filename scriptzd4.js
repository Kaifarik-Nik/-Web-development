const variants = ["камень","ножницы","бумага"];
let game = prompt("Сыграем?");
while (game == "да"){
    let VibUs = prompt("Выберете: камень, бумага или ножницы");
    let VibPC = variants[Math.floor(Math.random()*3)];
    alert(`Выбор компьютера: ${VibPC}`);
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