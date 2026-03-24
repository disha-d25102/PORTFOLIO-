const text = ["Developer", "Web Designer", "Frontend Creator"];
let index = 0;
let charIndex = 0;
const speed = 100;

function typeEffect() {
    if (charIndex < text[index].length) {
        document.getElementById("typing").textContent += text[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, speed);
    } else {
        setTimeout(eraseEffect, 1000);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        document.getElementById("typing").textContent = text[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, speed);
    } else {
        index = (index + 1) % text.length;
        setTimeout(typeEffect, 500);
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);