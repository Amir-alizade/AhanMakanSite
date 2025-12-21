const $ = document; //chang name.
// const env = requier('env'); //import env package for .env file.
let login_register_button = $.getElementById('login-register-button'); //select login / register button.
let Logo = $.getElementById('Logo'); //select logo for refresh page.
const slides = document.querySelectorAll('.slide'); //select slider tag.
const products_meno_button_1 = $.getElementById('btn-products-name-1');
const products_meno_button_2 = $.getElementById('btn-products-name-2');
const products_meno_button_3 = $.getElementById('btn-products-name-3');
const products_meno_button_4 = $.getElementById('btn-products-name-4');
const products_meno_button_5 = $.getElementById('btn-products-name-5');
const products_meno_button_6 = $.getElementById('btn-products-name-6');
const products_meno_button_7 = $.getElementById('btn-products-name-7');


//click logo / refresh page.
Logo.addEventListener('click', () => {
  window.location.href = 'index.html'
});


// slider images in list.
// const images = [
//     'images/img-2-body.jpg',
//     'images/img-3-body.jpg',
//     'images/img-4-body.jpg',
//     'images/img-5-body.jpg',
//     'images/img-6-body.jpg',
// ]

// //images number for slides.
// let current = 0;

// //time function for change slider images in 3 secound.
// setInterval(() => {
//     current = (current + 1) % images.length;
//     slider.src = images[current];
// }, 3000);


//click login / register button and go to profile page.
login_register_button.addEventListener('click', () => {
  window.location.href = 'prophile/prophile.html'
});

let current = 0;

function showNextSlide() {
  const currentSlide = slides[current];
  currentSlide.classList.remove('active');
  currentSlide.classList.add('exit');

  current = (current + 1) % slides.length;
  const nextSlide = slides[current];
  nextSlide.classList.add('active');

  // بعد از انیمیشن، کلاس exit رو حذف کن
  setTimeout(() => {
    currentSlide.classList.remove('exit');
  }, 1000);
}

setInterval(showNextSlide, 4000);


// let changbuttonstyle = function () {
//   products_meno_button_1.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_2.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_3.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_4.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_5.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_6.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_7.style.backgroundColor = 'rgba(255, 255, 255, 1)';
//   products_meno_button_1.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_2.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_3.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_4.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_5.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_6.style.color = 'rgba(0, 0, 0, 1)';
//   products_meno_button_7.style.color = 'rgba(0, 0, 0, 1)';
// }

// products_meno_button_1.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_1.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_1.style.color = '#fff';
//   products_meno_button_1.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_2.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_2.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_2.style.color = '#fff';
//   products_meno_button_2.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_3.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_3.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_3.style.color = '#fff';
//   products_meno_button_3.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_4.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_4.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_4.style.color = '#fff';
//   products_meno_button_4.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_5.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_5.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_5.style.color = '#fff';
//   products_meno_button_5.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_6.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_6.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_6.style.color = '#fff';
//   products_meno_button_6.style.borderTop = 'rgb(0, 68, 255)';
// })

// products_meno_button_7.addEventListener('click', () => {
//   changbuttonstyle();
//   products_meno_button_7.style.backgroundColor = 'rgb(0, 68, 255)';
//   products_meno_button_7.style.color = '#fff';
//   products_meno_button_7.style.borderTop = 'rgb(0, 68, 255)';
// })

const buttons = document.querySelectorAll('.btn-products-name');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // حذف کلاس active از همه دکمه‌ها
    buttons.forEach(btn => btn.classList.remove('active'));

    // اضافه کردن کلاس active به دکمه کلیک‌شده
    button.classList.add('active');
  });
});

