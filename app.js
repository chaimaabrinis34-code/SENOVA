function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));const page=document.getElementById(id);if(page)page.classList.add('active');window.scrollTo({top:0,behavior:'smooth'});}
let toastTimer;function demo(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),4200);}
function toggleLang(){demo('النسخة الفرنسية والإنجليزية قيد الإعداد؛ الواجهة الحالية بالعربية.');}
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
