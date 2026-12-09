const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function cycleBanner(selector, slides, interval = 5000) {
  const image = document.querySelector(selector);
  if (!image || reducedMotion) return;

  let currentImage = image;
  let nextImage = image.cloneNode();
  let currentSlide = 0;
  const container = image.parentElement;
  const preloadedSlides = slides.map((slide) => {
    const preloadedImage = new Image();
    preloadedImage.src = slide.src;
    return preloadedImage;
  });

  if (!container) return;

  image.classList.add('banner-current');
  nextImage.classList.add('banner-overlay');
  nextImage.classList.remove('banner-current');
  nextImage.alt = '';
  nextImage.setAttribute('aria-hidden', 'true');
  container.append(nextImage);

  window.setInterval(() => {
    const nextSlide = (currentSlide + 1) % slides.length;
    const preloadedImage = preloadedSlides[nextSlide];

    const transition = () => {
      nextImage.src = slides[nextSlide].src;
      nextImage.alt = slides[nextSlide].alt;
      nextImage.removeAttribute('aria-hidden');

      window.requestAnimationFrame(() => {
        currentImage.classList.remove('banner-current');
        currentImage.setAttribute('aria-hidden', 'true');
        nextImage.classList.add('banner-current');
        [currentImage, nextImage] = [nextImage, currentImage];
        currentSlide = nextSlide;
      });
    };

    if (preloadedImage.complete) {
      if (preloadedImage.naturalWidth > 0) {
        transition();
      } else {
        console.error(`No se pudo cargar la imagen del banner: ${slides[nextSlide].src}`);
      }
      return;
    }

    preloadedImage.addEventListener('load', transition, { once: true });
    preloadedImage.addEventListener('error', () => {
      console.error(`No se pudo cargar la imagen del banner: ${slides[nextSlide].src}`);
    }, { once: true });
  }, interval);
}

cycleBanner('.img-1', [
  {
    src: 'imagenes/banner-inicial.jpg',
    alt: 'El tren Polar Express y el niño en una noche nevada'
  },
  {
    src: 'imagenes/banner-1.jpg',
    alt: 'El Polar Express en una escena de invierno'
  },
  {
    src: 'imagenes/banner-2.jpg',
    alt: 'El Polar Express viajando por la nieve'
  }
]);

cycleBanner('.img-2', [
  {
    src: 'imagenes/galeria-inicial.jpg',
    alt: 'El conductor del Polar Express en la estación'
  },
  {
    src: 'imagenes/galeria-alterna.jpg',
    alt: 'Una escena de la película El Expreso Polar'
  }
]);

const passengerImages = [
  { src: 'imagenes/pasajero-conductor.jpg', alt: 'El conductor del Polar Express' },
  { src: 'imagenes/pasajero-nino.jpg', alt: 'El niño pasajero del Polar Express' },
  { src: 'imagenes/santa-claus.jpg', alt: 'Santa Claus' },
  { src: 'imagenes/pasajero-3.jpg', alt: 'Pasajero del Polar Express (C3)' },
  { src: 'imagenes/pasajero-4.jpg', alt: 'Pasajero 4 del Polar Express' },
  { src: 'imagenes/pasajero-5.jpg', alt: 'Pasajero 5 del Polar Express' }
];

const passengerCards = [...document.querySelectorAll('.passenger-card img')];
const previousPassengers = document.querySelector('.passenger-arrow-prev');
const nextPassengers = document.querySelector('.passenger-arrow-next');

if (passengerCards.length && previousPassengers && nextPassengers) {
  let firstPassenger = 0;

  function showPassengers() {
    passengerCards.forEach((image, cardIndex) => {
      const passenger = passengerImages[(firstPassenger + cardIndex) % passengerImages.length];
      image.src = passenger.src;
      image.alt = passenger.alt;
    });
  }

  previousPassengers.addEventListener('click', () => {
    firstPassenger = (firstPassenger - passengerCards.length + passengerImages.length)
      % passengerImages.length;
    showPassengers();
  });

  nextPassengers.addEventListener('click', () => {
    firstPassenger = (firstPassenger + passengerCards.length) % passengerImages.length;
    showPassengers();
  });
}

if (!reducedMotion) {
  const snowfall = document.createElement('div');
  snowfall.className = 'snowfall';
  snowfall.setAttribute('aria-hidden', 'true');

  for (let index = 0; index < 36; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'falling-snowflake';
    flake.textContent = '❄';
    flake.style.setProperty('--snow-left', `${Math.random() * 100}%`);
    flake.style.setProperty('--snow-size', `${8 + Math.random() * 12}px`);
    flake.style.setProperty('--snow-duration', `${8 + Math.random() * 12}s`);
    flake.style.setProperty('--snow-delay', `${-Math.random() * 20}s`);
    flake.style.setProperty('--snow-drift', `${Math.random() * 120 - 60}px`);
    flake.style.setProperty('--snow-opacity', `${0.35 + Math.random() * 0.55}`);
    snowfall.append(flake);
  }

  document.body.append(snowfall);
}