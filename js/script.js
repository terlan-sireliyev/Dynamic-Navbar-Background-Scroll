// =============================================
// 🚀 Проект: Scroll-Margin-Navbar
// Автор: Terlan Şireliyev
// Описание:
// Этот проект демонстрирует современную навигацию с фиксированным navbar,
// плавной прокруткой между секциями и динамическим изменением цвета navbar
// в зависимости от текущей видимой секции. Всё реализовано на чистом
// JavaScript + CSS, без использования сторонних библиотек.
//
// Особенности:
// - Плавная прокрутка к секциям через scrollIntoView()
// - Фиксированный navbar с изменяющимся фоном
// - Динамическое изменение класса navbar при scroll и click
// - Простая и чистая логика
// =============================================

// Элемент navbar
const navbar = document.querySelector("nav");

// Получаем все секции
const sections = document.querySelectorAll(".pageAll");

// Получаем все ссылки navbar
const navLinks = document.querySelectorAll("nav ul li a");

// Функция для плавного скролла к элементу
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return;

  element.scrollIntoView({
    behavior: "smooth", // плавная прокрутка
    block: "start",     // элемент выравнивается по верхней части окна
  });
}

/// Функция: при скролле меняет класс navbar в зависимости от видимой секции
function updateNavbarOnScroll() {
  // Проходим по всем секциям страницы
  sections.forEach((section) => {
    // Получаем информацию о позиции секции относительно видимой области окна
    const rect = section.getBoundingClientRect();

    // Проверяем: верх секции виден на экране (с учётом 50px) 
    // и нижняя часть секции ещё ниже этой границы
    if (rect.top <= 50 && rect.bottom > 50) {
      // Берем первый класс секции (например: "pageOne", "pagetwo")
      const firstClass = section.className.split(" ")[0];

      // Сбрасываем предыдущий класс navbar, оставляем только основной "nav"
      navbar.className = "nav";

      // Добавляем новый класс к navbar, чтобы изменить стиль (фон и т.д.)
      navbar.classList.add(firstClass);
    }
  });
}

// Добавляем обработчик scroll
window.addEventListener("scroll", updateNavbarOnScroll);

// Добавляем обработчики клика для ссылок navbar
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("href").replace("#", "");
    scrollToElement(targetId);

    // При клике сразу меняем класс navbar
    const element = document.getElementById(targetId);
    if (element) {
      const firstClass = element.className.split(" ")[0];
      navbar.className = "nav";
      navbar.classList.add(firstClass);
    }
  });
});
