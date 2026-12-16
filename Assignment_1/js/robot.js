// Main Menu Prompt
let choice = prompt(
    "Program - Main Menu\nEnter 1, 2, 3, or Exit:\n1 = Enter a String(word)\n2 = Convert to ROBOT Language\n3 = Print Converted String\nExit = Quit Program",
);
// Variables
let oneFlag = 0;
let twoFlag = 0;
let threeFlag = 0;
let newString;
let convStr;
let arrayString;

// As long as something is given and not left blank from the prompt
if (choice != null) {
    choice = choice.toLowerCase(); // Mainly to convert any form of the word exit to lowercase
}

// Runs if anything other than the word exit is given
while (choice != "exit") {
    // If 1 is given in menu
    if (choice == 1) {
        oneFlag++; //flags
        convStr = prompt("Enter a string to convert to ROBOT language:");
        // If ever choice 2 from another time is still turned on, turn it off
        if (twoFlag) {
            twoFlag = 0;
        }
        // If 2 is given in menu
    } else if (choice == 2) {
        // Runs if choice 1 is already chosen
        if (oneFlag) {
            twoFlag++; //flags
            console.log("String converted");
            arrayString = convStr.split(" "); //splits up the string of words by space
            // Loops to add clank or clink accordingly
            for (let i = 0; i < arrayString.length; i++) {
                if (arrayString[i].length < 5) {
                    arrayString[i] += "-clank"; // adds clank if word has less than 5 letters
                } else {
                    arrayString[i] += "-clink"; // adds clink if word has 5 or more letters
                }
            }
            newString = arrayString.join(" ");
            // Error message as choice 1 is not chosen
        } else {
            console.log("You need to first enter a String");
        }
        // If 3 is given in menu
    } else if (choice == 3) {
        // Runs if choice 2 is already chosen
        if (twoFlag) {
            threeFlag++; //flags
            console.log(newString);
        }
        // Error message as choice 2 is not chosen
        else {
            console.log("You need to first convert your String");
        }
        // If anyhting other than 1, 2, or 3 is given in menu
    } else {
        console.log("Please enter 1, 2, 3, or Exit");
    }
    // Main Menu Prompt
    choice = prompt(
        "Program - Main Menu\nEnter 1, 2, 3, or Exit:\n1 = Enter a String(word)\n2 = Convert to ROBOT Language\n3 = Print Converted String\nExit = Quit Program",
    );
    if (choice != null) {
        choice = choice.toLowerCase(); // Mainly to convert any form of the word exit to lowercase
    }
}
convStr = "";
newString = "";
// Exit Message as program ENDS!!!
console.log("Thanks for using the ROBOT Language Converter!");
