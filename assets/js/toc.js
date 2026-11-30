(function () {
  'use strict';

  var main = document.getElementById('main_content');
  var nav = document.getElementById('page-toc');
  if (!main || !nav) return;

  var list = nav.querySelector('.page-toc__list');
  if (!list) return;

  var headings = main.querySelectorAll('h2, h3');
  var h2count = main.querySelectorAll('h2').length;
  if (h2count === 0) return;

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function ensureId(heading) {
    if (heading.id) return heading.id;
    var base = slugify(heading.textContent || '');
    if (!base) base = 'section';
    var id = base;
    var n = 2;
    while (document.getElementById(id)) {
      id = base + '-' + n;
      n += 1;
    }
    heading.id = id;
    return id;
  }

  var tocLinks = [];

  headings.forEach(function (heading) {
    if (heading.tagName === 'H2' && heading.classList.contains('toc-ignore')) return;
    if (heading.tagName === 'H3' && heading.classList.contains('toc-ignore')) return;

    var id = ensureId(heading);
    var li = document.createElement('li');
    if (heading.tagName === 'H3') li.classList.add('page-toc__item--h3');

    var a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = heading.textContent || id;
    a.addEventListener('click', function (e) {
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.replaceState) {
        history.replaceState(null, '', '#' + id);
      } else {
        location.hash = id;
      }
    });

    li.appendChild(a);
    list.appendChild(li);
    tocLinks.push({ link: a, heading: heading });
  });

  if (list.children.length === 0) return;

  nav.hidden = false;

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          tocLinks.forEach(function (item) {
            var active = item.heading.id === id;
            item.link.classList.toggle('toc-active', active);
          });
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    tocLinks.forEach(function (item) {
      observer.observe(item.heading);
    });
  }
})();