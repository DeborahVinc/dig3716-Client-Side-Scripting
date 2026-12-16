let tinyImage = document.querySelectorAll("img");
let bigImageLocation = document.getElementById("viewer");
let viewerContainer = document.getElementById("viewer");
let mySpan = document.querySelector("span");
let arrayLargerImage = [
    "Gallery Images and Thumbnails/Blue-Bird-CN7_1964.jpg",
    "Gallery Images and Thumbnails/fred-marriott-stanley-steamer-1906.jpg",
    "Gallery Images and Thumbnails/gardner-serpollet-oeuf-de-pacques_1902.jpg",
    "Gallery Images and Thumbnails/Golden_Arrow_1929.jpg",
    "Gallery Images and Thumbnails/Jeantaud_1898.jpg",
    "Gallery Images and Thumbnails/Thrust-SSC-2_1997.jpg",
];
let arrayLargerImageAlt = [
    "Blue Bird CN7 1964",
    "Fred Marriott Stanley Steamer 1906",
    "Gardner Serpollet Oeuf de Pacques 1902",
    "Golden Arrow 1929",
    "Jeantaud 1898",
    "Thrust SSC 2 1997",
];
let grandIndex = 0;

function border(name) {
    name.setAttribute(
        "style",
        "display: block; border: 3px solid black; padding: 0px; margin: 0px; margin-top:16px; width:fit-content",
    );
}

border(mySpan);

for (let img of tinyImage) {
    let index = grandIndex;
    img.setAttribute(
        "style",
        "border: 3px solid black; padding: 5px; margin: 5px",
    );

    img.addEventListener("mouseenter", function (event) {
        img.setAttribute(
            "style",
            "border: 5px solid red; padding: 5px; margin: 5px",
        );
    });

    img.addEventListener("mouseleave", function (event) {
        img.setAttribute(
            "style",
            "border: 3px solid black; padding: 5px; margin: 5px",
        );
    });

    img.addEventListener("click", function (event) {
        viewerContainer.innerHTML = "";
        mySpan.style.display = "none";
        let newImg = document.createElement("img");
        newImg.src = arrayLargerImage[index];
        newImg.alt = arrayLargerImageAlt[index];
        let phrase = document.createElement("span");
        let phraseWords = document.createTextNode(arrayLargerImageAlt[index]);
        phrase.appendChild(phraseWords);
        viewerContainer.appendChild(newImg);
        viewerContainer.appendChild(phrase);
        border(phrase);
    });
    grandIndex++;
}
