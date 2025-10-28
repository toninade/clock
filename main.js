let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let secande = document.getElementById("secande");

function time() {
  let date = new Date();

  let hh = date.getHours();
  let mm = date.getMinutes();
  let ss = date.getSeconds();

  let hr = 6 * hh + mm;
  let mr = 6 * mm;
  let sr = 6 * ss;
  console.log(hh + mm);
  hour.style.transform = `rotate(${hr}deg)`;
  minute.style.transform = `rotate(${mr}deg)`;
  secande.style.transform = `rotate(${sr}deg)`;
}

setInterval(time, 1000);
