// Мобильное меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
  // Переключение меню
  nav.classList.toggle('nav-active');

  // Анимация бургер-кнопки
  burger.classList.toggle('toggle');

  // Анимация ссылок
  navLinks.forEach((link, index) => {
    if (link.style.animation) {
      link.style.animation = '';
    } else {
      link.style.animation = `navLinkFade 0.5s ease forwards ${
        index / 7 + 0.3
      }s`;
    }
  });
});

const title = document.getElementById('header-title');

// функция для генерации случайного цвета в RGB
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

// функция, которая меняет цвет
function changeColor() {
  title.style.color = getRandomColor();
}

// менять цвет каждую секунду
setInterval(changeColor, 5000);

