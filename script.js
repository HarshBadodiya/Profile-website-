// Typewriter Effect

const text = [
    "Gamer",
    "student",
    "JEE-aspirant",
    "editor",
    "designer",   
]

let speed = 100;
const textElement = document.querySelector(".typewriter-text");

let textIndex = 0;
let charIndex = 0;

function typewriter() {
    if (charIndex < text[textIndex].length) {
        textElement.innerHTML += text[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typewriter, speed);
    } else {
        setTimeout(eraseText, 1000); // Wait for 2 seconds before erasing
        }
}


function eraseText() {
    if(textElement.innerHTML.length > 0) {
        textElement.innerHTML = textElement.innerHTML.slice(0, -1);
        setTimeout(eraseText, 50);
    } 
    else {
        textIndex = (textIndex + 1) % text.length; 
        charIndex = 0;
        setTimeout(typewriter, 500);    
    }
}


window.onload = typewriter;

// End of Typewriter Effect

// Navigation Menu Toggle

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = function()  {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove("active");
                document.querySelector('header nav a[href*=' + id + ']').classList.add("active");
            })
            
        }
    })
}