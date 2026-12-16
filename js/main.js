document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  var hero = document.querySelector('.hero');
  var heroLayers = Array.prototype.slice.call(document.querySelectorAll('.hero-image-layer'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroImages = [
    'assets/analuisa-gamboa-DISI.jpg',
    'assets/seema-miah-Oaxaca.jpg',
    'assets/anastasiia-malai-Oaxaca.jpg',
    'assets/Oaxaca_1.JPG',
    'assets/Oaxaca_2.JPG',
    'assets/Oaxaca_3.JPEG',
    'assets/anastasiia_malai_Oaxaa.avif',
    'assets/Oaxaca_5.JPEG'
  ];

  function preloadImage(src, callback) {
    var img = new Image();
    img.onload = function () { callback(true, src); };
    img.onerror = function () { callback(false, src); };
    img.src = src;
  }

  function pickNextImage(currentIndex) {
    if (heroImages.length < 2) return currentIndex;
    var nextIndex = Math.floor(Math.random() * heroImages.length);
    if (nextIndex === currentIndex) {
      nextIndex = (nextIndex + 1) % heroImages.length;
    }
    return nextIndex;
  }

  function setupRotatingHero(layers) {
    if (layers.length < 2 || !heroImages.length) return;
    var activeLayer = 0;
    var imageIndex = Math.floor(Math.random() * heroImages.length);

    preloadImage(heroImages[imageIndex], function (loaded, src) {
      if (!loaded) {
        imageIndex = 0;
        src = heroImages[imageIndex];
      }
      layers[activeLayer].style.backgroundImage = 'url("' + src + '")';
    });

    if (!reduceMotion && heroImages.length > 1) {
      window.setInterval(function () {
        var nextIndex = pickNextImage(imageIndex);

        preloadImage(heroImages[nextIndex], function (loaded, src) {
          if (!loaded) return;
          var nextLayer = activeLayer === 0 ? 1 : 0;
          layers[nextLayer].style.backgroundImage = 'url("' + src + '")';
          layers[nextLayer].classList.add('is-visible');
          layers[activeLayer].classList.remove('is-visible');
          activeLayer = nextLayer;
          imageIndex = nextIndex;
        });
      }, 9000);
    }
  }

  if (hero && heroLayers.length >= 2 && heroImages.length) {
    setupRotatingHero(heroLayers);
  }

  document.querySelectorAll('.page-hero').forEach(function (pageHero) {
    var media = document.createElement('div');
    var firstLayer = document.createElement('span');
    var secondLayer = document.createElement('span');

    media.className = 'page-hero-media';
    media.setAttribute('aria-hidden', 'true');
    firstLayer.className = 'page-hero-image-layer is-visible';
    secondLayer.className = 'page-hero-image-layer';
    media.appendChild(firstLayer);
    media.appendChild(secondLayer);
    pageHero.insertBefore(media, pageHero.firstChild);

    setupRotatingHero([firstLayer, secondLayer]);
  });

  document.querySelectorAll('.hero, .page-hero').forEach(function (banner) {
    banner.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch' || reduceMotion) return;
      var bounds = banner.getBoundingClientRect();
      banner.style.setProperty('--photo-x', ((event.clientX - bounds.left) / bounds.width - 0.5) * 12 + 'px');
      banner.style.setProperty('--photo-y', ((event.clientY - bounds.top) / bounds.height - 0.5) * 8 + 'px');
    });
    banner.addEventListener('pointerleave', function () {
      banner.style.removeProperty('--photo-x');
      banner.style.removeProperty('--photo-y');
    });
  });

  var grecaColors = ['#A31E3B', '#E8A930', '#D9662C', '#C5257F', '#1E4FA3'];

  document.querySelectorAll('.pattern-strip, .footer-pattern').forEach(function (strip) {
    var lastBurst = 0;

    function burst(event) {
      if (reduceMotion || Date.now() - lastBurst < 650) return;
      lastBurst = Date.now();
      var bounds = strip.getBoundingClientRect();
      if (!bounds.width) return;
      var origin = event.clientX - bounds.left;
      var tileWidth = bounds.height * 12.5;
      var step = tileWidth / grecaColors.length;
      var offset = (bounds.width - tileWidth) / 2;
      var index = Math.floor((origin - offset) / step);
      var flipped = strip.classList.contains('footer-pattern');
      // The footer strip is mirrored vertically, including its particles.
      var down = flipped ? -1 : 1;

      for (var i = 0; i < 20; i++) {
        var particle = document.createElement('span');
        var neighbor = index + (i % 2 ? -1 : 1) * (2 + Math.floor(i / 2) % 5);
        var target = Math.max(6, Math.min(bounds.width - 6, offset + (neighbor + 0.28) * step));
        var spread = (target - origin) * (0.35 + Math.random() * 0.25);
        var hop = down * (28 + Math.random() * 48);
        var color = (neighbor % grecaColors.length + grecaColors.length) % grecaColors.length;
        particle.className = 'greca-particle';
        particle.setAttribute('aria-hidden', 'true');
        particle.style.left = origin + 'px';
        particle.style.backgroundColor = grecaColors[color];
        strip.appendChild(particle);
        var animation = particle.animate([
          { transform: 'translate(-50%, -50%) scale(0.55)', opacity: 1 },
          { transform: 'translate(' + spread + 'px,' + hop + 'px) scale(1.06)', opacity: 1, offset: 0.5 },
          { transform: 'translate(' + (target - origin) + 'px,-50%) scale(0.4)', opacity: 0 }
        ], { duration: 1450 + i * 22, easing: 'ease-in-out' });
        animation.onfinish = animation.oncancel = particle.remove.bind(particle);
      }
    }

    strip.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'touch') burst(event);
    });
    strip.addEventListener('pointerdown', burst);
  });
});
