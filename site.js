// BFD Analytics - Interactive Scripts (Lexedge Layout)

// 1. Mobile Header Navigation Toggle
const b = document.querySelector('.burger'), n = document.getElementById('nv');
if (b && n) {
  b.onclick = () => {
    const o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
  };
  n.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    n.classList.remove('open');
    b.setAttribute('aria-expanded', 'false');
  }));
}

// 2. Interactive Demo Accordion & Sticky Preview Sync
const activeImg = document.getElementById('demoActiveImg');
const activeCap = document.getElementById('demoActiveCaption');

document.querySelectorAll('.qi > button').forEach(btn => btn.addEventListener('click', () => {
  const qi = btn.parentElement;
  const wide = matchMedia('(min-width: 901px)').matches;
  const was = qi.classList.contains('on');
  
  document.querySelectorAll('.qi').forEach(x => {
    x.classList.remove('on');
    x.firstElementChild.setAttribute('aria-expanded', 'false');
  });
  
  if (wide || !was) {
    qi.classList.add('on');
    btn.setAttribute('aria-expanded', 'true');
    
    // Sync with Desktop Sticky Preview Card
    const fig = qi.querySelector('figure');
    if (fig && activeImg && activeCap) {
      const img = fig.querySelector('img');
      const cap = fig.querySelector('figcaption');
      if (img) activeImg.src = img.getAttribute('src');
      if (cap) activeCap.innerHTML = cap.innerHTML;
    }
  }
}));

// 3. Offer buttons preselect the form's "I'm interested in" field
const sel = document.getElementById('ft');
document.querySelectorAll('[data-interest]').forEach(a => a.addEventListener('click', () => {
  if (sel) sel.value = a.dataset.interest;
}));
