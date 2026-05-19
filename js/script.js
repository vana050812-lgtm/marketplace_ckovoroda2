const form=document.getElementById('orderForm');
const message=document.getElementById('formMessage');
const orderButton=document.getElementById('orderButton');

orderButton.addEventListener('click',()=>{
  const input=form.querySelector('input');
  input.focus();
  input.placeholder='Введите телефон';
});

form.addEventListener('submit',(event)=>{
  event.preventDefault();
  message.textContent='Заявка создана для учебного проекта';
});
