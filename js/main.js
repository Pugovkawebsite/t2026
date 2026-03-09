import "../css/style.css";

'use strict'

document.addEventListener("DOMContentLoaded", () => {
 const gumburger = document.querySelector('.gamburger'),
        menu = document.querySelector('.menu-adaptive'),
        close = document.querySelector('.close'),
        nav = document.querySelector('.menu-adaptive__nav');
      

        gumburger.addEventListener('click', () => {
            menu.classList.toggle('menu-adaptive__active');
        });
        close.addEventListener('click', () => {
            menu.classList.toggle('menu-adaptive__active');
        });
        nav.addEventListener('click', () => {
            menu.classList.toggle('menu-adaptive__active');
        });
        

});