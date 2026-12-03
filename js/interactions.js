// Las interacciones de tu CV van aquí.
const galleryImage = document.getElementById('gallery-image');
const imageCounter = document.getElementById('image-counter');
const prevButton = document.getElementById('prev-image');
const nextButton = document.getElementById('next-image');
const images = [
  { src: 'img/redes.svg', alt: 'Redes: un router conectado a un switch y tres computadoras' },
  { src: 'img/bases-de-datos.svg', alt: 'Bases de datos: un servidor de datos junto a una tabla con un registro resaltado' },
  { src: 'img/automatizacion.svg', alt: 'Automatización: un formulario pasa por un engrane y termina en una palomita' }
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
prevButton.addEventListener('click', () => {
  showImage(current - 1);
});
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