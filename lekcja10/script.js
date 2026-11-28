"use strict";

let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let opis = document.getElementById("description");
let toggleBtn = document.getElementById("toggle-btn");

let postacie = ["hero", "Mirek", "detektyw"];
let aktualnaPostac = 0;
let avatary = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShoIXTgYPc38N05fkzZrzAFaAg0laK6IDPqpK43LLMpQ&s=10",
    "https://i1.sndcdn.com/artworks-yIkG8qkhgy0Qsun1-lvCNVw-t500x500.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMpQ0XnRr8H0_MSHCwQw1eXUVpXPDcljTTN_vCRqbL3A&s=10"
];

let opisy = [
    "Tryb: Hero",
    "Tryb złoczyńcy",
    "Może podglądać"
];
toggleBtn.addEventListener("click", function () {

    aktualnaPostac++;

    if (aktualnaPostac >= postacie.length) {
        aktualnaPostac = 0;
    }

    name.textContent = postacie[aktualnaPostac];
    opis.textContent = opisy[aktualnaPostac];
    avatar.src = avatary[aktualnaPostac];

    document.body.className = postacie[aktualnaPostac];
});