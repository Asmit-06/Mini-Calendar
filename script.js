const now = new Date();
const year = now.getFullYear();
let monthName = now.toLocaleString('default', { month: 'long' });
monthName = monthName.toUpperCase();
const day = now.getDate(); 
const dayName = now.toLocaleString('default', { weekday: 'long' });


const header = document.querySelector('.header');
header.innerHTML = `  <h1 class="month">${monthName}</h1>`

const date = document.querySelector('.date');
date.innerHTML =` <h3 class="day">${dayName}</h3>
         <h1 class="number">${day}</h1>
         <h3 class="year">${year}</h3>`


function time(){
    const now = new Date();
    let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  hours = hours % 12 || 12;

  document.querySelector('.timer').innerHTML =`${hours}:${minutes}:${seconds}`

 setInterval(time,1000);
}
time();