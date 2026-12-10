const screens = [...document.querySelectorAll('.screen')];
function show(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.next)));
document.querySelectorAll('[data-reaction]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-reaction]').forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
  document.getElementById('reactionStatus').textContent='Выбрано: '+btn.dataset.reaction+'. Отправка станет доступна после подключения сервера.';
}));
document.getElementById('saveAnswer').addEventListener('click',()=>{
  const value=document.getElementById('answers').value.trim();
  if(!value){ alert('Сначала напиши ответ, если хочешь.'); return; }
  alert('Это демонстрационный макет: ответ пока не отправлен. Для отправки нужно подключить защищённый сервер.');
});
// ВАЖНО: это только визуальный макет. Данные Telegram здесь намеренно не считаются доверенными.
// Проверка Telegram initData и разрешённого ID должна выполняться на сервере.
const tg = window.Telegram?.WebApp;
if(tg){ tg.ready(); tg.expand(); }
