document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
if(toggle){
  toggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });
}
