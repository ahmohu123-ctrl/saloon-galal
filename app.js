(function () {
  var bar = document.getElementById('topbar');
  var hero = document.querySelector('.eg-hero');
  var services = document.getElementById('services');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var heroH = hero ? hero.offsetHeight : 420;
    var servicesBottom = 0;
    if (services) {
      servicesBottom = services.getBoundingClientRect().bottom + y;
    }
    if (bar) {
      bar.classList.toggle('is-shown', y > heroH * 0.55);
      bar.classList.toggle('is-compact', servicesBottom > 0 && y > servicesBottom - 60);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  var items = document.querySelectorAll('.eg-reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(items, function (i) { io.observe(i); });
  } else {
    Array.prototype.forEach.call(items, function (i) { i.classList.add('is-in'); });
  }

  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
    a.addEventListener('click', function (ev) {
      var t = document.querySelector(a.getAttribute('href'));
      if (t) {
        ev.preventDefault();
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
