// Variables to connect to the html div sections
let formDivCont = document.getElementById("formdiv");
let buttonDivCont = document.getElementById("buttondiv");
let resultDivCont = document.getElementById("result");
let flag;
////////////////////////////////////////////////////////////////////
// Form div section
let form = document.createElement("form");

//// Field 1
let fieldset1 = document.createElement("fieldset");
////// Legend 1
let legend1 = document.createElement("legend");
legend1.textContent = "Personal Information";
////// Question 1
let labelQuestion1 = document.createElement("label");
labelQuestion1.textContent = "First Name: ";
let inputQuestion1 = document.createElement("input");
inputQuestion1.type = "text";
inputQuestion1.name = "firstNameAns";
inputQuestion1.placeholder = "Enter your first name . . .";
////// Question 2
let labelQuestion2 = document.createElement("label");
labelQuestion2.textContent = "Last Name: ";
let inputQuestion2 = document.createElement("input");
inputQuestion2.type = "text";
inputQuestion2.name = "lastNameAns";
inputQuestion2.placeholder = "Enter your last name . . .";
////// Question 3
let labelQuestion3 = document.createElement("label");
labelQuestion3.textContent = "Phone Number: ";
let inputQuestion3 = document.createElement("input");
inputQuestion3.type = "tel";
inputQuestion3.name = "phoneNumberAns";
inputQuestion3.placeholder = "Enter your phone number . . .";
////// Question 4
let labelQuestion4 = document.createElement("label");
labelQuestion4.textContent = "Email Address: ";
let inputQuestion4 = document.createElement("input");
inputQuestion4.type = "email";
inputQuestion4.name = "emailAddressAns";
inputQuestion4.placeholder = "Enter your email address . . .";
////// Question 5
let labelQuestion5 = document.createElement("label");
labelQuestion5.textContent = "Website URL: ";
let inputQuestion5 = document.createElement("input");
inputQuestion5.type = "url";
inputQuestion5.name = "websiteURLAns";
inputQuestion5.placeholder = "Enter your website's URL . . . ";

//// Field 2
let fieldset2 = document.createElement("fieldset");
////// Legend 2
let legend2 = document.createElement("legend");
legend2.textContent = "Survey Questions";
////// Question 6
let labelQuestion6 = document.createElement("label");
labelQuestion6.textContent =
    "Year in which the declaration of independence was signed: ";
let inputQuestion6 = document.createElement("input");
inputQuestion6.type = "number";
inputQuestion6.name = "independenceYearAns";
inputQuestion6.placeholder = "Enter the year . . . ";
////// Question 7
let labelQuestion7 = document.createElement("label");
labelQuestion7.textContent = "What year is 39 years from today minus 7 years: ";
let inputQuestion7 = document.createElement("input");
inputQuestion7.type = "number";
inputQuestion7.name = "mathQuestionAns";
inputQuestion7.placeholder = "Enter the number . . . ";

// Button div section
let button = document.createElement("button");
button.textContent = "Submit";
button.type = "submit";

// Appending the Created Element
//// Form Section

////// First Field
form.appendChild(fieldset1);
fieldset1.appendChild(legend1);
//
fieldset1.appendChild(labelQuestion1);
labelQuestion1.appendChild(inputQuestion1);
fieldset1.appendChild(labelQuestion2);
labelQuestion2.appendChild(inputQuestion2);
fieldset1.appendChild(labelQuestion3);
labelQuestion3.appendChild(inputQuestion3);
fieldset1.appendChild(labelQuestion4);
labelQuestion4.appendChild(inputQuestion4);
fieldset1.appendChild(labelQuestion5);
labelQuestion5.appendChild(inputQuestion5);
////// Second Field
form.appendChild(fieldset2);
fieldset2.appendChild(legend2);
//
fieldset2.appendChild(labelQuestion6);
labelQuestion6.appendChild(inputQuestion6);
fieldset2.appendChild(labelQuestion7);
labelQuestion7.appendChild(inputQuestion7);
//
formDivCont.appendChild(form);

//// Button Section
buttonDivCont.appendChild(button);
////////////////////////////////////////////////////////////////////
// Functions
function inFocusHintMessage(dataName) {
    if (dataName == "firstNameAns") {
        return document.createTextNode(
            "Capital first letter, letters only (Ex. Shane)",
        );
    } else if (dataName == "lastNameAns") {
        return document.createTextNode(
            "Capital first letter, letters or spaces or apostrophes (Ex. O’Neil)",
        );
    } else if (dataName == "phoneNumberAns") {
        return document.createTextNode(
            "Must be numbers, follow pattern XXX XXX-XXXX (Ex. 407 555-1212)",
        );
    } else if (dataName == "emailAddressAns") {
        return document.createTextNode(
            "Follows the pattern blah@blah.com or blah@blah.edu (Ex. shaun@ucf.edu)",
        );
    } else if (dataName == "websiteURLAns") {
        return document.createTextNode(
            "Start with https://, contains a tilde (~), a trailing slash “/” (Ex. https://students.gaim.ucf.edu/~ho091493/)",
        );
    } else if (dataName == "independenceYearAns") {
        return document.createTextNode(
            "Only numbers allowed, pattern XXXX (Ex. 2026)",
        );
    } else if (dataName == "mathQuestionAns") {
        return document.createTextNode("Only numbers allowed (Ex. 5)");
    }
}
function errormessage(dataName) {
    if (dataName == "firstNameAns") {
        return document.createTextNode(
            "Invalid: Must start with a capital letter and have letters only",
        );
    } else if (dataName == "lastNameAns") {
        return document.createTextNode(
            "Invalid: Must start with a capital letter and have only letters, spaces or apostrophes",
        );
    } else if (dataName == "phoneNumberAns") {
        return document.createTextNode(
            "Invalid: Must be numbers and follow XXX XXX-XXXX pattern",
        );
    } else if (dataName == "emailAddressAns") {
        return document.createTextNode(
            "Invalid: Must follow blah@blah.com or blah@blah.edu pattern",
        );
    } else if (dataName == "websiteURLAns") {
        return document.createTextNode(
            "Invalid: Must start with https://, have a tilde (~), a trailing slash “/”",
        );
    } else if (dataName == "independenceYearAns") {
        return document.createTextNode("Invalid: Wrong year");
    } else if (dataName == "mathQuestionAns") {
        return document.createTextNode("Invalid: Wrong Answer");
    }
}
function validateData(dataName) {
    let flag = 0;
    if (dataName.name == "firstNameAns") {
        if (
            dataName.value.trim() != "" &&
            /^[A-Z][a-zA-Z]*$/.test(dataName.value)
        ) {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "lastNameAns") {
        if (
            dataName.value.trim() != "" &&
            /^[A-Z][a-zA-Z ']*$/.test(dataName.value)
        ) {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "phoneNumberAns") {
        if (
            dataName.value.trim() != "" &&
            /^\d{3} \d{3}-\d{4}$/.test(dataName.value)
        ) {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "emailAddressAns") {
        if (
            dataName.value.trim() != "" &&
            /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.(com|edu)$/.test(dataName.value)
        ) {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "websiteURLAns") {
        if (
            dataName.value.trim() != "" &&
            /^https:\/\/[^\s~]+~[^\s\/]+\/$/.test(dataName.value)
        ) {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "independenceYearAns") {
        if (dataName.value.trim() != "" && dataName.value == "1776") {
            flag = 0;
        } else {
            flag = -1;
        }
    } else if (dataName.name == "mathQuestionAns") {
        if (dataName.value.trim() != "" && dataName.value == "2058") {
            flag = 0;
        } else {
            flag = -1;
        }
    }
    return flag;
}
function displayInfo(inputs) {
    let displayDiv = document.createElement("div");
    for (let i = 0; i < inputs.length; i++) {
        let display = document.createElement("span");
        let displayText = document.createTextNode(
            inputs[i].parentElement.firstChild.textContent + inputs[i].value,
        );
        display.appendChild(displayText);
        displayDiv.appendChild(display);
    }
    return displayDiv;
}
///////////////////////////////////////////////////////////////////
// MAIN CODE
let inputBoxes = document.querySelectorAll("input");
//// Gives message for input boxese
for (let data of inputBoxes) {
    let hintMessageText = null;
    data.addEventListener("focus", function () {
        if (hintMessageText) {
            hintMessageText.remove();
        }
        hintMessageText = document.createElement("span");
        let inFocusText = inFocusHintMessage(data.name);
        hintMessageText.appendChild(inFocusText);
        data.parentElement.appendChild(hintMessageText);
        hintMessageText.style.color = "rgb(153, 199, 214)";
    });
    data.addEventListener("blur", function () {
        if (hintMessageText) {
            hintMessageText.remove();
        }
        if (validateData(data) === -1) {
            hintMessageText = document.createElement("span");
            let errorMessageBlurText = errormessage(data.name);
            hintMessageText.appendChild(errorMessageBlurText);
            hintMessageText.className = "errorMessageColour";
            data.parentElement.appendChild(hintMessageText);
            hintMessageText.style.color = "rgb(255, 0, 98)";
        } else {
            hintMessageText = document.createElement("span");
            let approvedMessageBlurText = document.createTextNode("Looks good!");
            hintMessageText.appendChild(approvedMessageBlurText);
            data.parentElement.appendChild(hintMessageText);
            hintMessageText.style.color = "rgb(56, 247, 247)";
        }
    });
}

// Gives message and image for after clicking submit button with info as needed
button.addEventListener("click", function (event) {
    event.preventDefault();
    resultDivCont.innerHTML = "";
    let check;
    let divImageAndText = document.createElement("div");
    for (let data of inputBoxes) {
        check = validateData(data);
        if (check === -1) {
            let submitErrorMessage = document.createElement("span");
            let submitErrorMessageText = document.createTextNode(
                "Please fix the errors and try again.",
            );
            let submitErrorMessageImage = document.createElement("img");
            submitErrorMessageImage.src = "img/fail.png";
            submitErrorMessageImage.alt = "Error Image";
            divImageAndText.appendChild(submitErrorMessage);
            submitErrorMessage.appendChild(submitErrorMessageText);
            divImageAndText.appendChild(submitErrorMessageImage);
            resultDivCont.appendChild(divImageAndText);
            return;
        }
    }
    let submitCorrectMessage = document.createElement("span");
    let submitCorrectMessageText = document.createTextNode(
        "Thank you for Submitting!",
    );
    let submitCorrectMessageImage = document.createElement("img");
    submitCorrectMessageImage.src = "img/successful.png";
    submitCorrectMessageImage.alt = "Correct Image";
    divImageAndText.appendChild(submitCorrectMessage);
    submitCorrectMessage.appendChild(submitCorrectMessageText);
    divImageAndText.appendChild(submitCorrectMessageImage);
    resultDivCont.appendChild(divImageAndText);
    resultDivCont.appendChild(displayInfo(inputBoxes));
    return;
});
