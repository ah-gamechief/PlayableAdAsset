const clickTag = window.clickTag || 'https://play.google.com/store/apps/details?id=com.example.aiinterior';
const hero = document.getElementById('heroImage');
const thumbsContainer = document.getElementById('thumbContainer');
const highlight = document.getElementById('highlight');
const intro = document.getElementById('intro');
const main = document.getElementById('main');

const styles = [
  {name: 'Modern', img: 'style1.jpg'},
  {name: 'Vintage', img: 'style2.jpg'},
  {name: 'Minimal', img: 'style3.jpg'},
  {name: 'Boho', img: 'style4.jpg'},
  {name: 'Luxury', img: 'style5.jpg'},
  {name: 'Scandinavian', img: 'style6.jpg'},
  {name: 'Industrial', img: 'style7.jpg'}
];

setTimeout(() => {
  intro.classList.add('hidden');
  main.classList.remove('hidden');
}, 2500);

styles.forEach((style, index) => {
  const img = document.createElement('img');
  img.src = style.img;
  img.title = style.name;
  if (index === 0) img.classList.add('active');
  img.addEventListener('click', () => {
    document.querySelectorAll('.thumbs img').forEach(i => i.classList.remove('active'));
    img.classList.add('active');
    hero.style.opacity = 0;
    setTimeout(() => {
      hero.src = style.img;
      hero.style.opacity = 1;
      hero.style.transform = 'scale(1.05)';
      setTimeout(() => hero.style.transform = 'scale(1)', 400);
    }, 300);

    highlight.style.display = 'none';
    const scrollPos = img.offsetLeft - (thumbsContainer.clientWidth / 2) + (img.clientWidth / 2);
    thumbsContainer.scrollTo({ left: scrollPos, behavior: 'smooth' });

    document.getElementById('cta').classList.add('pulse-once');
  });
  thumbsContainer.appendChild(img);
});

document.getElementById('cta').addEventListener('click', () => window.open(clickTag, '_blank'));
