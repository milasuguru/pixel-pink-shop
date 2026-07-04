const filterBtns = document.querySelectorAll('.filter');
const cards      = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;

    filterBtns.forEach(b => b.classList.remove('filter--on'));
    btn.classList.add('filter--on');

    cards.forEach(card => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('card--hidden', !match);
    });
  });
});


document.querySelectorAll('.dots').forEach(group => {
  group.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
      group.querySelectorAll('.dot').forEach(d => d.classList.remove('dot--on'));
      dot.classList.add('dot--on');
    });
  });
});

const toast = document.getElementById('toast');
let toastTimer;

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.closest('.card').querySelector('.card__name').textContent;
    toast.textContent = `✓ ${name} — добавлено в корзину`;
    toast.classList.add('toast--show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('toast--show'), 2800);
  });
});