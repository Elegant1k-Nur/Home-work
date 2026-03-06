let arr = [];

while (true) {

    let input = prompt("Введите команду");

    if (input === "stop") {
        break;
    }

    let parts = input.split(",");
    let command = parts[0].trim();
    let value = parts[1].trim();

    if (command === "add") {
        arr.push(value);
        console.log("Добавили:", value);
    }

    if (command === "del") {
        let index = arr.indexOf(value);

        if (index !== -1) {
            arr.splice(index, 1);
            console.log("Удалили:", value);
        } else {
            console.log("Элемент не найден");
        }
    }

    console.log("Текущий массив:", arr);
}

console.log("Финальный массив:", arr);