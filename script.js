const burger = document.querySelector('.burger');
const menu = document.querySelector('.nav-menu');
const overlay = document.querySelector('.overlay');
burger.addEventListener('click', function() {
    burger.classList.toggle('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
    burger.setAttribute('aria-expanded', menu.classList.contains('active'));
});
overlay.addEventListener('click', function() {
    burger.classList.remove('active');
    menu.classList.remove('active');
    overlay.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
});
