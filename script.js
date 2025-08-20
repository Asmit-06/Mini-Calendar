const now = new Date();
const year = now.getFullYear();
const monthName = now.toLocaleString('default', { month: 'long' });
const day = now.getDate(); 
const dayName = now.toLocaleString('default', { weekday: 'long' });


const header = document.querySelector('.header');
header.innerHTML = `  <h1 class="month">${monthName}</h1>`

const date = document.querySelector('.date');
date.innerHTML =` <h3 class="day">${dayName}</h3>
         <h1 class="number">${day}</h1>
         <h3 class="year">${year}</h3>`
