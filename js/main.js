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

  document.querySelectorAll('.pattern-strip').forEach(function (strip) {
    strip.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      strip.style.setProperty('--greca-x', event.clientX - strip.getBoundingClientRect().left + 'px');
      strip.classList.add('is-lit');
    });
    strip.addEventListener('pointerleave', function () { strip.classList.remove('is-lit'); });
  });

  var network = document.querySelector('.hero-network');
  if (!network) return;

  var colors = ['#A31E3B', '#E8A930', '#D9662C', '#C5257F', '#1E4FA3'];
  var points = [[18,14],[18,62],[49,76],[49,122],[120,44],[120,82],[120,106],[222,14],
    [222,62],[191,76],[191,122],[40,38],[64,57],[76,100],[200,38],[176,57],[164,100]];
  var frame = [[0,1],[1,2],[2,3],[3,6],[6,10],[10,9],[9,8],[8,7],[7,4],[4,0],[2,4],[4,9],[2,6],[6,9],[4,5],[5,6]];
  var links = [[0,11],[1,11],[11,12],[12,4],[12,5],[12,2],[2,13],[3,13],[13,6],[13,5],
    [7,14],[8,14],[14,15],[15,4],[15,5],[15,9],[9,16],[10,16],[16,5],[16,6]];

  function graphic(name, attributes) {
    var element = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attributes).forEach(function (key) { element.setAttribute(key, attributes[key]); });
    return element;
  }

  var svg = graphic('svg', { viewBox: '0 0 240 136', 'aria-hidden': 'true' });
  function drawLine(pair, color, className) {
    var a = points[pair[0]], b = points[pair[1]];
    var line = graphic('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: color, class: className });
    svg.appendChild(line);
    return line;
  }
  frame.forEach(function (pair) { drawLine(pair, 'white', 'network-frame'); });
  var edges = links.map(function (pair, i) { return drawLine(pair, colors[i % colors.length], 'network-edge'); });
  var nodes = points.map(function (point, i) {
    var node = graphic('circle', { cx: point[0], cy: point[1], r: 3.5, fill: colors[i % colors.length], class: 'network-node' });
    svg.appendChild(node);
    return node;
  });
  network.appendChild(svg);
  network.hidden = false;
  var pinned = false;
  function highlight(x, y) {
    var active = points.map(function (point) {
      return pinned || (x !== undefined && Math.hypot(point[0] - x, point[1] - y) < 45);
    });
    nodes.forEach(function (node, i) { node.classList.toggle('is-active', active[i]); });
    edges.forEach(function (edge, i) {
      edge.classList.toggle('is-active', active[links[i][0]] && active[links[i][1]]);
    });
  }
  network.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch') return;
    var bounds = svg.getBoundingClientRect();
    highlight((event.clientX - bounds.left) * 240 / bounds.width, (event.clientY - bounds.top) * 136 / bounds.height);
  });
  network.addEventListener('pointerleave', function () { highlight(); });
  network.addEventListener('click', function () {
    pinned = !pinned;
    network.setAttribute('aria-pressed', String(pinned));
    highlight();
  });
});
