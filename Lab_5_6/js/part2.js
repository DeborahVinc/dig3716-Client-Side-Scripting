document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("startButton");
    let optionTwoChoicesArr = ["Car", "Pen", "Shoes", "Shirt"];
    let currentPlace = 0;
    button.addEventListener("click", function () {
        alert(
            "Please give your: \nName\nFavourite Colour\n A Number From 1 to 3. \nIf any incorrect or invalid answer is put, the game will end.",
        );
        let name = prompt("Name: ");
        if (name == "" || name == null) {
            alert("You did not enter a name. Your are out of the game. Try again. ");
            return;
        }
        let colour = prompt("Favourite Colour: ");
        if (colour == "" || colour == null) {
            alert(
                "You did not enter a colour. Your are out of the game. Try again. ",
            );
            return;
        }
        let number = prompt("Pick a number from 1 to 3: ");
        // Your new name is Deborah Blue
        // You got a Blue Car
        // Your colour reversed is Eulb
        if (number == 1) {
            alert(name + " " + "your new name is: " + name + " " + colour + ".");
        } else if (number == 2) {
            if (currentPlace >= optionTwoChoicesArr.length) {
                currentPlace = 0;
            }
            alert(
                name +
                " " +
                "you got a: " +
                colour +
                " " +
                optionTwoChoicesArr[currentPlace] +
                ".",
            );
            currentPlace++;
        } else if (number == 3) {
            let splitColourR = colour.split("");
            let splitColour = splitColourR.map((splitColourR) =>
                splitColourR.toLocaleLowerCase(),
            );
            let colourLen = colour.length;
            let newColourArr = new Array(colourLen);
            for (let i = 0; i < colourLen; i++) {
                newColourArr[i] = splitColour[colourLen - (i + 1)];
            }
            let newColour = newColourArr.join("");
            alert(
                name +
                " " +
                "your colour was " +
                colour +
                ". \nYour new password, which is the reversed of that colour is: " +
                newColour +
                ".",
            );
        } else {
            alert(
                "You did not enter a valid number. Your are out of the game. Try again. ",
            );
        }
    });
});
