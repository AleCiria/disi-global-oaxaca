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
    var lastConnection = 0;

    function connect(event) {
      var now = Date.now();
      if (reduceMotion || now - lastConnection < 850) return;
      var bounds = strip.getBoundingClientRect();
      if (bounds.width < 100 || !bounds.height) return;
      lastConnection = now;

      var origin = Math.max(2, Math.min(bounds.width - 2, event.clientX - bounds.left));
      var tileWidth = bounds.height * 12.5;
      var step = tileWidth / grecaColors.length;
      var offset = (bounds.width - tileWidth) / 2;
      var index = Math.floor((origin - offset) / step);
      var direction = origin < bounds.width / 2 ? 1 : -1;
      var distance = Math.min(step * 5, bounds.width * 0.42);
      var destination = Math.round((origin + direction * distance - offset) / step - 0.9);
      var target = Math.max(2, Math.min(bounds.width - 2, offset + (destination + 0.9) * step));
      var middle = bounds.height / 2;

      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'greca-connection');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);

      // Make a stepped route that leaves and re-enters the strip at its midpoint.
      var path = document.createElementNS(ns, 'path');
      var delta = target - origin;
      path.setAttribute('d', 'M ' + origin + ' ' + middle +
        ' v 14 H ' + (origin + delta * 0.22) +
        ' v 12 H ' + (origin + delta * 0.46) +
        ' v -10 H ' + (origin + delta * 0.64) +
        ' v 10 H ' + (origin + delta * 0.82) +
        ' v -14 H ' + target + ' V ' + middle);
      path.setAttribute('stroke', grecaColors[(index % grecaColors.length + grecaColors.length) % grecaColors.length]);
      svg.appendChild(path);
      strip.appendChild(svg);

      var length = path.getTotalLength();
      var dash = length + ' ' + (length + 1);
      var animation = path.animate([
        { strokeDasharray: dash, strokeDashoffset: length },
        { strokeDasharray: dash, strokeDashoffset: 0, offset: 0.51 },
        { strokeDasharray: dash, strokeDashoffset: 0, offset: 0.59 },
        { strokeDasharray: dash, strokeDashoffset: -length, opacity: 0.85 }
      ], { duration: 1950, easing: 'linear', fill: 'both' });
      animation.onfinish = animation.oncancel = svg.remove.bind(svg);
    }

    strip.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'touch') connect(event);
    });
    strip.addEventListener('pointerdown', connect);
  });
});
