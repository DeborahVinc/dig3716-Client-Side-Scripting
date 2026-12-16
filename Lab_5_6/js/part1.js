let userGameChoice = prompt(
    "Choose an option:\nA. 3 Question Quiz\nB. Guess the Number\nC. Number of vowels and/or consonants",
);
userGameChoice = userGameChoice.toUpperCase();
switch (userGameChoice) {
    case "A":
        alert("Your picked A - 3 Questions Quiz");
        alert("Made by Deborah Vincent");
        let gameOneQuestionOneChoice = prompt(
            "What is the name of the United States National Anthem?\nA. Oh, Say Can You See\nB. God Bless the U.S.A.\nC. The Star-Spangled Banner",
        );
        let gameOneQuestionTwoChoice = prompt(
            "What is the one thing that doesn't belong in my Sprinkle cake batter before putting in the oven?\nA. Sprinkle\nB. Icing\n c. Sweet Syrup",
        );
        let gameOneQuestionThreeChoice = prompt(
            "What is the offical state animal of florida?\nA. Flordia Black Bear\nB. Flordia Panther\nC.Amercian Alligator",
        );
        gameOneQuestionOneChoice = gameOneQuestionOneChoice.toUpperCase();
        gameOneQuestionTwoChoice = gameOneQuestionTwoChoice.toUpperCase();
        gameOneQuestionThreeChoice = gameOneQuestionThreeChoice.toUpperCase();
        let points = 0;

        if (gameOneQuestionOneChoice == "C") {
            points++;
        }
        if (gameOneQuestionTwoChoice == "B") {
            points++;
        }
        if (gameOneQuestionThreeChoice == "B") {
            points++;
        }

        if (points == 0) {
            alert("Your got 0 points:(");
            alert("What happened? ");
            break;
        }
        if (points == 1) {
            alert("Your got 1 points. ");
            alert("Better luck next time ");
            break;
        }
        if (points == 2) {
            alert("Your got 2 points. ");
            alert("Your so close! ");
            break;
        }
        if (points == 3) {
            alert("Your got all 3 points!");
            alert("Way to go!!!");
            break;
        }
    case "B":
        alert("Your picked B - Guess the Number");
        alert("Made by Deborah Vincent");
        alert(
            "You will need to pick a number from 1 to 20.\nIf you want to exit the game write: QUIT\n",
        );
        let yourNumber = prompt("Pick a number from 1 to 20: ");
        let secretNumber = Math.floor(Math.random() * 20) + 1;
        while (yourNumber != "QUIT") {
            if (yourNumber < secretNumber) {
                alert("Your number is too low.");
            }
            if (yourNumber > secretNumber) {
                alert("Your number is too high.");
            }
            if (yourNumber == secretNumber) {
                alert("You got it! Your number was indeed " + secretNumber + "!");
                break;
            }
            yourNumber = prompt("Try again!\nPick a number from 1 to 20: ");
        }
        break;
    case "C":
        alert("Your picked C - Number of vowels and/or consonants");
        alert("Made by Deborah Vincent");
        let origWord = prompt("Enter one word: ");
        let word = origWord.toLowerCase();
        let splitWord = word.split("");
        let vowels = 0;
        let consonants = 0;
        for (let i = 0; i < splitWord.length; i++) {
            switch (splitWord[i]) {
                case "a":
                    vowels++;
                    break;
                case "e":
                    vowels++;
                    break;
                case "i":
                    vowels++;
                    break;
                case "o":
                    vowels++;
                    break;
                case "u":
                    vowels++;
                    break;
                case "y":
                    if (i == 0) {
                        vowels++;
                    } else {
                        consonants++;
                    }
                    break;
                default:
                    consonants++;
                    break;
            }
        }
        alert(
            'Your word "' +
            origWord +
            '" has:\n' +
            vowels +
            " vowels\n" +
            consonants +
            " consonants",
        );
        break;
    default:
        alert("You did not chose A B or C\nYou are out of the game :(");
}
