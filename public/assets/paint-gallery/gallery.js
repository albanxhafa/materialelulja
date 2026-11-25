document.querySelectorAll('.paint-gallery').forEach(gallery => {
  const strip = gallery.querySelector('.paint-strip');
  const choices = Array.from(strip.children);
  const photo = gallery.querySelector('.paint-feature');
  let selected = 0;
  function showProduct(index) {
    choices[selected].setAttribute('aria-pressed', 'false');
    selected = (index + choices.length) % choices.length;
    const choice = choices[selected];
    choice.setAttribute('aria-pressed', 'true');
    photo.src = choice.dataset.src;
    photo.alt = choice.getAttribute('aria-label');
    gallery.querySelector('figcaption').textContent = photo.alt + ' · ' + (selected + 1) + '/' + choices.length;
    strip.scrollLeft = choice.offsetLeft - (strip.clientWidth - choice.offsetWidth) / 2;
  }
  choices.forEach((choice, index) => choice.addEventListener('click', () => showProduct(index)));
  gallery.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => showProduct(selected + Number(button.dataset.step))));
});
