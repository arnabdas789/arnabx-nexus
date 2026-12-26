const root = document.documentElement;
if(localStorage.getItem('nx_theme')==='light') root.classList.add('light');
function toggleTheme(){root.classList.toggle('light');localStorage.setItem('nx_theme',root.classList.contains('light')?'light':'dark');}
