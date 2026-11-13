body {
  background-color: #1e1e2e;
  color: #e0e0e0;
  font-family: "Nunito Sans", sans-serif;
  line-height: 1.5;
}

.highlight {
  font-weight: bold;
}

* {
  box-sizing: border-box;
}

section {
  padding: 50px;
  margin-bottom: 12px;
}

main {
 max-width: 720px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 720px;
 gap: 1.5rem;
}

#foto {
  width: 170px;
  border-radius: 25%;
  border: 3px solid #FFCCD5;
}

.icon { font-size: 1.4rem; width: 44px; height: 44px; display: grid; place-items: center; background: var(--bg); border-radius: 10px; flex-shrink: 0; }

.footer { background: var(--primary); color: #fff; padding: 60px 0 24px; }
.footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
.footer h2 { font-size: 1.8rem; }
.footer p { color: #c9d6ea; }
.credits { text-align: center; margin-top: 40px; font-size: .85rem; color: #9fb3d1 !important; }

@media (max-width: 860px) {
  .hero-inner, .grid-3 { grid-template-columns: 1fr; }
  .hero-photo { order: -1; }
  .hero-photo img { max-width: 200px; }
  .navbar ul { gap: 14px; overflow-x: auto; }
  .navbar ul a { font-size: .9rem; }
}

@media (max-width: 560px) {
  .brand { display: none; }
  .nav-inner { justify-content: center; }
  .section { padding: 56px 0; }
}

img {
  max-width: 100%;
}

.row {
  display: flex;
  flex-wrap: wrap;
}

.row > h2 {
  width: 100%;
}

.col-1-3 {
  width: 33.333%;
  padding: 8px;
}

.col-1-2 {
  width: 50%;
  padding: 8px;
}

.primary-btn {
  display: inline-block;
  background: #FFCCD5;
  color: #1e1e2e;
  padding: 10px 20px;
// Las interacciones de tu CV van aquí.
const galleryImage = document.getElementById('gallery-image');
const imageCounter = document.getElementById('image-counter');
const prevButton = document.getElementById('prev-image');
const nextButton = document.getElementById('next-image');
const images = [
  { src: '/publico/img/muestras/article-html.svg', alt: 'HTML: dos corchetes angulares sobre fondo verde' },
  { src: '/publico/img/muestras/article-flexbox.svg', alt: 'CSS con flexbox: tres cajas acomodadas en una fila' },
  { src: '/publico/img/muestras/article-accessibility.svg', alt: 'Accesibilidad: un botón con el contorno de foco marcado' }
];
let current = 0;

function showImage(index) {
  if (index < 0) {
    index = images.length - 1;
  }
  if (index >= images.length) {
    index = 0;
  }
  current = index;
  galleryImage.src = images[current].src;
  galleryImage.alt = images[current].alt;
  imageCounter.textContent = `${current + 1} de ${images.length}`;
}

showImage(0);
nextButton.addEventListener('click', () => {
  showImage(current + 1);
});
const aboutSection = document.querySelector('#about');
const toggleButton = document.querySelector('#toggle-details');
const facts = ['Hablo español e inglés', 'Me interesa el diseño de interfaces', 'Disponible desde enero'];

toggleButton.addEventListener('click', () => {
  const list = aboutSection.querySelector('.details');
  if (list) {
    list.remove();
    toggleButton.textContent = 'Más sobre mí';
    toggleButton.setAttribute('aria-expanded', 'false');
    return;
  }
  const newList = document.createElement('ul');
  newList.className = 'details';
  for (const fact of facts) {
    const item = document.createElement('li');
    item.textContent = fact;
    newList.append(item);
  }
  toggleButton.after(newList);
  toggleButton.textContent = 'Menos sobre mí';
  toggleButton.setAttribute('aria-expanded', 'true');
});