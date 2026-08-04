const languageButton = document.querySelector('.language');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

function setLanguage(language) {
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-pt][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageButton.textContent = language === 'pt' ? 'EN' : 'PT';
  localStorage.setItem('eip-language', language);
}

languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang.startsWith('pt') ? 'en' : 'pt');
});

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage(localStorage.getItem('eip-language') || 'pt');
