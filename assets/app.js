const root = document.documentElement; const button = document.getElementById('theme');
let saved; try { saved = localStorage.getItem('portfolio-theme'); } catch(e) {}
if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
function current(){return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');}
function sync(){button.textContent=current()==='dark'?'☀':'☾';button.setAttribute('aria-label',current()==='dark'?'Ativar tema claro':'Ativar tema escuro');}
button.addEventListener('click',()=>{root.dataset.theme=current()==='dark'?'light':'dark';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch(e){}sync()});sync();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
