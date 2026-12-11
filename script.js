const toggle = document.getElementById('languageToggle');
let lang = 'en';
toggle.addEventListener('click', () => {
  lang = lang === 'en' ? 'bn' : 'en';
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  document.querySelectorAll('[data-en][data-bn]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  toggle.textContent = lang === 'en' ? 'বাংলা' : 'English';
});
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
